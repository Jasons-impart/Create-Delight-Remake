// priority: 1000

// 先建立订单对象和基础规则，业务脚本在 data.js 读取订单数据前挂载方法。

let Order = {}
global.Order = Order

Order.customerUnlockLevels = {
    COMMON: 1,
    UNCOMMON: 2,
    RARE: 4,
    EPIC: 6
}

Order.customerRarityRanks = {
    COMMON: 0,
    UNCOMMON: 1,
    RARE: 2,
    EPIC: 3
}

Order.gradeProfiles = {
    1: {
        key: "trial",
        minTotal: 32,
        maxTotal: 96,
        minEntries: 1,
        maxEntries: 1,
        qualityBonus: -1,
        maxCustomerRarity: 0,
        baseMoney: 100
    },
    2: {
        key: "regular",
        minTotal: 64,
        maxTotal: 160,
        minEntries: 1,
        maxEntries: 2,
        qualityBonus: 0,
        maxCustomerRarity: 1,
        baseMoney: 200
    },
    3: {
        key: "guild",
        minTotal: 128,
        maxTotal: 320,
        minEntries: 2,
        maxEntries: 3,
        qualityBonus: 0,
        maxCustomerRarity: 2,
        baseMoney: 400
    },
    4: {
        key: "professional",
        minTotal: 192,
        maxTotal: 512,
        minEntries: 2,
        maxEntries: 4,
        qualityBonus: 0,
        maxCustomerRarity: 2,
        baseMoney: 700
    },
    5: {
        key: "major",
        minTotal: 320,
        maxTotal: 768,
        minEntries: 3,
        maxEntries: 4,
        qualityBonus: 1,
        maxCustomerRarity: 3,
        baseMoney: 1100
    },
    6: {
        key: "festival",
        minTotal: 512,
        maxTotal: 1024,
        minEntries: 3,
        maxEntries: 5,
        qualityBonus: 1,
        maxCustomerRarity: 3,
        baseMoney: 1700
    }
}

Order.gradeWeightsByReputation = {
    1: [[1, 1]],
    2: [
        [1, 0.45],
        [2, 0.55]
    ],
    3: [
        [2, 0.55],
        [3, 0.45]
    ],
    4: [
        [2, 0.2],
        [3, 0.5],
        [4, 0.3]
    ],
    5: [
        [3, 0.2],
        [4, 0.5],
        [5, 0.3]
    ],
    6: [
        [4, 0.2],
        [5, 0.5],
        [6, 0.3]
    ]
}

Order.orderClauses = {
    newcomer: {
        category: "support",
        exclusive: true,
        maxGrade: 2,
        spec: { countMultiplier: 0.25, moneyMultiplier: 2, reputationMultiplier: 0.5 }
    },
    small_trial: {
        category: "menu",
        maxGrade: 3,
        spec: { countMultiplier: 0.7, moneyMultiplier: 0.93, reputationMultiplier: 0.9, maxEntries: 1 }
    },
    lenient_acceptance: {
        category: "inspection",
        maxGrade: 3,
        spec: { minQualityBonus: -1, moneyMultiplier: 0.75, reputationMultiplier: 0.8 }
    },
    specialty_supply: {
        category: "menu",
        spec: { countMultiplier: 1.6, moneyMultiplier: 1.05, maxEntries: 1 }
    },
    banquet_assortment: {
        category: "menu",
        minGrade: 2,
        spec: {
            countMultiplier: 0.55,
            entryCountMultiplier: 1.5,
            moneyMultiplier: 1.1,
            reputationMultiplier: 1.15,
            minEntries: 2
        }
    },
    small_premium: {
        category: "scale",
        minGrade: 2,
        spec: { countMultiplier: 0.5, minQualityBonus: 1, moneyMultiplier: 2.2, reputationMultiplier: 1.25 }
    },
    bulk_purchase: {
        category: "scale",
        minGrade: 3,
        spec: { countMultiplier: 2, moneyMultiplier: 0.9, reputationMultiplier: 1.15 }
    },
    quality_inspection: {
        category: "inspection",
        minGrade: 3,
        spec: { minQualityBonus: 1, moneyMultiplier: 1.35, reputationMultiplier: 1.25 }
    },
    reputation_priority: {
        category: "settlement",
        spec: { moneyMultiplier: 0.7, reputationMultiplier: 1.75 }
    },
    cash_settlement: {
        category: "settlement",
        spec: { moneyMultiplier: 1.35, reputationMultiplier: 0.5, rewardMultiplier: 0.25 }
    },
    urgent_delivery: {
        category: "time",
        minGrade: 3,
        spec: { timeRewardBonus: 0.35, timeRewardDecayTicks: 2 * 24000 }
    }
}

