ServerEvents.recipes(e => {
    const { create } = e.recipes
    // 混合燃料
    create.mixing(
        Fluid.of("createdelight:fuel_mixtures", 100),
        [
            Fluid.of("createdieselgenerators:gasoline", 50),
            Fluid.of("createdieselgenerators:diesel", 50)
        ]
    ).id("createdelight:recipes/fuel_mixtures")
    create.mixing(
        Fluid.of("createdelight:fuel_mixtures", 200),
        [
            Fluid.of("createdieselgenerators:gasoline", 50),
            Fluid.of("createdieselgenerators:biodiesel", 75)
        ]
    ).id("createdelight:sub_recipes/fuel_mixtures")

    create.filling(
        "createdelight:fuel_hotcream",
        [
            "mynethersdelight:powder_cannon",
            Fluid.of("createdelight:fuel_mixtures", 50)
        ]
    ).id("createdelight:filling/fuel_hotcream")
})
