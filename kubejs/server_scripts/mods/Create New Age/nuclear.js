ServerEvents.recipes(e => {
    const { create, vintageimprovements } = e.recipes
    remove_recipes_id(e, [
        "create_new_age:thorium_multiplication",
        "create_new_age:sequenced_assembly/reactor_casing",
        "create_new_age:shaped/reactor_glass",
        "create_new_age:sequenced_assembly/nuclear_fuel"
    ])
    //核反应堆材料
    let iner_1 = "create_new_age:incomplete_reactor_casing"
    create
        .sequenced_assembly("create_new_age:reactor_casing", "northstar:titanium_sheetmetal", [
            create.deploying(iner_1, [iner_1, "createmetallurgy:graphite"]),
            create.deploying(iner_1, [iner_1, "alexscaves:polymer_plate"]),
            create.pressing(iner_1, iner_1)
        ])
        .loops(1)
        .transitionalItem(iner_1)
        .id("createdelight:reactor/reactor_casing")

    create
        .item_application("create_new_age:reactor_glass", ["create_new_age:reactor_casing", "#forge:glass"])
        .id("createdelight:item_application/reactor_glass")
    //钍再生减少水的消耗
    create
        .mixing("2x create_new_age:thorium", [
            Fluid.water(500),
            "minecraft:stone",
            "minecraft:clay",
            "create_new_age:thorium"
        ])
        .id("createdelight:thorium_multiplication")
    vintageimprovements
        .pressurizing("create_new_age:radioactive_thorium", [
            Fluid.of("createdelightcore:nuclear_waste", 1000),
            "create_new_age:thorium"
        ])
        .superheated()
        .id("createdelight:pressurizing/radioactive_thorium")
    vintageimprovements
        .vacuumizing("alexscaves:unrefined_waste", Fluid.of("createdelightcore:nuclear_waste", 500))
        .superheated()
        .id("createdelight:vacuumizing/unrefined_waste")
})

ServerEvents.tags("minecraft:block", e => {
    e.add("create_new_age:stops_radiation", "mbd2:reactor", "mbd2:reactor_vent")
})
