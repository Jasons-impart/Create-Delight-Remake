ServerEvents.recipes(e => {
    const { kubejs } = e.recipes
    remove_recipes_id(e, [
        "tacz:gunpowder",
        "tacz:gun_smith_table",
        "tacz:target"
    ])
    remove_recipes_mod(e, ["applied_armorer", "create_armorer"])
    kubejs.shaped(
        'tacz:target',
        [
            "AAA",
            "ABA",
            "AAA"
        ], {
            A: "minecraft:iron_ingot",
            B: 'dummmmmmy:target_dummy'
        }
    ).id("createdelight:target")
})
