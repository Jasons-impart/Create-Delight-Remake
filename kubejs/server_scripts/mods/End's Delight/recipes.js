ServerEvents.recipes(e => {
    const { create, farmersdelight, vintageimprovements, ratatouille } = e.recipes
    remove_recipes_id(e, [
        "ends_delight:food/chorus_fruit_milk_tea",
        "ends_delight:food/chorus_cookie",
        "ends_delight:crack_non_hatchable_dragon_egg",
        "ends_delight:food/raw_ender_sausage"
    ])
    create
        .mixing(Fluid.of("create_central_kitchen:chorus_fruit_wine", 250), [
            "minecraft:sugar",
            Ingredient.of("#forge:chorus_fruits", 2)
        ])
        .heated()
        .id("createdelight:mixing/chorus_fruit_wine")
    e.replaceInput(
        { id: "ends_delight:crack_non_hatchable_dragon_egg" },
        "ends_delight:non_hatchable_dragon_egg",
        "#forge:dragonegg"
    )
    //紫颂果珍珠奶茶
    create
        .mixing(Fluid.of("create_central_kitchen:chorus_fruit_bubble_tea", 500), [
            "#forge:chorus_fruits",
            "ends_delight:ender_pearl_grain",
            "minecraft:sugar",
            FluidIngredients("forge:milk", 200),
            Fluid.of("farmersrespite:black_tea", 100)
        ])
        .id("createdelight:food/bubble_tea")
    let milktea_list = ["chorus_fruit_milk_tea", "chorus_fruit_wine"]
    milktea_list.forEach(milktea => {
        create
            .filling(`ends_delight:${milktea}`, [
                "minecraft:glass_bottle",
                Fluid.of(`create_central_kitchen:${milktea}`, 250)
            ])
            .id(`ends_delight:filling/${milktea}`)
        create
            .emptying(
                ["minecraft:glass_bottle", Fluid.of(`create_central_kitchen:${milktea}`, 250)],
                `ends_delight:${milktea}`
            )
            .id(`ends_delight:emptying/${milktea}`)
    })
    create
        .filling(`ends_delight:bubble_tea`, [
            "minecraft:glass_bottle",
            Fluid.of(`create_central_kitchen:chorus_fruit_bubble_tea`, 250)
        ])
        .id(`ends_delight:filling/bubble_tea`)
    create
        .emptying(
            ["minecraft:glass_bottle", Fluid.of(`create_central_kitchen:chorus_fruit_bubble_tea`, 250)],
            `ends_delight:bubble_tea`
        )
        .id(`ends_delight:emptying/bubble_tea`)

    brewingAndPouring(
        e,
        "create_dragons_plus:dragon_breath",
        ["minecraft:sugar"],
        "create_central_kitchen:dragon_breath_soda",
        "ends_delight:dragon_breath_soda"
    )
    farmersdelight
        .cutting("#forge:dragonegg", "#minecraft:axes", [
            "ends_delight:liquid_dragon_egg",
            "ends_delight:half_dragon_egg_shell"
        ])
        .id("createdelight:cutting/dragon_egg_manual_only")

    vintageimprovements
        .pressurizing("ends_delight:ender_pearl_grain", [
            Fluid.of("create_dragons_plus:dragon_breath", 5),
            "createcafe:raw_boba"
        ])
        .id("createdelight:pressurizing/ender_pearl_grain")
    create
        .cutting("4x ends_delight:ender_pearl_grain", "minecraft:ender_pearl")
        .id("createdelight:cutting/ender_pearl_grain")
    create
        .compacting("minecraft:ender_pearl", ["4x ends_delight:ender_pearl_grain"])
        .id("createdelight:compacting/ender_pearl")
    create
        .mixing(Fluid.of("createdelight:chorus_sauce", 250), ["ends_delight:chorus_succulent", "#forge:chorus_fruits"])
        .heated()
        .id("createdelight:mixing/chorus_sauce")
    create
        .filling("ends_delight:chorus_sauce", [Fluid.of("createdelight:chorus_sauce", 250), "minecraft:bowl"])
        .id("createdelight:filling/chorus_sauce")
    create
        .emptying([Fluid.of("createdelight:chorus_sauce", 250), "minecraft:bowl"], "ends_delight:chorus_sauce")
        .id("createdelight:emptying/chorus_sauce")
    ratatouille
        .squeezing("ends_delight:raw_ender_sausage", [
            "ratatouille:sausage_casing",
            Fluid.of("createdelight:chorus_sauce", 250),
            "#forge:raw_dragon_meat"
        ])
        .id("createdelight:squeezing/ender_sausage")
})
