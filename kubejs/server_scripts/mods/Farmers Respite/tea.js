ServerEvents.recipes(e => {
    const { create, farmersrespite } = e.recipes
    remove_recipes_id(e, [
        "create_central_kitchen:emptying/apple_cider",
        "create_central_kitchen:filling/apple_cider",
        "minecraft:red_dye",
        "farmersrespite:brewing/gamblers_tea_from_water",
    ])
    let tea_recipes = [
        ["farmersrespite:green_tea_leaves", "farmersrespite:green_tea"],
        ["farmersrespite:yellow_tea_leaves", "farmersrespite:yellow_tea"],
        ["farmersrespite:black_tea_leaves", "farmersrespite:black_tea"],
        ["farmersrespite:rose_hips", "farmersrespite:rose_hip_tea"]
    ]
    tea_recipes.forEach(([input, output]) => {
        create.mixing(
            Fluid.of(output, 500),
            [
                Fluid.water(500),
                input
            ]
        )
            .heated()
            .id(`createdelight:mixing/${output.split(":")[1]}`)
    });
    create.mixing(
        Fluid.of("farmersrespite:gamblers_tea", 1000),
        [
            Fluid.water(1000),
            "minecraft:glow_berries",
            "createcafe:coffee_fruit"
        ]
    ).heated().id("createdelight:mixing/gamblers_tea")
    create.mixing(
        Fluid.of("farmersrespite:purulent_tea", 1000),
        [
            Fluid.water(1000),
            "minecraft:fermented_spider_eye",
            "minecraft:nether_wart"
        ]
    ).heated().id("createdelight:mixing/purulent_tea")
    brewingAndPouring(e, "minecraft:water", ["minecraft:dandelion", "minecraft:dandelion"], "farmersrespite:dandelion_tea", 'farmersrespite:dandelion_tea')
    farmersrespite.brewing(
        { fluid: "minecraft:water", count: 1000 },
        ["minecraft:glow_berries", "createcafe:coffee_fruit"],
        { fluid: "farmersrespite:gamblers_tea", count: 1000 },
        200,
        0.35
    ).id("createdelight:brewing/gamblers_tea_from_water")
    create.mixing(
        Fluid.of("farmersrespite:dandelion_tea", 500),
        [
            Fluid.water(500),
            "minecraft:dandelion"
        ]
    ).heated().id("createdelight:mixing/dandelion_tea")

})