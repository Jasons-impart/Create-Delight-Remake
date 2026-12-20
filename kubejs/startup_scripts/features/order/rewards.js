// priority: 950

Order.timeRewardConfig = {
    initialBonus: 0.25,
    decayTicks: 3 * 24000
}

Order.getTimeRewardGameTime = function (playerOrLevel) {
    let level = playerOrLevel == null ? null : (playerOrLevel.level || playerOrLevel)
    if (level == null)
        return 0
    let value = level.time
    if (typeof value == "function")
        value = value()
    value = Number(value)
    return isFinite(value) ? Math.max(0, value) : 0
}

Order.getTimeRewardModifier = function (order, playerOrLevel) {
    let generationSpec = order == null ? null : order.generationSpec
    let customBonus = generationSpec == null ? NaN : Number(generationSpec.timeRewardBonus)
    let customDecayTicks = generationSpec == null ? NaN : Number(generationSpec.timeRewardDecayTicks)
    let hasCustomPolicy = isFinite(customBonus) && customBonus >= 0
        && isFinite(customDecayTicks) && customDecayTicks > 0
    let initialBonus = hasCustomPolicy ? customBonus : Math.max(0, Number(this.timeRewardConfig.initialBonus) || 0)
    let decayTicks = hasCustomPolicy ? customDecayTicks : Math.max(1, Number(this.timeRewardConfig.decayTicks) || 1)
    let acceptedGameTime = order == null ? NaN : Number(order.acceptedGameTime)
    let currentGameTime = this.getTimeRewardGameTime(playerOrLevel)
    if (!isFinite(acceptedGameTime) || acceptedGameTime < 0 || currentGameTime < acceptedGameTime) {
        return {
            multiplier: 1,
            bonus: 0,
            elapsedTicks: 0,
            remainingTicks: 0
        }
    }

    let elapsedTicks = Math.max(0, currentGameTime - acceptedGameTime)
    let remainingRatio = Math.max(0, 1 - elapsedTicks / decayTicks)
    let bonus = initialBonus * remainingRatio
    return {
        multiplier: 1 + bonus,
        bonus: bonus,
        elapsedTicks: elapsedTicks,
        remainingTicks: Math.max(0, decayTicks - elapsedTicks),
        configuredBonus: initialBonus,
        decayTicks: decayTicks,
        customPolicy: hasCustomPolicy
    }
}

/**
 *
 * @param {{type: string, entries: [{ id: string, count: number, minQuality: number }]}} order
 */
Order.calculateMoneyReward = function(order) {
    this.ensureDataLoaded()
    let origin = this.customerProperties[order.type]
    if (origin == null)
        return 0
    let rarityBonus = 1
    switch (origin.rarity) {
        case "UNCOMMON":
            rarityBonus = 1.25
            break;
        case "RARE":
            rarityBonus = 1.5
            break;
        case "EPIC":
            rarityBonus = 2
            break;
        default:
            rarityBonus = 1
            break;
    }
    let chanceBonus = 1 / origin.chance
    let goodsBonus = 0
    order.entries.forEach(entry => {
        let property = this.orderProperties[entry.id]
        if (property == null)
            return
        let qualityMultiplier = 1 + 0.2 * (entry.minQuality - 1)
        let rewardWeight = Math.max(0.1, Number(property.reward_weight) || 1)
        goodsBonus += qualityMultiplier * entry.count / Math.max(1, property.base_count) * rewardWeight
    })
    let grade = Math.max(1, Math.min(6, Number(order.orderGrade || order.generationSpec?.orderGrade) || 1))
    let gradeProfile = this.gradeProfiles[grade] || this.gradeProfiles[1]
    let gradeBaseMoney = Math.max(0, Number(gradeProfile.baseMoney) || 0)
    let multiplier = order.rewardMultipliers != null && order.rewardMultipliers.money != null
        ? order.rewardMultipliers.money
        : 1
    if (order.marketSaturation != null && order.marketSaturation.multiplier > 0)
        multiplier /= order.marketSaturation.multiplier
    // Consumers keep the historical API contract and multiply this value by
    // the customer's reward_money. Normalize the fixed grade fee here so it
    // is paid exactly once, while order/clause multipliers only affect work.
    return gradeBaseMoney / Math.max(1, origin.reward_money)
        + rarityBonus * chanceBonus * goodsBonus * multiplier
}

/**
 *
 * @param {Internal.ItemStack} item
 * @param {string} type
 */
Order.getGoodsOrderProperty = function (item, type) {
    let goodsMap = CreateDelight.goodsMap.get(type)
    if (goodsMap != null)
        return goodsMap(item)
    let quality = global.CDStartupJavaClasses.$OrderGoodsQuality.getQuality(item, type)
    return quality > 0 ? quality : undefined
}
/**
 * 创建订单商会凭证。交易匹配只依赖 TicketColor 与 TicketID，
 * 不写入自定义名称，避免额外 display NBT 破坏 LC 的严格匹配。
 * @param {number} count
 * @returns {Internal.ItemStack}
 */
Order.getGuildVoucher = function (count) {
    return Item.of('lightmanscurrency:ticket', Math.max(1, Number(count) || 1), `{
        TicketColor: ${Order.guildVoucherColor},
        TicketID: -10 }`)
}
