ServerEvents.recipes(e => {
    const { create, create_new_age } = e.recipes
    create
        .sequenced_assembly(
            [
                Item.of("minecraft:budding_amethyst").withChance(0.1),
                Item.of("minecraft:amethyst_block").withChance(0.9)
            ],
            "minecraft:amethyst_block",
            [
                create.filling("minecraft:amethyst_block", [
                    "minecraft:amethyst_block",
                    Fluid.of("createdelight:spent_liquor", 1000)
                ]),
                create_new_age.energising("minecraft:amethyst_block", "minecraft:amethyst_block", 20000)
            ]
        )
        .transitionalItem("minecraft:amethyst_block")
        .loops(1)
        .id("createdelight:sequenced_assembly/budding_amethyst_from_amethyst_block")

    make_growing_cluster(
        e,
        [
            "minecraft:amethyst_shard",
            "minecraft:small_amethyst_bud",
            "minecraft:medium_amethyst_bud",
            "minecraft:large_amethyst_bud",
            "minecraft:amethyst_cluster"
        ],
        "minecraft:water",
        50
    )
})

ServerEvents.tags("minecraft:item", e => {
    e.add("create:upright_on_belt", [
        "minecraft:small_amethyst_bud",
        "minecraft:medium_amethyst_bud",
        "minecraft:large_amethyst_bud",
        "minecraft:amethyst_cluster"
    ])
})
