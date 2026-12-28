let TradeUtil = {}
/**
 *
 * @param {Internal.VillagerTradingEventJS} e
 * @param {Internal.VillagerProfession_} villager
 * @param {[InputItem_[], InputItem_][]} trades
 * @param {number} index
 */
TradeUtil.replaceVillageTradeIndex = function (e, villager, trades, index) {
    // if (villager.startsWith("minecraft:") || !villager.includes(":"))
    //     e.removeVanillaTrades([villager], index)
    // else
    e.removeModdedTrades([villager], index)
    this.addVillageTradeIndex(e, villager, trades, index)
}
/**
 *
 * @param {Internal.VillagerTradingEventJS} e
 * @param {Internal.VillagerProfession_} villager
 * @param {[InputItem_[], InputItem_][]} trades
 * @param {number} index
 */
TradeUtil.addVillageTradeIndex = function (e, villager, trades, index) {
    trades.forEach(trade => {
        e.addTrade(villager, index, trade[0], trade[1])
    })
}
/**
 * 移除产出或收购指定物品的村民交易（兼容模组自定义 Lambda / BasicItemListing）。
 * @param {Internal.VillagerTradingEventJS} e
 * @param {string[]} itemIds
 * @param {{matchResult?: boolean, matchCost?: boolean, professions?: string[], levels?: number[]}} [options]
 * @returns {number} 实际移除的交易条数
 */
TradeUtil.removeVillagerTradesByItems = function (e, itemIds, options) {
    const opts = options || {}
    const matchResult = opts.matchResult !== false
    const matchCost = opts.matchCost !== false
    const professionFilter = opts.professions ? {} : null
    if (professionFilter)
        opts.professions.forEach(id => {
            professionFilter[id] = true
        })
    const levelFilter = opts.levels ? {} : null
    if (levelFilter)
        opts.levels.forEach(lvl => {
            levelFilter[lvl] = true
        })

    const targetMap = {}
    itemIds.forEach(id => {
        if (Item.exists(id)) targetMap[id] = true
    })
    if (Object.keys(targetMap).length === 0) return 0

    const random = Java.loadClass("net.minecraft.util.RandomSource").create()
    const itemRegistry = global.CDServerJavaClasses.$ForgeRegistries.ITEMS
    const professionRegistry = global.CDServerJavaClasses.$ForgeRegistries.VILLAGER_PROFESSIONS
    const matchesTarget = stack => {
        if (!stack || stack.isEmpty()) return false
        const key = itemRegistry.getKey(stack.getItem())
        return key !== null && Boolean(targetMap[key.toString()])
    }

    let removedCount = 0
    e.forEachTrades((listings, level, profession) => {
        if (levelFilter && !levelFilter[level]) return
        if (professionFilter) {
            const profKey = professionRegistry.getKey(profession)
            if (!profKey || !professionFilter[profKey.toString()]) return
        }
        for (let i = listings.size() - 1; i >= 0; i--) {
            let listing = listings.get(i)
            try {
                // 生产环境合成 Lambda 类使用 SRG 方法名 m_213663_。
                let offer =
                    typeof listing.getOffer === "function"
                        ? listing.getOffer(null, random)
                        : typeof listing.m_213663_ === "function"
                          ? listing.m_213663_(null, random)
                          : null
                if (!offer) continue
                let hit =
                    (matchResult && matchesTarget(offer.getResult())) ||
                    (matchCost && (matchesTarget(offer.getBaseCostA()) || matchesTarget(offer.getCostB())))
                if (hit) {
                    listings.remove(i)
                    removedCount++
                }
            } catch (err) {
                // 需要真实 Entity 上下文的交易（如附魔/藏宝图）传 null 会抛异常，直接跳过。
            }
        }
    })
    return removedCount
}
/**
 *
 * @returns {Internal.TraderAPIImpl}
 */
TradeUtil.getTradeAPI = function () {
    return global.CDServerJavaClasses.$TraderAPI.getApi()
}

ItemEvents.rightClicked("minecraft:stick", e => {
    // let trader = TradeUtil.getTradeAPI().GetTrader(false, 4)
})
