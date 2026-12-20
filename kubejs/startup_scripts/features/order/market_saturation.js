// priority: 950

Order.marketSaturation = {}

Order.marketSaturation.getDay = function (playerOrLevel) {
    let level = playerOrLevel == null ? null : (playerOrLevel.level || playerOrLevel)
    if (level == null || level.dayTime == null)
        return 0
    return Math.floor(level.dayTime() / 24000)
}

Order.marketSaturation.createData = function (day) {
    return {
        lastDay: day,
        categories: {},
        customers: {}
    }
}

Order.marketSaturation.read = function (player) {
    let config = Order.marketSaturationConfig
    let day = this.getDay(player)
    if (player == null || player.persistentData == null)
        return this.createData(day)

    let raw = player.persistentData.getString(config.storageKey)
    if (raw == null || raw.length == 0)
        return this.createData(day)

    try {
        let data = JSON.parse(raw)
        data.categories = data.categories || {}
        data.customers = data.customers || {}
        data.lastDay = data.lastDay == null ? day : data.lastDay
        return data
    } catch (error) {
        return this.createData(day)
    }
}

Order.marketSaturation.write = function (player, data) {
    if (player == null || player.persistentData == null)
        return
    player.persistentData.putString(Order.marketSaturationConfig.storageKey, JSON.stringify(data))
}

Order.marketSaturation.decay = function (data, day) {
    let config = Order.marketSaturationConfig
    let elapsed = Math.max(0, day - (data.lastDay == null ? day : data.lastDay))
    if (elapsed <= 0) {
        data.lastDay = day
        return data
    }

    let factor = Math.pow(config.decayPerDay, elapsed)
    ;["categories", "customers"].forEach(group => {
        let values = data[group] || {}
        for (let key in values) {
            values[key] *= factor
            if (values[key] < 0.01)
                delete values[key]
        }
        data[group] = values
    })
    data.lastDay = day
    return data
}

Order.marketSaturation.getModifier = function (player, order) {
    Order.ensureDataLoaded()
    let config = Order.marketSaturationConfig
    if (player == null || order == null || order.entries == null || order.entries.length == 0)
        return this.applyPolicy(order, {
            multiplier: 1,
            bonus: 0,
            consumedBonus: 0,
            rawConsumption: 0,
            saturated: false,
            categoryPressure: 0,
            customerPressure: 0
        })

    let data = this.decay(this.read(player), this.getDay(player))
    let categoryPressure = 0
    order.entries.forEach(entry => {
        categoryPressure += data.categories[entry.id] || 0
    })
    categoryPressure /= Math.max(1, order.entries.length)

    let customerPressure = data.customers[order.type] || 0
    let maxBonus = Math.max(0, Number(config.maxBonus))
    let rawConsumption = categoryPressure * config.categoryPenalty + customerPressure * config.customerPenalty
    let consumedBonus = Math.min(maxBonus, Math.max(0, rawConsumption))
    let availableBonus = Math.max(0, maxBonus - consumedBonus)
    return this.applyPolicy(order, {
        multiplier: 1 + availableBonus,
        bonus: availableBonus,
        consumedBonus: consumedBonus,
        rawConsumption: rawConsumption,
        saturated: rawConsumption >= maxBonus - 0.0001,
        categoryPressure: categoryPressure,
        customerPressure: customerPressure
    })
}

Order.marketSaturation.applyPolicy = function (order, result) {
    if (result == null)
        return result
    let floor = order == null || order.generationSpec == null
        ? NaN
        : Number(order.generationSpec.marketMultiplierFloor)
    if (!isFinite(floor) || floor <= 1)
        return result

    floor = Math.max(1, Math.min(2, floor))
    result.marketMultiplierFloor = floor
    if (Number(result.multiplier) + 0.0001 < floor) {
        result.multiplier = floor
        result.bonus = floor - 1
        result.floorApplied = true
    }
    return result
}

