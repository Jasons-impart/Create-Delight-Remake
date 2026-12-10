ServerEvents.recipes(e => {
    const { create, kubejs, farmersdelight, vintageimprovements } = e.recipes
    e.remove({ id: "the_bumblezone:bee_bread/from_bucket" })
    e.remove({ id: "the_bumblezone:bee_soup" })
    e.remove({ id: "the_bumblezone:sugar_water_bucket" })
    // 蜂王浆
    create
        .compacting("the_bumblezone:royal_jelly_block", Fluid.of("the_bumblezone:royal_jelly_fluid_still", 1000))
        .id("createdelight:compacting/royal_jelly")
    create.compacting("minecraft:honey_block", Fluid.of("create:honey", 1000)).id("createdelight:compacting/honey")
    create
        .mixing(Fluid.of("the_bumblezone:royal_jelly_fluid_still", 1000), "the_bumblezone:royal_jelly_block")
        .heated()
        .id("createdelight:mixing/royal_jelly")
    kubejs
        .shapeless("the_bumblezone:royal_jelly_block", "the_bumblezone:royal_jelly_bucket")
        .replaceIngredient("the_bumblezone:royal_jelly_bucket", "minecraft:bucket")
        .id("createdelight:royal_jelly_bucket/to_royal_jelly_block")
    kubejs
        .shapeless("the_bumblezone:royal_jelly_bucket", ["minecraft:bucket", "the_bumblezone:royal_jelly_block"])
        .id("createdelight:royal_jelly_bucket/from_royal_jelly_block")
    create
        .filling("the_bumblezone:royal_jelly_bottle", [
            "minecraft:glass_bottle",
            Fluid.of("the_bumblezone:royal_jelly_fluid_still", 250)
        ])
        .id("createdelight:filling/royal_jelly_bottle")
    // 蜂蜜
    create
        .emptying([Fluid.of("create:honey", 1000), "minecraft:bucket"], "create:honey_bucket")
        .id("createdelight:emptying/honey_bucket")
    create
        .filling("minecraft:honey_bottle", ["minecraft:glass_bottle", Fluid.of("create:honey", 250)])
        .id("createdelight:filling/honey_bottle")
    kubejs
        .shapeless("create:honey_bucket", ["minecraft:bucket", "4x minecraft:honey_bottle"])
        .replaceIngredient("minecraft:honey_bottle", "minecraft:glass_bottle")
        .id("createdelight:honey_bucket/from_honey_bottle")
    //蜂蜜饲料
    create
        .filling("the_bumblezone:bee_bread", ["the_bumblezone:pollen_puff", Fluid.of("create:honey", 250)])
        .id("filling/bee_bread")
    //蜜蜂汤
    farmersdelight
        .cooking(
            [
                "the_bumblezone:bee_bread",
                "minecraft:beetroot",
                "minecraft:potatoes",
                "minecraft:honeycomb",
                "minecraft:honeycomb",
                "the_bumblezone:bee_stinger"
            ],
            "the_bumblezone:bee_soup",
            1.0,
            200,
            "minecraft:bowl"
        )
        .id("createdelight:cook/bee_soup")
    // 机械动力兼容
    create
        .mixing(
            Fluid.of("create:honey", 50),
            [Fluid.of("minecraft:water", 50), "the_bumblezone:honey_crystal_shards"],
            200
        )
        .heated()
        .id("createdelight:mixing/honey_crystal_shards")
    create
        .compacting(
            ["minecraft:honeycomb", Fluid.of("create:honey", 250)],
            "the_bumblezone:filled_porous_honeycomb_block"
        )
        .id("createdelight:compacting/filled_porous_honeycomb_block")
    create
        .compacting("minecraft:honeycomb", "the_bumblezone:porous_honeycomb_block")
        .id("createdelight:compacting/porous_honeycomb_block")
    create.cutting("9x minecraft:honeycomb", "#the_bumblezone:carvable_wax").id("createdelight:cutting/carvable_wax")
    create
        .compacting("minecraft:honeycomb", "the_bumblezone:empty_honeycomb_brood_block")
        .id("createdelight:compacting/empty_honeycomb_brood_block")
    // 蜂蜜增产
    create.mixing(Fluid.of("create:honey", 100), [
        Fluid.of("the_bumblezone:sugar_water_still", 100),
        Fluid.of("the_bumblezone:royal_jelly_fluid_still", 5)
    ])

    // 产蜂蜜结晶
    vintageimprovements
        .vacuumizing("5x the_bumblezone:glistering_honey_crystal", [
            Fluid.of("create_enchantment_industry:experience", 30),
            "the_bumblezone:glistering_honey_crystal"
        ])
        .id("createdelight:vacuumizing/glistering_honey_crystal")

    vintageimprovements
        .pressurizing(
            [Fluid.of("createdelightcore:base_syrup", 50), Fluid.water(500)],
            Fluid.of("the_bumblezone:sugar_water_still", 500)
        )
        .secondaryFluidOutput(1)
        .processingTime(100)
        .heated()
        .id("createdelight:pressurizing/sugar_water_still")
    {
        let iner = "createdelight:unactivated_crystalline_flower"
        create
            .sequenced_assembly("the_bumblezone:crystalline_flower", iner, [
                create.filling(iner, [iner, Fluid.of("create_enchantment_industry:experience", 1000)])
            ])
            .transitionalItem(iner)
            .loops(8)
            .id("createdelight:sequenced_assembly/crystalline_flower_activate")
    }
    create
        .filling("the_bumblezone:sugar_water_bottle", [
            "minecraft:glass_bottle",
            Fluid.of("the_bumblezone:sugar_water_still", 250)
        ])
        .id("createdelight:filling/sugar_water_bottle")

    create
        .emptying(
            ["minecraft:glass_bottle", Fluid.of("the_bumblezone:sugar_water_still", 250)],
            "the_bumblezone:sugar_water_bottle"
        )
        .id("createdelight:emptying/sugar_water_bottle")
})
