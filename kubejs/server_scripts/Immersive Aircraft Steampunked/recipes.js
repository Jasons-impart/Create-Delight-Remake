ServerEvents.recipes(e => {
    const {create} = e.recipes

    remove_recipes_id(e, [
        "ia_steampunked:buzzard",
        "ia_steampunked:buzzard_create",
        "ia_steampunked:cartridge",
        "ia_steampunked:bomb"
    ])

    // 动力合成器添加：秃鹫双翼机
    create.mechanical_crafting(
        "ia_steampunked:buzzard",
        [
            " ABA A",
            "CDEFGG",
            "HHBIJK",
            "LALA  "
        ], {
            A: "create:white_sail",
            B: "immersive_aircraft:hull_reinforcement",
            C: "create:propeller",
            D: "#create:seats",
            E: "immersive_aircraft:biplane",
            F: "create:brass_door",
            G: "create:fluid_tank",
            H: "create:steam_engine",
            I: "create:fluid_pipe",
            J: "create:blaze_burner",
            K: "create:brass_casing",
            L: "immersive_aircraft:improved_landing_gear"
        }
    ).id("createdelight:mechanical_crafting/buzzard")

    // 动力锯切割：枪弹
    create.cutting("2x ia_steampunked:cartridge", "createdelight:incomplete_bullet")
        .id("createdelight:cutting/steampunked_cartridge")

    // 序列装配：秃鹫双翼机炸弹
    const unfinishedBomb = "ia_steampunked:unfinished_bomb"
    create.sequenced_assembly("ia_steampunked:bomb", "supplementaries:bomb", [
        create.deploying(unfinishedBomb, [unfinishedBomb, "create:brass_sheet"]),
        create.filling(unfinishedBomb, [unfinishedBomb, Fluid.of("supplementaries:lumisene", 250)]),
        create.deploying(unfinishedBomb, [unfinishedBomb, "create:brass_sheet"]),
        create.cutting(unfinishedBomb, unfinishedBomb)
    ])
        .transitionalItem(unfinishedBomb)
        .loops(1)
        .id("createdelight:sequenced_assembly/steampunked_bomb")

    e.replaceInput(
        { id: "ia_steampunked:extra_lava_tank_create" },
        "create:fluid_tank",
        "immersive_aircraft:boiler"
    )
    e.replaceInput(
        { id: "ia_steampunked:spout_turbo_create" },
        "create:blaze_cake",
        "immersive_aircraft:boiler"
    )
})
