ServerEvents.recipes(e => {
    const { create, createmetallurgy, create_new_age } = e.recipes
    remove_recipes_output(e,
        [
            "minecraft:enchanted_golden_apple"
        ]
    )

    create.filling("minecraft:golden_apple", ["minecraft:apple", Fluid.of("createmetallurgy:molten_gold", 450)])
    .id("createdelight:filling/golden_apple")
    create.filling("minecraft:golden_carrot", ["minecraft:carrot", Fluid.of("createmetallurgy:molten_gold", 30)])
    .id("createdelight:filling/golden_carrot")

    createmetallurgy.casting_in_basin(
        "cratedelight:golden_carrot_crate",
        ["farmersdelight:carrot_crate", Fluid.of("createmetallurgy:molten_gold", 450)], 100, true)
    .id("createdelight:casting_in_basin/golden_carrot_crate")

    const incompleteApple = "create_new_age:incomplete_enchanted_golden_apple"
    create.sequenced_assembly("minecraft:enchanted_golden_apple", "minecraft:apple", [
        create.filling(incompleteApple, [incompleteApple, Fluid.of("create_enchantment_industry:experience", 120)]),
        create.deploying(incompleteApple, [incompleteApple, "minecraft:gold_block"]),
        create.deploying(incompleteApple, [incompleteApple, "minecraft:gold_block"]),
        create_new_age.energising(incompleteApple, incompleteApple, 2000000)
    ])
    .loops(4)
    .transitionalItem(incompleteApple)
    .id("minecraft:enchanted_golden_apple")
})
