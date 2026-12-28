// priority: 950

Order.reputation = {}

Order.reputation.key = "order_reputation"

/**
 *
 * @param {Internal.Player} player
 */
Order.reputation.getRawValue = function (player) {
    let value = player.persistentData.getInt(this.key)
    if (value < 0) {
        player.persistentData.putInt(this.key, 0)
        return 0
    }
    return value
}

Order.reputation.setRawValue = function (player, value) {
    let beforeLevel = this.getLevelByValue(this.getRawValue(player))
    let safeValue = Math.max(0, Math.floor(value))
    player.persistentData.putInt(this.key, safeValue)
    this.ensureCertificate(player)
    let afterLevel = this.getLevelByValue(safeValue)
    if (afterLevel > beforeLevel) {
        this.notifyMachineUnlocks(player, beforeLevel, afterLevel)
        this.notifyTradeUnlocks(player, beforeLevel, afterLevel)
    }
    return safeValue
}

Order.reputation.addValue = function (player, value) {
    if (player == null) return 0
    return this.setRawValue(player, this.getRawValue(player) + value)
}

Order.reputation.threshold = [0, 10, 20, 40, 60, 100]

Order.reputation.getLevelByValue = function (value) {
    for (let index = this.threshold.length - 1; index >= 0; index--) {
        if (value >= this.threshold[index]) return index + 1
    }
    return 1
}

Order.reputation.getCompletionBonus = function (order, qualityScore) {
    let completionScore = Math.max(0, qualityScore - 1)
    if (completionScore <= 0) return 0
    let entryFactor = 0.75 + order.entries.length * 0.5
    return Math.max(0, Math.min(6, Math.round(completionScore * entryFactor)))
}

Order.reputation.getOrderGainDetails = function (order, qualityScore) {
    Order.ensureDataLoaded()
    let customer = Order.customerProperties[order.type]
    let rarityBonus = 0
    switch (customer != null ? customer.rarity : "COMMON") {
        case "UNCOMMON":
            rarityBonus = 1
            break
        case "RARE":
            rarityBonus = 2
            break
        case "EPIC":
            rarityBonus = 3
            break
        default:
            rarityBonus = 0
            break
    }
    let entryBonus = Math.max(1, Math.round(order.entries.length * 0.5))
    let completionBonus = this.getCompletionBonus(order, qualityScore)
    let baseGain = Math.max(1, entryBonus + rarityBonus + completionBonus)
    let multiplier =
        order.rewardMultipliers != null && order.rewardMultipliers.reputation != null
            ? Number(order.rewardMultipliers.reputation)
            : 1
    let gain = Math.max(0, Math.round(baseGain * multiplier))
    return {
        gain: gain,
        baseGain: baseGain,
        multiplier: multiplier,
        rarityBonus: rarityBonus,
        entryBonus: entryBonus,
        completionBonus: completionBonus
    }
}

Order.reputation.getOrderGain = function (order, qualityScore) {
    return this.getOrderGainDetails(order, qualityScore).gain
}

Order.reputation.getPlayer = function (level, order) {
    if (level == null || order == null) return null

    function matchesOrderOwner(player) {
        if (player == null) return false
        if (order.ownerUUID != null && `${player.uuid}` == `${order.ownerUUID}`) return true
        return order.ownerName != null && `${player.username}` == `${order.ownerName}`
    }

    function findInPlayers(players) {
        let found = null
        if (players == null) return null
        players.forEach(player => {
            if (found == null && matchesOrderOwner(player)) found = player
        })
        return found
    }

    let sameLevelPlayer = findInPlayers(level.getPlayers())
    if (sameLevelPlayer != null) return sameLevelPlayer

    let server = level.server
    if (server == null) return null

    let found = null

    if (order.ownerUUID != null && global.CDServerJavaClasses != null && global.CDServerJavaClasses.$UUID != null) {
        try {
            found = server.getPlayerList().getPlayer(global.CDServerJavaClasses.$UUID.fromString(`${order.ownerUUID}`))
        } catch (error) {
            found = null
        }
    }
    if (found != null) return found

    try {
        return findInPlayers(server.getPlayerList().getPlayers())
    } catch (error) {
        return null
    }
}

Order.reputation.awardForOrder = function (level, order, qualityScore) {
    let player = this.getPlayer(level, order)
    if (player == null) return null
    let details = this.getOrderGainDetails(order, qualityScore)
    let beforeLevel = this.getLevel(player)
    let value = this.addValue(player, details.gain)
    let afterLevel = this.getLevel(player)
    return {
        player: player,
        gain: details.gain,
        completionBonus: details.completionBonus,
        rarityBonus: details.rarityBonus,
        entryBonus: details.entryBonus,
        value: value,
        level: afterLevel,
        leveledUp: afterLevel > beforeLevel
    }
}

