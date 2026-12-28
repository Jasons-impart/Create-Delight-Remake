ServerEvents.recipes(e => {
    remove_recipes_id(e, [
        "netherexp:wither_bone_block",
        "netherexp:glowcheese",
        "netherexp:nether_pizza",
        "netherexp:roasted_bone",
        "netherexp:stonecutting/from_pale_soul_slate/indented"
    ])
    const { create, kubejs, farmersdelight } = e.recipes
    e.replaceInput(
        {
            not: [
                { id: "tetracelium:cutting/ham" },
                { id: "farmersdelight:cutting/ham" },
                { id: "farmersdelight:smoked_ham" }
            ]
        },
        "farmersdelight:ham",
        "#forge:ham"
    )
    e.replaceInput(
        { not: [{ id: "tetracelium:cutting/smoked_ham" }, { id: "farmersdelight:cutting/smoked_ham" }] },
        "farmersdelight:smoked_ham",
        "#forge:cooked_ham"
    )

    cutting(e, "netherexp:hogham", ["2x mynethersdelight:hoglin_loin", "minecraft:bone"])
    cutting(e, "netherexp:cooked_hogham", ["2x mynethersdelight:cooked_loin", "minecraft:bone"])
    create
        .crushing(
            ["3x netherexp:banshee_powder", Item.of("netherexp:banshee_powder", 3).withChance(0.5)],
            "netherexp:banshee_rod"
        )
        .id("createdelight:crushing/banshee_rod")
    kubejs.shapeless("netherexp:wither_bone_block", "9x iceandfire:wither_shard").id("createdelight:wither_bone_block")
    kubejs
        .shapeless("9x iceandfire:wither_shard", "netherexp:wither_bone_block")
        .id("createdelight:compat/wither_shard")
    create
        .mixing(Fluid.of("brewinandchewin:flaxen_cheese", 1000), [
            "2x #netherexp:glowspores",
            Fluid.of("minecraft:milk", 1000)
        ])
        .id("createdelight:compat/curdled_milk")

    farmersdelight
        .cooking(
            ["netherexp:cerebrage", "warped_fungus", "#netherexp:cooked_hogham"],
            "netherexp:roasted_bone",
            5.0,
            200,
            "minecraft:bone"
        )
        .id("createdelight:cooking/roasted_bone")

    create
        .compacting(Fluid.of("netherexp:ectoplasm", 200), "netherexp:wraithing_flesh")
        .id("createdelight:compating/wraithing_flesh")
    centrifugation(
        e,
        "createdelight:centrifugation/wraithing_flesh",
        ["minecraft:rotten_flesh", Fluid.of("netherexp:ectoplasm", 100)],
        "netherexp:wraithing_flesh"
    )
    centrifugation(
        e,
        "createdelight:centrifugation/sorrowsquash",
        ["minecraft:pumpkin", Fluid.of("netherexp:ectoplasm", 500)],
        "netherexp:sorrowsquash"
    )
})
