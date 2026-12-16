ServerEvents.tags("item", event => {
    event.add("createdelight:tavern_shaker_mixers", [
        "cosmopolitan:spring_soda",
        "minecraft:ice",
        "crabbersdelight:coconut_milk",
        "fruitsdelight:pineapple_slice",
        "collectorsreap:lime_slice",
        "neapolitan:mint_candies",
        "mynethersdelight:bullet_pepper",
        "ends_delight:chorus_fruit_grain",
        "minecraft:glow_berries",
        "irons_spellbooks:arcane_essence",
        "crabbersdelight:shrimp",
        "minecraft:phantom_membrane"
    ])
    if (!global.CDWorldLiquorDrinks.length) return

    global.CDWorldLiquorDrinks.forEach(drink => {
        event.add(drink.barrel ? "createdelight:tavern_fermented_drinks" : "createdelight:tavern_cocktails", drink.item)
        event.add("quality_food:material_whitelist", drink.item)
    })
    event.add("quality_food:material_whitelist", [
        "kaleidoscope_world_liquor:cola",
        "kaleidoscope_world_liquor:tonic_water"
    ])
    event.add("createdelight:tavern_shaker_mixers", [
        "kaleidoscope_world_liquor:cola",
        "kaleidoscope_world_liquor:tonic_water",
        "ends_delight:dragon_breath_soda",
        "iceandfire:pixie_dust"
    ])
    event.remove("kaleidoscope_tavern:cocktail_ingredient_brown", "kaleidoscope_world_liquor:cola")
    event.remove("kaleidoscope_tavern:cocktail_ingredient_white", "kaleidoscope_world_liquor:tonic_water")
})

ServerEvents.tags("block", event => {
    event.add("quality_food:quality_blocks", global.CDWorldLiquorDrinks.filter(drink => !drink.barrel).map(drink => drink.item))
})

ServerEvents.tags("entity_type", event => {
    if (!global.CDWorldLiquorDrinks.length) return

    event.add("kaleidoscope_world_liquor:bosses", [
        "#forge:bosses",
        "#c:bosses",
        "#more_mod_tetra:bosses"
    ])
})

ServerEvents.tags("fluid", event => {
    event.remove("quality_food_fluids:quality_fluids", "cosmopolitan:birch_sap")
    if (!global.CDWorldLiquorDrinks.length) return

    event.add("quality_food_fluids:quality_fluids", [
        "createdelight:cola",
        "createdelight:tonic_water"
    ])
})
