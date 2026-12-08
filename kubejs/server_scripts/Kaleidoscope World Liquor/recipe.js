// priority: -900
ServerEvents.recipes(event => {
    if (!global.CDWorldLiquorDrinks.length) return

    const worldLiquor = "kaleidoscope_world_liquor:"
    // 原配方引用本包未安装的森罗物语物品，先按 ID 移除，避免解析原配方。
    remove_recipes_id(event, [worldLiquor + "barrel/dassai", worldLiquor + "barrel/maotai"])
    global.CDTavernBarrelBatches.worldLiquor.forEach(drink => {
        add_tavern_barrel_batch(event, drink.item, drink.container, drink.barrel)
    })

    const tavern = "kaleidoscope_tavern:"
    const shaker = event.recipes.kaleidoscope_tavern.shaker
    const gin = worldLiquor + "bombay_sapphire_gin"
    const cola = worldLiquor + "cola"
    const soda = "cosmopolitan:spring_soda"
    const phantomMembrane = "minecraft:phantom_membrane"
    const hotPepper = "mynethersdelight:bullet_pepper"
    const lime = "collectorsreap:lime_slice"
    const shrimp = "crabbersdelight:shrimp"

    shaker(worldLiquor + "around_the_world", [
        worldLiquor + "maotai", worldLiquor + "skyy_vodka", "ends_delight:chorus_fruit_grain"
    ]).id(worldLiquor + "shaker/around_the_world")
    shaker(worldLiquor + "gin_tonic", [gin, worldLiquor + "tonic_water", lime])
        .id(worldLiquor + "shaker/gin_tonic")
    shaker(worldLiquor + "highball", [worldLiquor + "jack_daniel", soda, phantomMembrane])
        .id(worldLiquor + "shaker/highball")
    shaker(worldLiquor + "highball", [worldLiquor + "johnnie_walker", soda, phantomMembrane])
        .id(worldLiquor + "shaker/highball1")
    shaker(worldLiquor + "jerk", [
        worldLiquor + "bamboo_leaf_green_liquor", hotPepper, "irons_spellbooks:arcane_essence"
    ]).id(worldLiquor + "shaker/jerk")
    shaker(worldLiquor + "long_island_iced_tea", [cola, gin, worldLiquor + "spiryt_vodka"])
        .id(worldLiquor + "shaker/long_island_iced_tea")
    shaker(worldLiquor + "long_island_iced_tea", [
        worldLiquor + "bacardi_carta_blanca", "kaleidoscope_fruit_brew:tequila", worldLiquor + "absolut_vodka"
    ]).id(worldLiquor + "shaker/long_island_iced_tea1")
    shaker(worldLiquor + "pine_colada", [worldLiquor + "pina_colada", "crabbersdelight:coconut_milk", hotPepper])
        .id(worldLiquor + "shaker/pine_colada")
    shaker(worldLiquor + "shrimp_cocktail", [worldLiquor + "smirnoff_red_vodka", shrimp, lime])
        .id(worldLiquor + "shaker/shrimp_cocktail")
    shaker(worldLiquor + "shrimp_cocktail", [worldLiquor + "dassai", shrimp, hotPepper])
        .id(worldLiquor + "shaker/shrimp_cocktail1")

    // 世界名酒也为森罗特调提供原生替代配方，与酒馆的配方分别覆写。
    const color = name => "#" + tavern + "cocktail_ingredient_" + name
    const tavernAlternatives = {
        allium_garden: [color("dark_purple"), "minecraft:allium", "fruitsdelight:lemon_slice"],
        brass_heart: [color("orange"), "minecraft:honeycomb", "fruitsdelight:orange"],
        depth_charge: [color("dark_blue"), color("light_blue"), "minecraft:prismarine_shard"],
        godfather: [color("brown"), "neapolitan:vanilla_pods", "minecraft:sugar"],
        grasshopper: [color("aqua"), "neapolitan:mint_candies", "minecraft:milk_bucket"],
        screwdriver: [color("white"), "fruitsdelight:orange", "minecraft:ice"],
        sculk_special: [color("dark_blue"), "minecraft:echo_shard", "minecraft:sculk"],
        white_lady: [color("aqua"), "fruitsdelight:lemon_slice", "minecraft:honeycomb"]
    }
    Object.keys(tavernAlternatives).forEach(path => {
        shaker(tavern + path, tavernAlternatives[path]).id(worldLiquor + "shaker/" + path + "1")
    })
})
