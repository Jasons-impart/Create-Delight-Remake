// priority: -900
ServerEvents.recipes(event => {
    const pineappleJuice = "kaleidoscope_fruit_brew:pineapple_juice"
    const pineappleSlice = "fruitsdelight:pineapple_slice"
    const durianJuice = "kaleidoscope_fruit_brew:durian_juice"
    const durianFlesh = "fruitsdelight:durian_flesh"

    event.recipes.kaleidoscope_tavern
        .pressing_tub(pineappleJuice, pineappleSlice, 125)
        .id("kaleidoscope_tavern:pressing_tub/pineapple_bucket")
    event.recipes.kaleidoscope_tavern
        .pressing_tub(durianJuice, durianFlesh, 250)
        .id("kaleidoscope_tavern:pressing_tub/durian_bucket")

    const cgtMods = ["creategearsandtavern", "kaleidoscope_fruit_brew", "fruitsdelight", "farmersdelight"]
    if (cgtMods.every(mod => Platform.isLoaded(mod))) {
        event.recipes.create
            .compacting(Fluid.of(pineappleJuice, 1000), "8x " + pineappleSlice)
            .id("creategearsandtavern:compacting/pineapple_juice_from_pineapple")
        event.recipes.create
            .compacting(Fluid.of(durianJuice, 1000), "4x " + durianFlesh)
            .id("creategearsandtavern:compacting/durian_juice_from_durian")
    }

    global.CDTavernBarrelBatches.fruitBrew.forEach(drink => {
        add_tavern_barrel_batch(event, drink.item, drink.container, drink.barrel)
    })
})
