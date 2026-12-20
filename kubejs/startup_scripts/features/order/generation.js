// priority: 950

Order.getCustomerWeightMultiplier = function (customerKey, spec) {
    this.ensureDataLoaded()
    if (spec == null)
        return 1

    let multiplier = 1
    let groups = this.toArray(spec.customerGroups)
    if (groups.length > 0) {
        let matched = groups.some(group => {
            let prefix = this.customerGroupPrefixes[`${group}`]
            return prefix != null && `${customerKey}`.startsWith(prefix)
        })
        multiplier *= matched ? 4 : 0.35
    }

    let directBonus = spec.customerWeightBonus != null ? spec.customerWeightBonus[customerKey] : null
    if (directBonus != null)
        multiplier *= directBonus

    return multiplier
}

Order.getEntryWeightMultiplier = function (entryKey, spec) {
    this.ensureDataLoaded()
    if (spec == null)
        return 1

    let multiplier = 1
    let groups = this.toArray(spec.categoryGroups)
    if (groups.length > 0) {
        let matchedWeight = 0
        groups.forEach(group => {
            let groupMap = this.categoryGroups[`${group}`]
            if (groupMap != null && groupMap[entryKey] != null)
                matchedWeight = Math.max(matchedWeight, groupMap[entryKey])
        })
        multiplier *= matchedWeight > 0 ? matchedWeight : 0.35
    }

    let directBonus = spec.categoryWeightBonus != null ? spec.categoryWeightBonus[entryKey] : null
    if (directBonus != null)
        multiplier *= directBonus

    return multiplier
}

Order.chooseGrade = function (reputationLevel, spec, rng) {
    let minGrade = spec != null && spec.minGrade != null ? Math.max(1, Math.round(spec.minGrade)) : 1
    let maxGrade = spec != null && spec.maxGrade != null ? Math.min(6, Math.round(spec.maxGrade)) : 6
    if (spec != null && spec.grade != null)
        return Math.max(minGrade, Math.min(maxGrade, Math.round(Number(spec.grade))))

    let weights = this.gradeWeightsByReputation[reputationLevel] || this.gradeWeightsByReputation[1]
    let filtered = weights.filter(value => value[0] >= minGrade && value[0] <= maxGrade)
    if (filtered.length == 0)
        return Math.max(minGrade, Math.min(maxGrade, reputationLevel))

    let total = 0
    filtered.forEach(value => total += value[1])
    let randomSource = rng == null ? Utils.random : rng
    let random = randomSource.nextFloat() * total
    for (let i = 0; i < filtered.length; i++) {
        random -= filtered[i][1]
        if (random <= 0)
            return filtered[i][0]
    }
    return filtered[filtered.length - 1][0]
}

/**
 * 根据玩家来生成订单
 * @param {Internal.Player} player
 * @param {Object=} spec
 */
