let Difficulty = {}

/**
 *
 * @param {Internal.ServerPlayer} player
 * @returns {number}
 */
Difficulty.getPlayerRawValue = function (player) {
    return global.CDServerJavaClasses.$CrossPlatformStuff.INSTANCE.getPlayerDifficultyData(player).get().difficultyLevel
}

Difficulty.setPlayerRawValue = function (player, number) {
    // Client.tell(number)
    global.difficultyCache = number
    return global.CDServerJavaClasses.$CrossPlatformStuff.INSTANCE.getPlayerDifficultyData(player)
        .get()
        .setDifficultyLevel(number)
}

Difficulty.getPlayerTier = function (player) {
    for (let index = 0; index < this.tierThreshold.length; index++) {
        if (this.getPlayerRawValue(player) <= this.tierThreshold[index]) return index
    }
    return this.tierThreshold.length
}

Difficulty.getPlayerCurrentProcess = function (player) {
    let tier = Difficulty.getPlayerTier(player)
    let rawValue = Difficulty.getPlayerRawValue(player)
    if (tier != this.tierThreshold.length) {
        return (rawValue - this.tierThreshold[tier]) / (this.tierThreshold[tier + 1] - this.tierThreshold[tier])
    } else return 0
}

Difficulty.setPlayerCurrentProcess = function (player, process) {
    let tier = Difficulty.getPlayerTier(player)
    if (tier != this.tierThreshold.length) {
        Difficulty.setPlayerRawValue(
            player,
            (this.tierThreshold[tier + 1] - this.tierThreshold[tier]) * process + this.tierThreshold[tier]
        )
    }
}

Difficulty.getPlayerCurrentProcessValue = function (player, process) {
    let tier = Difficulty.getPlayerTier(player)
    if (tier != this.tierThreshold.length)
        return this.tierThreshold[tier - 1] + (this.tierThreshold[tier] - this.tierThreshold[tier - 1]) * process
    else return this.tierThreshold[tier - 1]
}

PlayerEvents.loggedIn(e => {
    global.difficultyCache = Difficulty.getPlayerRawValue(e.player)
})

Difficulty.tierThreshold = [0, 100, 200, 300, 450, 600]

Difficulty.tierLangKeys = [
    "difficulty.createdelight.tier.0",
    "difficulty.createdelight.tier.1",
    "difficulty.createdelight.tier.2",
    "difficulty.createdelight.tier.3",
    "difficulty.createdelight.tier.4",
    "difficulty.createdelight.tier.5",
    "difficulty.createdelight.tier.6"
]

Difficulty.getTierFromValue = function (value) {
    for (let index = 0; index < this.tierThreshold.length; index++) {
        if (value <= this.tierThreshold[index]) return index
    }
    return this.tierThreshold.length
}
