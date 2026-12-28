ServerEvents.recipes(e => {
    // 无暇宝石制作
    let vintageimprovements = e.recipes.vintageimprovements
    let kubejs = e.recipes.kubejs
    let create = e.recipes.create
    let createaddition = e.recipes.createaddition
    let createmetallurgy = e.recipes.createmetallurgy

    let LASER_ENERGY = 10000
    let LASER_MAX_CHARGE_RATE = 1000
    let pristineGemAssemblyRecipes = [
        {
            input: "minecraft:lapis_lazuli",
            output: "tetra:pristine_lapis",
            chance: 0.11,
            id: "createdelight:sequenced_assembly/pristine_lapis"
        },
        {
            input: "minecraft:emerald",
            output: "tetra:pristine_emerald",
            chance: 0.11,
            id: "createdelight:sequenced_assembly/pristine_emerald"
        },
        {
            input: "createoreexcavation:raw_emerald",
            output: "tetra:pristine_emerald",
            chance: null,
            id: "createdelight:sequenced_assembly/pristine_emerald_2"
        },
        {
            input: "minecraft:diamond",
            output: "tetra:pristine_diamond",
            chance: 0.11,
            id: "createdelight:sequenced_assembly/pristine_diamond"
        },
        {
            input: "createoreexcavation:raw_diamond",
            output: "tetra:pristine_diamond",
            chance: null,
            id: "createdelight:sequenced_assembly/pristine_diamond_2"
        },
        {
            input: "minecraft:amethyst_shard",
            output: "tetra:pristine_amethyst",
            chance: 0.11,
            id: "createdelight:sequenced_assembly/pristine_amethyst"
        },
        // 晶洞制作
        {
            input: "minecraft:deepslate",
            output: "tetra:geode",
            chance: 0.011,
            id: "createdelight:sequenced_assembly/geode"
        }
    ]

    pristineGemAssemblyRecipes.forEach(entry => {
        let primaryOutput = entry.chance != null ? Item.of(entry.output).withChance(entry.chance) : entry.output
        create
            .sequenced_assembly([primaryOutput, "minecraft:air"], entry.input, [
                vintageimprovements.laser_cutting(
                    entry.input,
                    entry.input,
                    entry.energy != null ? entry.energy : LASER_ENERGY,
                    entry.maxChargeRate != null ? entry.maxChargeRate : LASER_MAX_CHARGE_RATE
                ),
                createmetallurgy.grinding(entry.input, entry.input)
            ])
            .loops(entry.loops != null ? entry.loops : 1)
            .transitionalItem(entry.input)
            .id(entry.id)
    })

    // 无暇宝石产普通宝石
    let pristineGemCuttingRecipes = [
        {
            input: "tetra:pristine_diamond",
            gem: "minecraft:diamond",
            guaranteed: 3,
            quarterChance: 2,
            halfChance: 1,
            id: "createdelight:cutting/pristine_diamond"
        },
        {
            input: "tetra:pristine_emerald",
            gem: "minecraft:emerald",
            guaranteed: 3,
            quarterChance: 2,
            halfChance: 1,
            id: "createdelight:cutting/pristine_emerald"
        },
        {
            input: "tetra:pristine_amethyst",
            gem: "minecraft:amethyst_shard",
            guaranteed: 4,
            quarterChance: 3,
            halfChance: 2,
            id: "createdelight:cutting/pristine_amethyst"
        },
        {
            input: "tetra:pristine_lapis",
            gem: "minecraft:lapis_lazuli",
            guaranteed: 4,
            quarterChance: 3,
            halfChance: 2,
            id: "createdelight:cutting/pristine_lapis"
        }
    ]

    function gemStack(gem, count) {
        return count === 1 ? gem : count + "x " + gem
    }

    pristineGemCuttingRecipes.forEach(entry => {
        create
            .cutting(
                [
                    gemStack(entry.gem, entry.guaranteed),
                    Item.of(gemStack(entry.gem, entry.quarterChance)).withChance(0.25),
                    Item.of(gemStack(entry.gem, entry.halfChance)).withChance(0.5)
                ],
                entry.input
            )
            .id(entry.id)
    })

    // 锻造网属于纯金属加工，不再绑定深渊探索物品
    vintageimprovements
        .hammering("tetra:forged_mesh", "createdelight:forged_steel_sheet")
        .id("createdelight:hammering/forged_mesh")
    createaddition
        .rolling("createdelight:forged_steel_ingot", "2x tetra:forged_beam")
        .id("createdelight:rolling/forged_beam")
    create
        .deploying("2x tetra:forged_bolt", ["tetra:forged_beam", "createdelight:forged_steel_sheet"])
        .id("createdelight:deploying/forged_bolt")
    // 降低原配方过高的回收率，同时保留锻造钢作为金属碎片再生来源
    create
        .crushing("2x tetra:metal_scrap", "createdelight:forged_steel_ingot")
        .id("createdelight:crushing/metal_scrap_from_forged_steel")

    // 参考 Art of Forging 原数据包，恢复 Tetra 锻造遗迹构成方块的制作途径
    kubejs
        .shaped("tetra:forged_container", ["AAA", "A A", "AAA"], {
            A: "createdelight:forged_steel_ingot"
        })
        .id("createdelight:crafting/forged_container")

    kubejs
        .shaped("3x tetra:forged_pillar", ["A", "A", "A"], {
            A: "createdelight:forged_steel_ingot"
        })
        .id("createdelight:crafting/forged_pillar")

    kubejs
        .shaped("2x tetra:forged_platform", ["AAA", "AAA"], {
            A: "createdelight:forged_steel_ingot"
        })
        .id("createdelight:crafting/forged_platform")

    kubejs
        .shaped("3x tetra:forged_platform_slab", ["AAA"], {
            A: "tetra:forged_platform"
        })
        .id("createdelight:crafting/forged_platform_slab")

    kubejs
        .shaped("4x tetra:forged_wall", ["AA", "AA"], {
            A: "createdelight:forged_steel_ingot"
        })
        .id("createdelight:crafting/forged_wall")
})