Order.create = function (player, spec, rng) {
    this.ensureDataLoaded()
    let random = rng == null ? Utils.random : rng
    let level = this.reputation.getLevel(player);
    let grade = this.chooseGrade(level, spec, random)
    let gradeProfile = this.gradeProfiles[grade]
    let order = {
        entries: [],
        orderGrade: grade,
        modifiers: spec == null ? [] : this.toArray(spec.modifiers),
        generatedReputationLevel: level,
        acceptedGameTime: this.getTimeRewardGameTime(player),
        ownerName: `${player.username}`,
        ownerUUID: `${player.uuid}`
    };
    let selected;
    let requiredCategories = spec == null ? [] : this.toArray(spec.requiredCategories)
        .filter((value, index, values) => values.indexOf(value) == index)
    let marketGapCategory = null
    if (spec != null && spec.marketGapSelection === true) {
        marketGapCategory = this.marketSaturation.pickUnderSuppliedCategory(
            player,
            grade,
            spec,
            requiredCategories,
            random
        )
        if (marketGapCategory != null && requiredCategories.indexOf(marketGapCategory) < 0)
            requiredCategories.push(marketGapCategory)
    }
    if (requiredCategories.some(value => this.orderProperties[value] == null))
        return order

    // --- 根据 chance 加权随机选择客户类型 ---
    let weightedList = [];
    let totalWeight = 0;

    for (let key in Order.customerProperties) {
        if (!Object.prototype.hasOwnProperty.call(Order.customerProperties, key)) continue;
        let element = Order.customerProperties[key];
        if (element.max_count < requiredCategories.length) continue;
        if (requiredCategories.some(category => element.entries[category] == null)) continue;
        let unlockLevel = Order.getCustomerUnlockLevel(element);
        if (level < unlockLevel) continue;
        let rarityRank = Order.customerRarityRanks[element.rarity] == null ? 0 : Order.customerRarityRanks[element.rarity]
        if (rarityRank > gradeProfile.maxCustomerRarity) continue;
        let weight = element.chance * (1 + Math.max(0, level - unlockLevel) * 0.15);
        weight *= Order.getCustomerWeightMultiplier(key, spec);
        if (weight > 0) {
            let entry = { key: key, element: element, weight: weight };
            weightedList.push(entry);
            totalWeight += weight;
        }
    }

    if (weightedList.length > 0) {
        let r = random.nextFloat() * totalWeight;
        for (let i = 0; i < weightedList.length; i++) {
            r -= weightedList[i].weight;
            if (r <= 0) {
                selected = weightedList[i].element;
                order.type = weightedList[i].key;
                break;
            }
        }
    }

    if (!selected) return order;

    // --- 准备条目权重列表 ---
    const entriesList = [];
    let totalEntryWeight = 0;
    for (const key in selected.entries) {
        if (!Object.prototype.hasOwnProperty.call(selected.entries, key)) continue;
        let entryVal = selected.entries[key];
        let weight, minQuality;
        if (Array.isArray(entryVal)) {
            [weight, minQuality] = entryVal;
        } else {
            weight = entryVal;
            minQuality = 0;
        }
        weight *= Order.getEntryWeightMultiplier(key, spec);
        let entry = { key: key, weight: weight, minQuality: minQuality };
        entriesList.push(entry);
        totalEntryWeight += weight;
    }

    // --- 由订单等级决定条目数和总货量，条目按权重无重复抽取 ---
    let countMultiplier = spec != null && spec.countMultiplier != null ? spec.countMultiplier : 1;
    let minQualityBonus = spec != null && spec.minQualityBonus != null ? spec.minQualityBonus : 0;
    let entryCountMultiplier = spec != null && spec.entryCountMultiplier != null ? spec.entryCountMultiplier : 1;
    let profileMinEntries = gradeProfile.minEntries
    let profileMaxEntries = Math.min(gradeProfile.maxEntries, selected.max_count, entriesList.length)
    let targetEntryCount
    if (spec != null && spec.fixedEntries === true && requiredCategories.length > 0) {
        targetEntryCount = requiredCategories.length
    } else {
        let baseEntryCount = Math.floor(random.nextFloat(profileMinEntries, profileMaxEntries + 1))
        targetEntryCount = Math.max(1, Math.round(baseEntryCount * entryCountMultiplier))
        if (spec != null && spec.minEntries != null)
            targetEntryCount = Math.max(targetEntryCount, Math.round(spec.minEntries))
        if (spec != null && spec.maxEntries != null)
            targetEntryCount = Math.min(targetEntryCount, Math.round(spec.maxEntries))
        targetEntryCount = Math.max(1, Math.min(targetEntryCount, selected.max_count, entriesList.length))
    }

    let selectedEntries = []
    let missingRequiredCategory = false
    requiredCategories.forEach(category => {
        let requiredEntry = entriesList.find(entry => entry.key == category)
        if (requiredEntry != null)
            selectedEntries.push(requiredEntry)
        else
            missingRequiredCategory = true
    })
    if (missingRequiredCategory)
        return order
    let availableEntries = entriesList.filter(entry => requiredCategories.indexOf(entry.key) < 0)
    targetEntryCount = Math.max(targetEntryCount, selectedEntries.length)
    targetEntryCount = Math.min(targetEntryCount, selected.max_count, entriesList.length)
    while (selectedEntries.length < targetEntryCount && availableEntries.length > 0) {
        let availableWeight = 0
        availableEntries.forEach(value => availableWeight += Math.max(0, value.weight))
        if (availableWeight <= 0)
            break
        let r = random.nextFloat() * availableWeight;
        let chosenEntry;
        let chosenIndex = -1
        for (let i = 0; i < availableEntries.length; i++) {
            r -= availableEntries[i].weight;
            if (r <= 0) {
                chosenEntry = availableEntries[i];
                chosenIndex = i
                break;
            }
        }
        if (!chosenEntry)
            break
        selectedEntries.push(chosenEntry)
        availableEntries.splice(chosenIndex, 1)
    }

    let targetTotal = random.nextFloat(gradeProfile.minTotal, gradeProfile.maxTotal) * countMultiplier
    let targetUnits = Math.max(selectedEntries.length, Math.round(targetTotal / 4))
    let allocationWeights = []
    let allocationWeightTotal = 0
    selectedEntries.forEach(chosenEntry => {
        let property = Order.orderProperties[chosenEntry.key]
        let weight = Math.max(1, property == null ? 16 : property.base_count) * random.nextFloat(0.8, 1.2)
        allocationWeights.push(weight)
        allocationWeightTotal += weight
    })

    let remainingUnits = targetUnits
    selectedEntries.forEach((chosenEntry, index) => {
        let remainingEntries = selectedEntries.length - index - 1
        let units = remainingUnits
        if (remainingEntries > 0) {
            units = Math.max(1, Math.round(targetUnits * allocationWeights[index] / allocationWeightTotal))
            units = Math.min(units, remainingUnits - remainingEntries)
        }
        remainingUnits -= units
        order.entries.push({
            id: chosenEntry.key,
            count: units * 4,
            minQuality: Math.min(3, Math.max(chosenEntry.minQuality + gradeProfile.qualityBonus + minQualityBonus, 1))
        });
    })

    let moneyMultiplier = spec != null && spec.moneyMultiplier != null ? spec.moneyMultiplier : 1
    let reputationMultiplier = spec != null && spec.reputationMultiplier != null ? spec.reputationMultiplier : 1
    let rewardMultiplier = spec != null && spec.rewardMultiplier != null ? spec.rewardMultiplier : 1

    if (spec != null) {
        order.generationSpec = {
            source: spec.source || "direct",
            customerGroups: this.toArray(spec.customerGroups),
            categoryGroups: this.toArray(spec.categoryGroups),
            requiredCategories: requiredCategories,
            fixedEntries: spec.fixedEntries === true,
            selectionPrecision: spec.selectionPrecision || 0,
            modifiers: this.toArray(spec.modifiers),
            orderGrade: grade,
            marketGapCategory: marketGapCategory
        }
        if (spec.timeRewardBonus != null && isFinite(Number(spec.timeRewardBonus)))
            order.generationSpec.timeRewardBonus = Math.max(0, Number(spec.timeRewardBonus))
        if (spec.timeRewardDecayTicks != null && isFinite(Number(spec.timeRewardDecayTicks)))
            order.generationSpec.timeRewardDecayTicks = Math.max(1, Math.round(Number(spec.timeRewardDecayTicks)))
        if (spec.marketMultiplierFloor != null && isFinite(Number(spec.marketMultiplierFloor)))
            order.generationSpec.marketMultiplierFloor = Math.max(1, Math.min(2, Number(spec.marketMultiplierFloor)))
    }

    if (spec != null || moneyMultiplier != 1 || reputationMultiplier != 1 || rewardMultiplier != 1) {
        order.rewardMultipliers = {
            money: moneyMultiplier,
            reputation: reputationMultiplier,
            gifts: rewardMultiplier
        }
    }

    return order;
};
