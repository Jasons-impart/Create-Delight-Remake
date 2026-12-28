StartupEvents.postInit(() => {
    if (!Platform.isLoaded("jeed") || !Item.exists("kaleidoscope_tavern:wine")) return
    if (!global.CDStartupJavaClasses.$TavernJeedRecipes) return

    // 对齐 CDC TavernQuality.effects：瓶酒和醋固定取原生第三档，杯装鸡尾酒取第一档。
    // QF 负责等级和时长；来源按实际可获得的效果登记，不混入原生其他品质档。
    // 对照森罗酒馆原生数据和整合包的 datamap/drink_effect 覆写。
    const drinkEffects = {
        "allium_garden": ["kaleidoscope_tavern:xp_drain"],
        "bloody_mary": ["kaleidoscope_tavern:bloody_mary"],
        "brandy": ["kaleidoscope_tavern:slightly_tipsy", "kaleidoscope_tavern:high_heels"],
        "brass_heart": ["kaleidoscope_tavern:ardent_heat"],
        "carignan": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:instant_health", "fruitsdelight:appetizing"],
        "champagne": ["kaleidoscope_tavern:slightly_tipsy", "kaleidoscope_tavern:high_heels", "minecraft:jump_boost"],
        "depth_charge": ["kaleidoscope_tavern:ardent_heat"],
        "emerald": ["kaleidoscope_tavern:long_reach"],
        "glowflower_brew": ["kaleidoscope_tavern:slightly_tipsy", "kaleidoscope_tavern:vision"],
        "godfather": ["kaleidoscope_tavern:zenith"],
        "grasshopper": ["kaleidoscope_tavern:grass_stealth"],
        "honey_wine": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:resistance"],
        "ice_wine": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:fire_resistance"],
        "luminous_bride": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:night_vision", "minecraft:glowing"],
        "madame_shexiang": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:resistance", "minecraft:luck"],
        "miners_star": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:haste"],
        "mojito": ["kaleidoscope_tavern:vision"],
        "mother_snow": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:fire_resistance", "minecraft:speed"],
        "mystery_cocktail": ["kaleidoscope_tavern:slightly_tipsy"],
        "nether_special": ["kaleidoscope_tavern:tomb_raider"],
        "plum_wine": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:water_breathing", "fruitsdelight:leaf_piercing"],
        "polaris_sweet_white": [
            "kaleidoscope_tavern:slightly_tipsy",
            "minecraft:fire_resistance",
            "minecraft:slow_falling"
        ],
        "red_queen": ["kaleidoscope_tavern:slightly_tipsy", "kaleidoscope_tavern:bloody_mary", "minecraft:absorption"],
        "riesling_dry_white": [
            "kaleidoscope_tavern:slightly_tipsy",
            "kaleidoscope_tavern:grass_stealth",
            "fruitsdelight:refreshing"
        ],
        "rum": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:bad_omen"],
        "sakura_wine": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:regeneration", "fruitsdelight:heal_aura"],
        "sauvignon_blanc_dry_white": [
            "kaleidoscope_tavern:slightly_tipsy",
            "kaleidoscope_tavern:grass_stealth",
            "minecraft:speed"
        ],
        "screwdriver": ["kaleidoscope_tavern:upside_down"],
        "sculk_special": ["kaleidoscope_tavern:shriek_attack"],
        "sherry": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:fire_resistance", "minecraft:absorption"],
        "sunset_glow": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:resistance", "fruitsdelight:recovering"],
        "sweet_berry_wine": ["kaleidoscope_tavern:slightly_tipsy", "kaleidoscope_tavern:bloody_mary"],
        "vinegar": [
            "kaleidoscope_tavern:slightly_tipsy",
            "minecraft:blindness",
            "minecraft:mining_fatigue",
            "minecraft:speed",
            "minecraft:jump_boost",
            "minecraft:haste"
        ],
        "vodka": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:strength"],
        "whiskey": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:strength", "minecraft:resistance"],
        "white_lady": ["kaleidoscope_tavern:high_heels"],
        "wine": ["kaleidoscope_tavern:slightly_tipsy", "minecraft:regeneration"]
    }
    // 特调可继承这些基酒的效果。
    const bottleDrinks = [
        "brandy",
        "carignan",
        "champagne",
        "glowflower_brew",
        "honey_wine",
        "ice_wine",
        "luminous_bride",
        "madame_shexiang",
        "miners_star",
        "mother_snow",
        "plum_wine",
        "polaris_sweet_white",
        "red_queen",
        "riesling_dry_white",
        "rum",
        "sakura_wine",
        "sauvignon_blanc_dry_white",
        "sherry",
        "sunset_glow",
        "sweet_berry_wine",
        "vodka",
        "whiskey",
        "wine"
    ]
    const hasUnifiedDrunk = Platform.isLoaded("youkaishomecoming")
    Object.keys(drinkEffects).forEach(drink => {
        const signatureBase = bottleDrinks.includes(drink)
        drinkEffects[drink].forEach(effect => {
            const sourceEffect =
                hasUnifiedDrunk && drink !== "vinegar" && effect === "kaleidoscope_tavern:slightly_tipsy"
                    ? "youkaishomecoming:drunk"
                    : effect
            global.CDStartupJavaClasses.$TavernJeedRecipes.registerDrinkEffect(
                "kaleidoscope_tavern:" + drink,
                sourceEffect,
                signatureBase
            )
        })
    })
    global.CDKaleidoscopeFruitBrewDrinks.forEach(drink => {
        drink.tavernEffects.forEach(effect => {
            global.CDStartupJavaClasses.$TavernJeedRecipes.registerDrinkEffect(drink.item, effect, true)
        })
    })
    // 森罗自由特调按颜色标签选基酒，世界名酒按成品登记饮用效果。
    global.CDWorldLiquorDrinks.forEach(drink => {
        drink.tavernEffects.forEach(effect => {
            const sourceEffect =
                hasUnifiedDrunk && effect === "kaleidoscope_tavern:slightly_tipsy" ? "youkaishomecoming:drunk" : effect
            global.CDStartupJavaClasses.$TavernJeedRecipes.registerDrinkEffect(drink.item, sourceEffect, false)
        })
    })
    // 教父与宿命之海在传送后按等级施加药效，饮品数据只列出主效果。
    global.CDStartupJavaClasses.$TavernJeedRecipes.registerDrinkEffect(
        "kaleidoscope_tavern:godfather",
        "minecraft:hunger",
        false
    )
    global.CDStartupJavaClasses.$TavernJeedRecipes.registerDrinkEffect(
        "kaleidoscope_tavern:godfather",
        "minecraft:slow_falling",
        false
    )
    global.CDStartupJavaClasses.$TavernJeedRecipes.registerDrinkEffect(
        "kaleidoscope_tavern:godfather",
        "minecraft:regeneration",
        false
    )
    global.CDStartupJavaClasses.$TavernJeedRecipes.registerDrinkEffect(
        "kaleidoscope_tavern:godfather",
        "minecraft:absorption",
        false
    )
    global.CDStartupJavaClasses.$TavernJeedRecipes.registerDrinkEffect(
        "kaleidoscope_world_liquor:long_island_iced_tea",
        "minecraft:hunger",
        false
    )
    global.CDStartupJavaClasses.$TavernJeedRecipes.registerDrinkEffect(
        "kaleidoscope_world_liquor:long_island_iced_tea",
        "minecraft:regeneration",
        false
    )
    global.CDStartupJavaClasses.$TavernJeedRecipes.registerDrinkEffect(
        "kaleidoscope_world_liquor:long_island_iced_tea",
        "minecraft:absorption",
        false
    )
})