Order.getCustomerUnlockLevel = function (customer) {
    if (customer == null || customer.rarity == null) return 1
    let unlockLevel = this.customerUnlockLevels[customer.rarity]
    if (unlockLevel == null) return 1
    return unlockLevel
}

Order.toTextValue = function (value) {
    if (value == null) return ""
    if (value.getAsString != null) return `${value.getAsString()}`
    return `${value}`
}

Order.toArray = function (value) {
    if (value == null) return []
    let result = []
    try {
        if (value.size != null && value.get != null) {
            let size = Math.max(0, Number(value.size()) || 0)
            for (let index = 0; index < size; index++) result.push(this.toTextValue(value.get(index)))
            return result
        }
    } catch (ignored) {}
    if (Array.isArray(value)) {
        for (let index = 0; index < value.length; index++) result.push(this.toTextValue(value[index]))
        return result
    }
    return [this.toTextValue(value)]
}

Order.toObjectArray = function (value) {
    if (value == null) return []
    let result = []
    try {
        if (value.size != null && value.get != null) {
            let size = Math.max(0, Number(value.size()) || 0)
            for (let index = 0; index < size; index++) result.push(value.get(index))
            return result
        }
    } catch (ignored) {}
    if (Array.isArray(value)) {
        for (let index = 0; index < value.length; index++) result.push(value[index])
        return result
    }
    return [value]
}

Order.mergeSpec = function (base, addition) {
    let result = base || {}
    if (addition == null) return result

    if (addition.customerGroups != null)
        result.customerGroups = this.toArray(result.customerGroups).concat(this.toArray(addition.customerGroups))
    if (addition.categoryGroups != null)
        result.categoryGroups = this.toArray(result.categoryGroups).concat(this.toArray(addition.categoryGroups))
    if (addition.requiredCategories != null) {
        let requiredCategories = this.toArray(result.requiredCategories).map(value => `${value}`)
        this.toArray(addition.requiredCategories).forEach(value => {
            let category = `${value}`
            if (requiredCategories.indexOf(category) < 0) requiredCategories.push(category)
        })
        result.requiredCategories = requiredCategories
    }

    if (addition.customerWeightBonus != null)
        result.customerWeightBonus = Object.assign(result.customerWeightBonus || {}, addition.customerWeightBonus)
    if (addition.categoryWeightBonus != null)
        result.categoryWeightBonus = Object.assign(result.categoryWeightBonus || {}, addition.categoryWeightBonus)

    if (addition.countMultiplier != null)
        result.countMultiplier =
            (result.countMultiplier == null ? 1 : result.countMultiplier) * addition.countMultiplier
    if (addition.entryCountMultiplier != null)
        result.entryCountMultiplier =
            (result.entryCountMultiplier == null ? 1 : result.entryCountMultiplier) * addition.entryCountMultiplier
    if (addition.minQualityBonus != null)
        result.minQualityBonus = (result.minQualityBonus || 0) + addition.minQualityBonus
    if (addition.moneyMultiplier != null)
        result.moneyMultiplier =
            (result.moneyMultiplier == null ? 1 : result.moneyMultiplier) * addition.moneyMultiplier
    if (addition.reputationMultiplier != null)
        result.reputationMultiplier =
            (result.reputationMultiplier == null ? 1 : result.reputationMultiplier) * addition.reputationMultiplier
    if (addition.rewardMultiplier != null)
        result.rewardMultiplier =
            (result.rewardMultiplier == null ? 1 : result.rewardMultiplier) * addition.rewardMultiplier
    if (addition.timeRewardBonus != null) result.timeRewardBonus = Math.max(0, Number(addition.timeRewardBonus) || 0)
    if (addition.timeRewardDecayTicks != null)
        result.timeRewardDecayTicks = Math.max(1, Math.round(Number(addition.timeRewardDecayTicks) || 1))
    if (addition.marketMultiplierFloor != null)
        result.marketMultiplierFloor = Math.max(1, Math.min(2, Number(addition.marketMultiplierFloor) || 1))
    if (addition.marketGapSelection === true) result.marketGapSelection = true
    if (addition.minGrade != null)
        result.minGrade = Math.max(result.minGrade == null ? 1 : result.minGrade, addition.minGrade)
    if (addition.maxGrade != null)
        result.maxGrade = Math.min(result.maxGrade == null ? 6 : result.maxGrade, addition.maxGrade)
    if (addition.minEntries != null)
        result.minEntries = Math.max(result.minEntries == null ? 1 : result.minEntries, addition.minEntries)
    if (addition.maxEntries != null)
        result.maxEntries = Math.min(result.maxEntries == null ? 99 : result.maxEntries, addition.maxEntries)

    return result
}