/**
 *
 * @param {Internal.Player} player
 */
Order.reputation.getLevel = function (player) {
    return this.getLevelByValue(this.getRawValue(player))
}

Order.reputation.certificateItem = "createdelight:order_reputation_certificate"
Order.reputation.certificateIssuedKey = "order_reputation_certificate_issued"
Order.reputation.machinePermits = [
    {
        key: "order_board",
        level: 2,
        item: "createdelightcore:order_board",
        nameKey: "block.createdelightcore.order_board",
        roleKey: "tooltip.createdelight.order_machine.role.order_board"
    },
    {
        key: "supply_commission_table",
        level: 4,
        item: "createdelightcore:supply_commission_table",
        nameKey: "block.createdelightcore.supply_commission_table",
        roleKey: "tooltip.createdelight.order_machine.role.supply_commission_table",
        guideKey: "tooltip.createdelight.order_machine.guide.supply_commission_table"
    },
    {
        key: "order_requester",
        level: 5,
        item: "createdelightcore:order_requester",
        nameKey: "block.createdelightcore.order_requester",
        roleKey: "tooltip.createdelight.order_machine.role.order_requester"
    },
    {
        key: "order_submission_port",
        level: 6,
        item: "createdelight:order_submission_port",
        nameKey: "block.createdelight.order_submission_port",
        roleKey: "tooltip.createdelight.order_machine.role.order_submission_port"
    }
]

Order.reputation.createCertificateNbt = function (player) {
    let level = this.getLevel(player)
    let permits = {}
    this.machinePermits.forEach(permit => {
        if (level >= permit.level) permits[permit.key] = 1
    })
    return {
        OrderReputationLevel: level,
        OrderCertificateOwner: `${player.uuid}`,
        OrderMachinePermits: permits
    }
}

Order.reputation.createCertificate = function (player) {
    return Item.of(this.certificateItem, 1, this.createCertificateNbt(player))
}

Order.reputation.isOwnedCertificate = function (player, stack) {
    return (
        player != null &&
        stack != null &&
        stack.is(this.certificateItem) &&
        stack.nbt != null &&
        `${stack.nbt.OrderCertificateOwner}` == `${player.uuid}`
    )
}

Order.reputation.findCertificate = function (player) {
    let found = null
    player.inventory.allItems.forEach(stack => {
        if (found == null && this.isOwnedCertificate(player, stack)) found = stack
    })
    return found
}

Order.reputation.refreshCertificate = function (player, stack) {
    if (!this.isOwnedCertificate(player, stack)) return false
    stack.nbt = this.createCertificateNbt(player)
    player.getInventory().setChanged()
    return true
}

Order.reputation.ensureCertificate = function (player) {
    if (player == null || this.getLevel(player) < 2) return null

    let existing = this.findCertificate(player)
    if (existing != null) {
        this.refreshCertificate(player, existing)
        return existing
    }
    if (player.persistentData.getBoolean(this.certificateIssuedKey)) return null

    let certificate = this.createCertificate(player)
    player.give(certificate)
    player.persistentData.putBoolean(this.certificateIssuedKey, true)
    player.tell(Text.translate("message.createdelight.order_reputation_certificate.issued", this.getLevel(player)))
    return certificate
}

Order.reputation.getPermitIngredient = function (key) {
    let permits = {}
    permits[key] = 1
    return Item.of(this.certificateItem, 1, { OrderMachinePermits: permits }).weakNBT()
}

Order.reputation.notifyMachineUnlocks = function (player, beforeLevel, afterLevel) {
    this.machinePermits.forEach(permit => {
        if (permit.level > beforeLevel && permit.level <= afterLevel) {
            player.tell(
                Text.translate(
                    "message.createdelight.order_reputation_certificate.permit_unlocked",
                    permit.level,
                    Text.translate(permit.nameKey)
                )
            )
        }
    })
}

// ItemEvents.rightClicked("minecraft:stick", e => {
//     const {player, level} = e
//     let param = new $LootParams$Builder(level).create($LootContextParamSets.EMPTY)

//     Utils.server.lootData.getLootTable("createdelight:orders/random_hatbag").getRandomItems(param).forEach(item => player.give(item))
//     player.tell(123)
// })
