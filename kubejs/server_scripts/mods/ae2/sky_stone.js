function registerAE2SkyStoneRecipes(event) {
    const { vintageimprovements, create } = event.recipes
    // 陨钢锭
    create
        .mixing("16x megacells:sky_steel_ingot", [
            "8x #forge:ingots/iron",
            "8x ae2:charged_certus_quartz_crystal",
            "8x ae2:sky_stone_block",
            Fluid.of("minecraft:lava", 500)
        ])
        .id("createdelight:sky_steel_ingot")

    // 奇点
    create.crushing("ae2:singularity", "create:crushing_wheel").id("createdelight:singularity_2")
    create
        .mechanical_crafting(
            "ae2:singularity",
            [
                "AAAAAAAAA",
                "AAAAAAAAA",
                "AAAAAAAAA",
                "AAAAAAAAA",
                "AAAAAAAAA",
                "AAAAAAAAA",
                "AAAAAAAAA",
                "AAAAAAAAA",
                "AAAAAAAAA"
            ],
            {
                A: "ae2:matter_ball"
            }
        )
        .id("createdelight:mechanical_crafting/singularity")

    // 陨石再生
    create.milling("4x ae2:sky_dust", "ae2:sky_stone_block").id("createdelight:sky_dust_1")
    create
        .crushing(["4x ae2:sky_dust", Item.of("ae2:sky_dust", 2).withChance(0.1)], "ae2:sky_stone_block")
        .id("createdelight:sky_dust_2")
    create
        .mixing("createdelight:enriched_sky_stone_block", ["ae2:sky_stone_block", "#forge:dusts/redstone"])
        .id("createdelight:enriched_sky_stone_block")
    create
        .crushing(
            ["4x ae2:sky_dust", Item.of("ae2:sky_dust", 2).withChance(0.3), Item.of("ae2:sky_dust", 2).withChance(0.3)],
            "createdelight:enriched_sky_stone_block"
        )
        .id("createdelight:sky_dust_3")

    // 移除陨石粉配方
    remove_recipes_id(event, ["create:milling/compat/ae2/sky_stone_block"])

    // 红石再生
    create
        .mixing(Fluid.of("createdelight:sky_solution", 250), [Fluid.of("minecraft:water", 250), "ae2:sky_dust"])
        .id("createdelight:regeneration_of_redstone_1")
    centrifugation(
        event,
        "createdelight:regeneration_of_redstone_2",
        ["4x #forge:dusts/redstone", Fluid.of("createdelight:spent_liquor", 250)],
        Fluid.of("createdelight:sky_solution", 250)
    )
    create
        .mixing(
            ["2x #forge:dusts/redstone", Fluid.of("createdelight:spent_liquor", 250)],
            Fluid.of("createdelight:sky_solution", 250)
        )
        .id("createdelight:regeneration_of_redstone_3")

    // 线缆锚
    vintageimprovements.turning(Item.of("ae2:cable_anchor", 64), "#forge:ingots/iron")

    // 添加福鲁伊克斯升级配方
    create.deploying("2x ae2:fluix_upgrade_smithing_template", ["minecraft:paper", "ae2:fluix_crystal"])

    // 陨铜锭
    create
        .mixing("2x createdelight:sky_copper_ingot", [
            "#forge:ingots/copper",
            "ae2:charged_certus_quartz_crystal",
            "ae2:sky_stone_block",
            Fluid.of("minecraft:lava", 250)
        ])
        .id("createdelight:sky_copper_ingot")
    event
        .custom({
            type: "ae2:transform",
            circumstance: {
                type: "fluid",
                tag: "minecraft:lava"
            },
            ingredients: [
                {
                    item: "ae2:charged_certus_quartz_crystal"
                },
                {
                    tag: "forge:ingots/copper"
                },
                {
                    item: "ae2:sky_stone_block"
                }
            ],
            result: {
                count: 2,
                item: "createdelight:sky_copper_ingot"
            }
        })
        .id("createdelight:sky_copper_ingot_transform")
}