Order.marketSaturation.recordCompletion = function (player, order, completionScale) {
    Order.ensureDataLoaded()
    let config = Order.marketSaturationConfig
    if (player == null || order == null || order.entries == null)
        return null

    let scaleFactor = completionScale == null ? 1 : Math.max(0, Math.min(1, Number(completionScale) || 0))
    let day = this.getDay(player)
    let data = this.decay(this.read(player), day)
    let activeCategories = {}
    order.entries.forEach(entry => {
        activeCategories[entry.id] = true
    })

    let categoryRecovery = config.categoryCrossRecovery
    let customerRecovery = config.customerCrossRecovery
    for (let id in data.categories) {
        if (activeCategories[id])
            continue
        data.categories[id] *= categoryRecovery
        if (data.categories[id] < 0.01)
            delete data.categories[id]
    }
    for (let id in data.customers) {
        if (id == order.type)
            continue
        data.customers[id] *= customerRecovery
        if (data.customers[id] < 0.01)
            delete data.customers[id]
    }

    let categoryScales = {}
    order.entries.forEach(entry => {
        let property = Order.orderProperties[entry.id]
        let baseCount = property == null ? 64 : property.base_count
        categoryScales[entry.id] = (categoryScales[entry.id] || 0) + entry.count / Math.max(1, baseCount * 4)
    })

    let categoryScaleMax = config.categoryCompletionScaleMax
    for (let id in categoryScales) {
        let scale = Math.max(1, Math.min(categoryScaleMax, categoryScales[id]))
        data.categories[id] = (data.categories[id] || 0) + config.categoryCompletionGain * scale * scaleFactor
    }
    if (order.type != null)
        data.customers[order.type] = (data.customers[order.type] || 0) + config.customerCompletionGain * scaleFactor

    this.write(player, data)
    return data
}

Order.marketSaturation.pickUnderSuppliedCategory = function (player, grade, spec, requiredCategories, rng) {
    Order.ensureDataLoaded()
    if (player == null)
        return null

    let reputationLevel = Order.reputation.getLevel(player)
    let gradeProfile = Order.gradeProfiles[grade] || Order.gradeProfiles[1]
    let required = Order.toArray(requiredCategories).map(value => `${value}`)
    let data = this.decay(this.read(player), this.getDay(player))
    let candidates = {}

    for (let customerKey in Order.customerProperties) {
        if (!Object.prototype.hasOwnProperty.call(Order.customerProperties, customerKey))
            continue
        let customer = Order.customerProperties[customerKey]
        if (customer.max_count < required.length + 1)
            continue
        if (required.some(category => customer.entries[category] == null))
            continue
        let unlockLevel = Order.getCustomerUnlockLevel(customer)
        if (reputationLevel < unlockLevel)
            continue
        let rarityRank = Order.customerRarityRanks[customer.rarity] == null
            ? 0 : Order.customerRarityRanks[customer.rarity]
        if (rarityRank > gradeProfile.maxCustomerRarity)
            continue

        let customerWeight = Math.max(0, Number(customer.chance) || 0)
        customerWeight *= 1 + Math.max(0, reputationLevel - unlockLevel) * 0.15
        customerWeight *= Order.getCustomerWeightMultiplier(customerKey, spec)
        if (customerWeight <= 0)
            continue

        for (let category in customer.entries) {
            if (!Object.prototype.hasOwnProperty.call(customer.entries, category)
                || required.indexOf(category) >= 0 || Order.orderProperties[category] == null)
                continue
            let entryValue = customer.entries[category]
            let entryWeight = Array.isArray(entryValue) ? Number(entryValue[0]) : Number(entryValue)
            entryWeight = Math.max(0, entryWeight || 0) * Order.getEntryWeightMultiplier(category, spec)
            if (entryWeight <= 0)
                continue
            if (candidates[category] == null) {
                candidates[category] = {
                    key: category,
                    pressure: Math.max(0, Number(data.categories[category]) || 0),
                    weight: 0
                }
            }
            candidates[category].weight += customerWeight * entryWeight
        }
    }

    let values = Object.keys(candidates).map(key => candidates[key])
    if (values.length == 0)
        return null
    let minimumPressure = values.reduce((minimum, value) => Math.min(minimum, value.pressure), Infinity)
    let scarce = values.filter(value => value.pressure <= minimumPressure + 0.05)
    let totalWeight = 0
    scarce.forEach(value => totalWeight += Math.max(0, value.weight))
    if (totalWeight <= 0)
        return scarce[0].key

    let random = rng == null ? Utils.random : rng
    let roll = random.nextFloat() * totalWeight
    for (let i = 0; i < scarce.length; i++) {
        roll -= Math.max(0, scarce[i].weight)
        if (roll <= 0)
            return scarce[i].key
    }
    return scarce[scarce.length - 1].key
}
