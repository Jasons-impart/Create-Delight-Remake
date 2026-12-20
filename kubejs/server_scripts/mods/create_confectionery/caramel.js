ServerEvents.recipes(e => {
    const { create, farmersdelight } = e.recipes
    remove_recipes_id(e, [
        "create:fill_minecraft_bucket_with_createcafe_caramel_syrup",
        "createcafe:mixing/syrups/caramel_syrup_mixing"
    ])
    create.mixing(
        Fluid.of("create_confectionery:caramel", 250),
        [
            Fluid.water(250),
            "2x minecraft:sugar"
        ], 500
    )
        .superheated()
        .id("createdelight:caramel_recipe")
    create.filling(
        "createcafe:caramel_iced_coffee",
        [
            "createcafe:iced_coffee",
            Fluid.of("create_confectionery:caramel", 250)
        ]
    ).id("createdelight:filling/coffee/caramel_iced_coffee_filling")
    create.filling(
        "corn_delight:caramel_popcorn",
        [
            "culturaldelights:popcorn",
            Fluid.of("create_confectionery:caramel", 250)
        ]
    ).id("createdelight:caramel_popcorn")
    farmersdelight.cooking(
        [
            "create_confectionery:bar_of_caramel",
            "culturaldelights:corn_kernels"
        ], "corn_delight:caramel_popcorn", 1.0, 200
    ).id("createdelight:cooking/caramel_popcorn")
})