// 禁用 more_mod_tetra 原版配方
// 原实现为 kubejs/data/more_mod_tetra/recipes/ 下 42 个 forge:false 桩文件（覆盖 mod 同名配方使其永不加载）
ServerEvents.recipes(e => {
    remove_recipes_id(e, [
        // tetra/more_mod_tetra 禁用配方
        "tetra:more_mod_tetra/mmt_critical_strike_improvements",
        "tetra:more_mod_tetra/mmt_over_improvements",
        "tetra:more_mod_tetra/mmt_skill_improvements",
        "tetra:more_mod_tetra/mmt_upgraded_netherite",
        "tetra:more_mod_tetra/biomancy/mmt_malum_scythe_scroll",
        "tetra:more_mod_tetra/botania/mmt_botania_scroll",
        "tetra:more_mod_tetra/eidolon_repraised/mmt_eidolon_reaper_scythe_scroll",
        "tetra:more_mod_tetra/forge_hammer/mmt_high_settled_scroll",
        "tetra:more_mod_tetra/forge_hammer/mmt_settled_scroll",
        "tetra:more_mod_tetra/malum/mmt_malum_scythe_scroll",
        // 基础金属锭
        "more_mod_tetra:blaze_ingot",
        "more_mod_tetra:blue_ice_ingot",
        "more_mod_tetra:bokuka_ingot",
        "more_mod_tetra:bone_ingot",
        "more_mod_tetra:dragon_breath_ingot",
        "more_mod_tetra:electro_charged_ingot",
        "more_mod_tetra:rennshi_ingot",
        "more_mod_tetra:rotten_flesh_ingot",
        "more_mod_tetra:tidal_ingot",
        "more_mod_tetra:wither_bone_ingot",
        "more_mod_tetra:wither_ingot",
        // Alex's Caves 兼容
        "more_mod_tetra:alexscaves/abyssal_ocean_ingot",
        // 明日方舟：attainment point
        "more_mod_tetra:arknights/attainment_point/attainment_point_1",
        "more_mod_tetra:arknights/attainment_point/attainment_point_2",
        "more_mod_tetra:arknights/attainment_point/attainment_point_3",
        "more_mod_tetra:arknights/attainment_point/attainment_point_4",
        "more_mod_tetra:arknights/attainment_point/attainment_point_5",
        "more_mod_tetra:arknights/attainment_point/attainment_point_6",
        "more_mod_tetra:arknights/attainment_point/attainment_point_7",
        "more_mod_tetra:arknights/attainment_point/attainment_point_8",
        // 明日方舟：proof of victory
        "more_mod_tetra:arknights/win/proof_of_victory_frost_nova_1",
        "more_mod_tetra:arknights/win/proof_of_victory_frost_nova_2",
        "more_mod_tetra:arknights/win/proof_of_victory_gun_knight_patriot_1",
        "more_mod_tetra:arknights/win/proof_of_victory_gun_knight_patriot_2",
        "more_mod_tetra:arknights/win/proof_of_victory_patriot_1",
        "more_mod_tetra:arknights/win/proof_of_victory_patriot_2",
        "more_mod_tetra:arknights/win/proof_of_victory_pursuer",
        "more_mod_tetra:arknights/win/proof_of_victory_rosmontis_1",
        "more_mod_tetra:arknights/win/proof_of_victory_rosmontis_2",
        // 灾变兼容禁用项；abyssal_core / storm_core 为真实配方，见本文件下方
        "more_mod_tetra:cataclysm/abyssal_ingot",
        "more_mod_tetra:cataclysm/monstrous_core",
        "more_mod_tetra:cataclysm/storm_ingot",
        // 伪匠魂材料
        "more_mod_tetra:fake_tconstruct/fake_alumite_ingot",
        "more_mod_tetra:fake_tconstruct/fake_hepatizon_ingot",
        "more_mod_tetra:fake_tconstruct/fake_manyullyn_ingot",
        "more_mod_tetra:fake_tconstruct/fake_pig_iron_ingot",
        "more_mod_tetra:fake_tconstruct/fake_rose_gold_ingot",
        "more_mod_tetra:fake_tconstruct/fake_rose_golden_silk",
        "more_mod_tetra:fake_tconstruct/fake_silky_cloth",
        // 其他兼容
        "more_mod_tetra:goety/tetra_dark_wand",
        "more_mod_tetra:iron/cloth/sound_magic_cloth",
        "more_mod_tetra:iron/ingot/sound_arcane_ingot"
    ])

    // 灾变核心（原为 kubejs/data/more_mod_tetra/recipes/cataclysm/ 下的数据包配方）
    e.shaped("more_mod_tetra:abyssal_core", ["#", "A", "#"], {
        "#": "cataclysm:abyssal_egg",
        "A": "minecraft:diamond"
    }).id("more_mod_tetra:cataclysm/abyssal_core")
    e.shaped("more_mod_tetra:storm_core", ["###", "#A#", "###"], {
        "#": "cataclysm:essence_of_the_storm",
        "A": "minecraft:diamond"
    }).id("more_mod_tetra:cataclysm/storm_core")
})
