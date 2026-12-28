ServerEvents.recipes(e => {
    const { create, createmetallurgy } = e.recipes
    remove_recipes_output(e, ["minecraft:enchanted_golden_apple"])

    create
        .filling("minecraft:golden_apple", ["minecraft:apple", Fluid.of("createmetallurgy:molten_gold", 450)])
        .id("createdelight:filling/golden_apple")
    create
        .filling("minecraft:golden_carrot", ["minecraft:carrot", Fluid.of("createmetallurgy:molten_gold", 30)])
        .id("createdelight:filling/golden_carrot")

    createmetallurgy
        .casting_in_basin(
            "cratedelight:golden_carrot_crate",
            ["farmersdelight:carrot_crate", Fluid.of("createmetallurgy:molten_gold", 450)],
            100,
            true
        )
        .id("createdelight:casting_in_basin/golden_carrot_crate")

    enchanted_golden_food(
        e,
        "minecraft:enchanted_golden_apple",
        "minecraft:apple",
        { gold: "minecraft:gold_block", experience: 120, energy: 2000000 },
        "create_new_age:incomplete_enchanted_golden_apple"
    ).id("minecraft:enchanted_golden_apple")
})
