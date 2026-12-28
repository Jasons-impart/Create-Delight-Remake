ServerEvents.recipes(e => {
    const { create, kubejs, vintageimprovements, createdieselgenerators, createaddition } = e.recipes
    remove_recipes_id(e, [
        "create:crushing/raw_uranium",
        "create_new_age:thorium/thorium_crushing",
        "create_new_age:thorium_multiplication",
        "alexscaves:nuclear_furnace_component",
        "vintageimprovements:craft/sulfur_item_to_nuggets",
        "vintageimprovements:craft/sulfur_block_to_items",
        "vintageimprovements:craft/sulfur_items_to_block",
        "vintageimprovements:craft/sulfur_nuggets_to_item",
        "vintageimprovements:pressurizing/compat/sulfur_dioxide_from_dust",
        "vintageimprovements:pressurizing/sulfuric_acid",
        "alexscaves:gunpowder_from_sulfur",
        "alexscaves:spelunkie",
        "alexscaves:polymer_plate",
        "cavedelight:cutting/slam"
    ])
    // 辐鳃鱼（和桶）量产
    vintageimprovements
        .pressurizing(
            [Item.of("alexscaves:radgill").withChance(0.01), Fluid.of("minecraft:lava", 250)],
            ["#minecraft:fishes", Fluid.of("alexscaves:acid", 1000)]
        )
        .heated()
        .id("createdelight:radgill")
    vintageimprovements
        .pressurizing(
            [Item.of("alexscaves:radgill_bucket").withChance(0.05), Fluid.of("minecraft:lava", 250)],
            ["#createdelight:fish_buckets", Fluid.of("alexscaves:acid", 1000)]
        )
        .heated()
        .id("createdelight:radgill_bucket")

    //铀矿打粉
    create
        .crushing(
            ["createdelight:uranium_dust", Item.of("createdelight:uranium_dust").withChance(0.25)],
            "alexscaves:uranium"
        )
        .id("createdelight:crushing/uranium_dust")
    //石油蒸馏
    createdieselgenerators
        .distillation(
            [Fluid.of("createdieselgenerators:diesel", 20), Fluid.of("createdieselgenerators:gasoline", 20)],
            Fluid.of("createdieselgenerators:crude_oil", 100),
            100
        )
        .heatRequirement("heated")
        .id("createdelight:distillation/crude_oil")
    //石油裂解
    vintageimprovements
        .pressurizing(
            [Fluid.of("createdelight:light_crude_oil", 50), "createmetallurgy:coke"],
            Fluid.of("createdieselgenerators:crude_oil", 100),
            60
        )
        .superheated()
        .id("createdelight:pyrolysis/crude_oil")
    //石油催化裂解
    vintageimprovements
        .pressurizing(
            [Fluid.of("createdelight:light_crude_oil", 100), Fluid.of("northstar:carbon", 250)],
            [Fluid.of("createdieselgenerators:crude_oil", 100), "vintageimprovements:vanadium_nugget"],
            30,
            1
        )
        .superheated()
        .id("createdelight:catalytic_cracking/crude_oil")
    //轻质油蒸馏
    createdieselgenerators
        .distillation(
            [
                Fluid.of("createdelight:lubricating_oil", 20),
                Fluid.of("createdieselgenerators:diesel", 50),
                Fluid.of("createdieselgenerators:gasoline", 50),
                Fluid.of("createdelight:ethylene_fluid", 20),
                Fluid.of("northstar:methane", 20)
            ],
            Fluid.of("createdelight:light_crude_oil", 100),
            20
        )
        .heatRequirement("heated")
        .id("createdelight:distillation/light_crude_oil")
    //乙烯乙醇互相制作
    vintageimprovements
        .pressurizing(Fluid.of("createdieselgenerators:ethanol", 250), [
            Fluid.of("alexscaves:acid", 50),
            Fluid.water(250),
            Fluid.of("createdelight:ethylene_fluid", 250)
        ])
        .secondaryFluidInput(0)
        .heated()
        .id("createdelight:pressurizing/ethanol_from_ethylene")
    vintageimprovements
        .pressurizing(
            [Fluid.of("createdelight:ethylene_fluid", 250), Fluid.water(250)],
            [FluidIngredients("forge:sulfuric_acid", 50), Fluid.of("createdieselgenerators:ethanol", 250)]
        )
        .secondaryFluidOutput(0)
        .heated()
        .id("createdelight:pressurizing/ethylene_fluid_from_ethanol")
    //润滑油合成
    vintageimprovements
        .pressurizing(
            Fluid.of("createdelight:lubricating_oil", 250),
            [
                FluidIngredients("forge:sulfuric_acid", 100),
                Fluid.of("createdelight:ethylene_fluid", 250),
                "vintageimprovements:vanadium_nugget"
            ],
            500
        )
        .superheated()
        .id("createdelight:pressurizing/lubricating_oil")
    // 聚合物板
    vintageimprovements
        .pressurizing("alexscaves:polymer_plate", [
            Fluid.of("createdelight:ethylene_fluid", 100),
            Fluid.of("northstar:oxygen", 100)
        ])
        .heated()
        .id("createdelight:polymer_plate")
    //核燃料棒合成
    {
        let iner = "create_new_age:incomplete_fuel"
        create
            .sequenced_assembly("create_new_age:nuclear_fuel", "createdelight:steel_sheet", [
                vintageimprovements.curving(iner, iner, 1),
                create.deploying(iner, [iner, "createdelight:carbon_plate"]),
                create.deploying(iner, [iner, "#createdelight:fisson_fuel"]),
                create.pressing(iner, iner)
            ])
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:thorium/nuclear_fuel")
    }
    //硫磺，硫磺晶簇->硫粉
    //硫磺晶体生长
    make_growing_cluster(
        e,
        [
            "alexscaves:sulfur_dust",
            "alexscaves:sulfur_bud_small",
            "alexscaves:sulfur_bud_medium",
            "alexscaves:sulfur_bud_large",
            "alexscaves:sulfur_cluster"
        ],
        "#forge:sulfuric_acid",
        50
    )

    kubejs
        .shapeless("minecraft:gunpowder", ["#cdr:dusts/sulfur", "#cdr:dusts/sulfur", "minecraft:gravel"])
        .id("createdelight:crafting/gunpowder_from_sulfur_or_pepper_powder")

    vintageimprovements
        .pressurizing(Fluid.of("vintageimprovements:sulfur_dioxide", 1000), [
            "#forge:dusts/sulfur",
            Fluid.of("northstar:oxygen", 500)
        ])
        .processingTime(100)
        .heated()
        .id("createdelight:pressurizing/sulfur_oxide_from_oxygen")

    vintageimprovements
        .pressurizing(Fluid.of("vintageimprovements:sulfuric_acid", 500), [
            Fluid.water(500),
            Fluid.of("vintageimprovements:sulfur_dioxide", 500)
        ])
        .processingTime(100)
        .secondaryFluidInput(0)
        .id("createdelight:pressurizing/sulfuric_acid")
    //烂泥再生
    vintageimprovements
        .pressurizing("27x alexscaves:toxic_paste", [
            "createdelight:depleted_uranium_dust",
            Fluid.of("createdelightcore:slime", 270),
            "minecraft:mud"
        ])
        .heated()
        .id("createdelight:pressurizing/toxic_paste")
    //硫芯蛋糕卷
    {
        let iner = "bakeries:cut_cake_base"
        create
            .sequenced_assembly("alexscaves:spelunkie", iner, [
                create.deploying(iner, [iner, "#cdr:dusts/sulfur"]),
                create.filling(iner, [iner, Fluid.of("cosmopolitan:cream", 250)]),
                create.pressing(iner, iner)
            ])
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:sequenced_assembly/spelunkie")
    }
    kubejs
        .shapeless("alexscaves:spelunkie", ["bakeries:cut_cake_base", "#forge:cream", "#cdr:dusts/sulfur"])
        .id("createdelight:spelunkie_manual_only")
    //铀块
    kubejs
        .shapeless("alexscaves:block_of_uranium", "9x createdelight:enriched_uraniumdust")
        .id("createdelight:block_of_uranium")
    kubejs
        .shapeless("9x createdelight:enriched_uraniumdust", "alexscaves:block_of_uranium")
        .id("createdelight:uranium_from_block")
    //铀棒
    let iner_1 = "alexscaves:block_of_uranium"
    create
        .sequenced_assembly("3x alexscaves:uranium_rod", iner_1, [
            createaddition.rolling(iner_1, iner_1),
            create.deploying(iner_1, [iner_1, "create:iron_sheet"]),
            create.deploying(iner_1, [iner_1, "create:iron_sheet"]),
            create.cutting(iner_1, iner_1)
        ])
        .transitionalItem(iner_1)
        .loops(1)
        .id("createdelight:uranium_rod")
    //裂变核心
    create
        .mechanical_crafting("alexscaves:fissile_core", ["ABA", "ACA", "AAA"], {
            A: "create:iron_sheet",
            B: "createdelight:bleak_electron_tube",
            C: "createdelight:enriched_uraniumdust"
        })
        .id("createdelight:compacting/nuclear_fissile_core")
    //核弹
    create
        .mechanical_crafting(
            "alexscaves:nuclear_bomb",
            ["AAAAAAA", "ABBBBBA", "ABCCCBA", "ABCDCBA", "ABCCCBA", "ABBBBBA", "AAAAAAA"],
            {
                A: "createdelight:steel_sheet",
                B: "minecraft:tnt",
                C: "alexscaves:block_of_uranium",
                D: "alexscaves:fissile_core"
            }
        )
        .id("createdelight:nuclear_bomb")

    //氡气相关
    vintageimprovements
        .pressurizing(
            [Fluid.of("createdelight:radon", 25), Fluid.of("vintageimprovements:sulfuric_acid", 25)],
            Fluid.of("alexscaves:acid", 50)
        )
        .secondaryFluidOutput(0)
        .heated()
        .id("createdelight:pressurizing/sulfuric_acid_from_alexscaves")
    vintageimprovements
        .pressurizing(
            [
                Fluid.of("createdelight:radon", 250),
                Fluid.of("vintageimprovements:sulfuric_acid", 250),
                "northstar:raw_glowstone_ore"
            ],
            [Fluid.of("alexscaves:acid", 500), "northstar:enriched_glowstone_ore"]
        )
        .secondaryFluidOutput(0)
        .heated()
        .id("createdelight:pressurizing/sulfuric_acid_using_glowstone")
    create
        .filling("alexscaves:radon_bottle", ["minecraft:glass_bottle", Fluid.of("createdelight:radon").withAmount(250)])
        .id("createdelight:filling/radon_bottle")
    create
        .emptying(
            ["minecraft:glass_bottle", Fluid.of("createdelight:radon").withAmount(250)],
            "alexscaves:radon_bottle"
        )
        .id("createdelight:emptying/radon")

    vintageimprovements
        .pressurizing(Item.of("alexscaves:uranium_shard", 1).withChance(0.1), Fluid.of("alexscaves:acid", 500), 160)
        .superheated()
        .id("createdelight:pressurizing/uranium_shard")
    cutting(e, "alexscaves:slam", ["4x cavedelight:slam_slice", "luncheonmeatsdelight:can_shell_abandon"])
})
