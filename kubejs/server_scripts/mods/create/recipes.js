ServerEvents.recipes(e => {
    const { create, vintageimprovements, minecraft, kubejs, createmetallurgy } = e.recipes
    remove_recipes_id(e, [
        "create:crafting/materials/rose_quartz",
        "create_connected:item_application/freezing_catalyst_from_empty",
        "create_connected:item_application/sanding_catalyst_from_empty",
        "create_connected:item_application/seething_catalyst_from_empty",
        "create_connected:crafting/kinetics/empty_fan_catalyst_from_freezing",
        "create_connected:crafting/kinetics/empty_fan_catalyst_from_sanding",
        "create_connected:crafting/kinetics/empty_fan_catalyst_from_seething",
        "quark:tweaks/crafting/utility/bent/paper",
        "create:pressing/sugar_cane",
        "create:splashing/iceandfire/crushed_raw_silver",
        "create:mixing/brass_ingot",
        "create:filling/compat/neapolitan/milk_bottle",
        "create:crafting/kinetics/empty_blaze_burner",
        "create:crafting/schematics/schematicannon",
        "create:crafting/logistics/andesite_tunnel",
        "create:crafting/logistics/andesite_funnel",
        "create:crafting/logistics/packager",
        "create:crafting/kinetics/mechanical_harvester",
        "minecraft:chain",
        "create:crafting/appliances/chain_from_zinc",
        "create:crafting/logistics/package_frogport",
        "create:crafting/materials/transmitter",
        "create:crafting/logistics/stock_link",
        "create:sequenced_assembly/precision_mechanism",
        "create_new_age:cutting/copper_wire",
        "/^create:crushing\/raw_[A-Za-z0-9]+$/",
        "/create:splashing\/crushed_raw.*/",
        "create:compacting/blaze_cake",
        "createutilities:sandpaper_polishing/polished_amethyst",
        "create_new_age:mixing/thorium",
        "create_new_age:crushing/radioactive_thorium",
        "createaddition:crafting/large_connector_electrum",
        "create_oppenheimered:filling/gingerbread_sweet_roll",
        "create:crafting/materials/electron_tube"
    ])
    remove_recipes_output(e, [
        "create:pulp",
        "create:spout",
        "create:portable_fluid_interface",
        "create:portable_storage_interface",
        "createaddition:portable_energy_interface",
        "create:mechanical_arm",
        "create:steam_engine",
        "create:steam_whistle",
        "create:weighted_ejector",
        "railways:portable_fuel_interface"
    ])
    create.milling(
        [
            'createdelight:carbon_dust'
        ],
        'createmetallurgy:graphite',
    ).id("createdelight:milling/carbon_dust")
    vintageimprovements.pressurizing(
        "createdelight:carbon_plate",
        [
            "createdelight:carbon_dust"
        ], 200
    )
        .heated()
        .id("createdelight:pressurizing/carbon_plate")
    registerCreateLogistics(e)
    registerCreateStoneAndQuartz(e)
    registerCreateKinetics(e)
    registerCreateComponents(e)
    // 墨囊配方
    let iner_3 = "ratatouille:sausage_casing"
    create.sequenced_assembly('minecraft:ink_sac', 'ratatouille:sausage_casing',
        [
            create.filling(iner_3, [iner_3, Fluid.of("create_dragons_plus:black_dye", 500)]),
            create.deploying(iner_3, [iner_3, "#forge:slimeballs"]),
        ]
    )
        .transitionalItem(iner_3)
        .loops(1)
        .id("createdelight:sequenced_assembly/milk_sac")
    // TNT
    let iner_4 = "minecraft:sand"
    create.sequenced_assembly('minecraft:tnt', "#forge:sand",
        [
            create.filling(iner_4, [iner_4, Fluid.of("supplementaries:lumisene", 100)]),
        ]
    )
        .transitionalItem(iner_4)
        .loops(4)
        .id("createdelight:sequenced_assembly/tnt")
    // tinyTNT
    let iner_5 = "ae2:certus_quartz_dust"
    create.sequenced_assembly('ae2:tiny_tnt', "ae2:certus_quartz_dust",
        [
            create.filling(iner_5, [iner_5, Fluid.of("supplementaries:lumisene", 100)]),
        ]
    )
        .transitionalItem(iner_5)
        .loops(2)
        .id("createdelight:sequenced_assembly/tiny_tnt")

    kubejs.shaped("create:empty_blaze_burner", [
        " A ",
        "ABA",
        " A "
    ], {
        A: "createaddition:iron_rod",
        B: "minecraft:netherrack"
    }).id("createdelight:empty_blaze_burner_from_iron_rods")

    minecraft.stonecutting("6x create:industrial_iron_block", "createmetallurgy:steel_ingot")
        .id("createdelight:industrial_iron_block_from_steel_ingot")
    minecraft.stonecutting("6x create:industrial_iron_block", "createmetallurgy:steel_ingot")
        .id("createdelight:weathered_iron_block_from_steel_ingot")
    // 甜甜圈
    create.filling(
        "create:sweet_roll",
        [
            "create_deepfried:donut",
            FluidIngredients("forge:milk", 250)
        ]
    ).id("createdelight:filling/sweet_roll")
    create.filling(
        "3x create:sweet_roll",
        [
            "alexscaves:gingerbread_crumbs",
            FluidIngredients("forge:milk", 250)
        ]
    ).id("createdelight:filling/gingerbread_sweet_roll")
    // 移动燃料接口
    kubejs.shapeless(
        'railways:portable_fuel_interface',
        [
            "#forge:spring/between_500_2_1000",
            "create:railway_casing",
            "create:chute"
        ]
    ).id("createdelight:crafting/portable_fuel_interface")
    // 精密构件
    create.deploying(
        "2x create:precision_mechanism",
        [
            "create:brass_sheet",
            "alexscaves:telecore"
        ]
    ).id("createdelight:deploying/precision_mechanism_from_telecore")
    kubejs.shaped("create:blaze_burner", [
        "AAA",
        "BCB",
        "BDB"
    ], {
        A: "minecraft:blaze_powder",
        B: "minecraft:blaze_rod",
        C: "create:empty_blaze_burner",
        D: "#mynethersdelight:bullet_pepper"
    }).id("createdelight:shaped/blaze_burner")
    // 铁活板门可熔融回收铁
    createmetallurgy.melting(Fluid.of("createmetallurgy:molten_iron", 360), "minecraft:iron_trapdoor")
        .heatRequirement("heated").processingTime(180)
    // 下界合金活板门可熔融回收下界合金
    createmetallurgy.melting(Fluid.of("createmetallurgy:molten_netherite", 360), "supplementaries:netherite_trapdoor")
        .heatRequirement("superheated").processingTime(240)
    registerCreateMachineDuplication(e)
    registerCreatePulpStoneAndSponge(e)
})
