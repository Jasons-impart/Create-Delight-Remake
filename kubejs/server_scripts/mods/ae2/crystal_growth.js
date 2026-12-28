function registerAE2CrystalGrowth(event) {
    const { vintageimprovements, create } = event.recipes
    make_growing_cluster(
        event,
        [
            "ae2:certus_quartz_dust",
            "ae2:small_quartz_bud",
            "ae2:medium_quartz_bud",
            "ae2:large_quartz_bud",
            "ae2:quartz_cluster"
        ],
        "createdelight:spent_liquor",
        50
    )
    create
        .crushing(
            ["4x ae2:certus_quartz_dust", Item.of("ae2:certus_quartz_dust", 4).withChance(0.25)],
            "ae2:quartz_cluster"
        )
        .id("createdelight:compat/crushing/certus_quartz_dust")

    create
        .mixing("16x ae2:certus_quartz_crystal", [
            Fluid.water(500),
            "8x ae2:certus_quartz_dust",
            "8x ae2:charged_certus_quartz_crystal"
        ])
        .id("createdelight:compat/mixing/certus_quartz_crystal")
    create
        .mixing("16x ae2:fluix_crystal", [
            Fluid.water(500),
            "8x minecraft:redstone",
            "8x ae2:charged_certus_quartz_crystal",
            "8x minecraft:quartz"
        ])
        .id("createdelight:mixing/compat/ae2/fluix_crystal")
    // 使用赛特斯石英直接产磨制玫瑰石英
    vintageimprovements
        .pressurizing("create:polished_rose_quartz", [
            Fluid.of("createmetallurgy:molten_iron", 90),
            "ae2:certus_quartz_crystal"
        ])
        .secondaryFluidInput(0)
        .id("createdelight:pressurizing/polished_rose_quartz")
    // 荧石再生
    vintageimprovements
        .pressurizing(
            ["4x minecraft:glowstone_dust", Fluid.of("minecraft:water", 250)],
            Fluid.of("createdelight:sky_solution", 250)
        )
        .heated()
        .id("createdelight:regeneration_of_glowstone_1")
    create
        .mixing(
            ["2x minecraft:glowstone_dust", Fluid.of("minecraft:water", 250)],
            Fluid.of("createdelight:sky_solution", 250)
        )
        .heated()
        .id("createdelight:regeneration_of_glowstone_2")
}
