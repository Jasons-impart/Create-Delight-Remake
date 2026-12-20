ServerEvents.tags("item", event => {
    if (!global.CDPrestigeDrinks.length) return
    global.CDPrestigeDrinks.forEach(drink => {
        event.add(drink.barrel ? "createdelight:tavern_fermented_drinks" : "createdelight:tavern_cocktails", drink.item)
        if (drink.drunk) event.add("createdelight:alcohol/western_drunk_sources", drink.item)
        else event.add(drink.barrel ? "createdelight:order/drink" : "createdelight:order/western_wine", drink.item)
    })
    event.add("quality_food:material_whitelist", [
        "kaleidoscope_prestige:sculk_grape", "kaleidoscope_prestige:sculk_grape_bucket",
        "kaleidoscope_prestige:netherite_grape", "kaleidoscope_prestige:netherite_grape_bucket"
    ])
    event.add("forge:fruits/grape", ["kaleidoscope_prestige:sculk_grape", "kaleidoscope_prestige:netherite_grape"])
})

ServerEvents.tags("fluid", event => {
    if (!global.CDPrestigeDrinks.length) return
    const juices = /^kaleidoscope_prestige:(flowing_)?(sculk|netherite)_grape_juice$/
    event.add("quality_food_fluids:quality_fluids", juices)
    event.add("quality_food_fluids:world_quality_fluids", juices)
})

ServerEvents.tags("block", event => {
    if (!global.CDPrestigeDrinks.length) return
    event.add("quality_food:quality_blocks", global.CDPrestigeDrinks.filter(drink => !drink.barrel).map(drink => drink.item))
})
