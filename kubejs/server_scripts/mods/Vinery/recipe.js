ServerEvents.recipes(e => {
    const { kubejs } = e.recipes
    remove_recipes_id(e, [
        "vinery:straw_hat",
        "vinery:winemaker_apron",
        "vinery:winemaker_leggings",
        "vinery:winemaker_boots",
        "vinery:apples",
        "vinery:apple_bag"
    ])
    kubejs
        .shapeless("9x nethervinery:warped_grape", "nethervinery:warped_grape_crate")
        .id("createdelight:warped_grape_from_crate")
    kubejs
        .shapeless("9x nethervinery:crimson_grape", "nethervinery:crimson_grape_crate")
        .id("createdelight:crimson_grape_from_crate")
})
