// priority: 950

/**
 * @param {ItemStackTransfer} items
 * @returns {ItemStackTransfer}
 */
Order.convertPackageToItemHandler = function (items) {
    let unpacked = []
    for (let index = 0; index < items.getSlots(); index++) {
        let item = items.getStackInSlot(index)
        if (item.isEmpty())
            continue

        let packageCount = Math.max(0, item.count)
        for (let packageIndex = 0; packageIndex < packageCount; packageIndex++) {
            global.CDStartupJavaClasses.$PackageItem.getContents(item.copyWithCount(1)).allItems.forEach(content => {
                if (!content.isEmpty())
                    unpacked.push(content.copy())
            })
        }
    }

    let transfer = new ItemStackTransfer()
    transfer.setSize(Math.max(1, unpacked.length))
    unpacked.forEach(content => {
        let remainder = ItemTransferHelper.insertItemStacked(transfer, content, false)
        if (!remainder.isEmpty())
            console.error(`[Order] Package conversion overflowed with ${remainder.id} x${remainder.count}`)
    })
    return transfer
}

/**
 * 只读分析单张订单的包裹履约进度，不消耗原包裹，也不计算最终 Score。
 * 最终完成与结算仍以 checkAllPackages 为唯一权威。
 * @param {{type: string, entries: [{ id: string, count: number, minQuality: number }]}} order
 * @param {ItemStackTransfer} items
 */
Order.analyzePackages = function (order, items) {
    let transfer = Order.convertPackageToItemHandler(items)
    let result = {
        matched: 0,
        required: 0,
        remaining: 0,
        qualityRejected: 0,
        progress: 0,
        complete: false,
        entries: []
    }
    if (order == null || order.entries == null)
        return result

    let seenEntryIds = {}
    order.entries.forEach(requiredEntry => {
        let id = `${requiredEntry.id}`
        seenEntryIds[id] = (seenEntryIds[id] || 0) + 1
        let required = Math.max(0, Number(requiredEntry.count) || 0)
        let remaining = required
        let rejected = 0
        let minQuality = Math.max(1, Number(requiredEntry.minQuality) || 1)

        for (let slot = 0; slot < transfer.getSlots(); slot++) {
            let stack = transfer.getStackInSlot(slot)
            if (stack.isEmpty() || !stack.hasTag("createdelight:order/" + id))
                continue

            let foodQuality = Order.getGoodsOrderProperty(stack, id) || 1
            if (foodQuality < minQuality) {
                rejected += stack.getCount()
                continue
            }

            let take = Math.min(remaining, stack.getCount())
            if (take <= 0)
                continue
            stack.shrink(take)
            remaining -= take
            if (remaining <= 0)
                break
        }

        let matched = required - remaining
        result.required += required
        result.matched += matched
        result.remaining += remaining
        result.qualityRejected += rejected
        result.entries.push({
            id: id,
            key: seenEntryIds[id] == 1 ? id : `${id}#${seenEntryIds[id]}`,
            required: required,
            matched: matched,
            remaining: remaining,
            minQuality: minQuality,
            qualityRejected: rejected,
            progress: required <= 0 ? 1 : matched / required
        })
    })

    result.progress = result.required <= 0 ? 0 : Math.min(1, result.matched / result.required)
    result.complete = result.required > 0 && result.remaining <= 0
    return result
}

/**
 * 检查多个订单是否依次可完成（共用扣减的库存），返回正负表示匹配与否
 * @param {{type: string, entries: [{ id: string, count: number, minQuality: number }]}[]} orders
 * @param {ItemStackTransfer} items
 * @returns {number[]} 正数=完全匹配产出量，0=不完全匹配产出量
 */
Order.checkAllPackages = function (orders, items) {
    let transfer = Order.convertPackageToItemHandler(items);
    let results = [];

    // 计算条目内部“物品分布”的奖励：基尼系数 G = 1 - sum(p_i^2)，typeBonus = 1 + G ∈ [1,2)
    function calcTypeBonus(countByType) {
        let total = 0;
        for (let k in countByType) total += countByType[k];
        if (total <= 0) return 1;

        let sumSquares = 0;
        for (let k in countByType) {
            let p = countByType[k] / total;
            sumSquares += p * p;
        }
        let gini = 1 - sumSquares;
        return 1 + gini;
    }

    orders.forEach(order => {
        if (order == null) {
            results.push(0);
            return;
        }

        let seenEntryIds = {}
        let needed = order.entries.map(e => {
            seenEntryIds[e.id] = (seenEntryIds[e.id] || 0) + 1
            return {
                id: e.id,
                key: seenEntryIds[e.id] == 1 ? e.id : `${e.id}#${seenEntryIds[e.id]}`,
                count: e.count,
                minQuality: e.minQuality
            }
        });

        // 每个条目记录：累计品质、数量、以及“按物品类型计数”的分布
        let entryMap = {};
        needed.forEach(req => {
            entryMap[req.key] = {
                totalQuality: 0,
                totalCount: 0,
                countByType: {}  // { typeKey: count }
            };
        });

        // 消耗库存满足条目
        needed.forEach(req => {
            for (let i = 0; i < transfer.getSlots(); i++) {
                let stack = transfer.getStackInSlot(i);
                if (!stack.isEmpty() && stack.hasTag("createdelight:order/" + req.id)) {
                    let foodQuality = Order.getGoodsOrderProperty(stack, req.id) || 1;
                    if (foodQuality < req.minQuality) continue;

                    let take = Math.min(req.count, stack.getCount());
                    if (take > 0) {

                        let entry = entryMap[req.key];
                        entry.totalQuality += (foodQuality - req.minQuality + 1) * take;
                        entry.totalCount += take;

                        let typeKey = stack.id;
                        entry.countByType[typeKey] = (entry.countByType[typeKey] || 0) + take;
                        stack.shrink(take);
                        req.count -= take;

                        if (req.count <= 0) break;
                    }
                }
            }
        });

        let fullyMatched = needed.every(n => n.count <= 0);
        let output = 0;

        if (fullyMatched) {
            // 这里是关键改动：把“条目奖励”直接乘进该条目的贡献里，再做数量加权平均
            let sumWeightedWithBonus = 0;
            let totalCountAll = 0;

            for (let id in entryMap) {
                let entry = entryMap[id];
                if (entry.totalCount <= 0) continue;
                let avgQuality = entry.totalQuality / entry.totalCount;
                let typeBonus = calcTypeBonus(entry.countByType);

                sumWeightedWithBonus += avgQuality * entry.totalCount * typeBonus;
                totalCountAll += entry.totalCount;
            }

            if (totalCountAll > 0) {
                // 最终“产出量/得分” = (Σ 每条目[平均品质 × 数量 × 条目种类奖励]) / 总数量
                output = sumWeightedWithBonus / totalCountAll;
            }
        }

        results.push(output);
    });

    return results;
};
