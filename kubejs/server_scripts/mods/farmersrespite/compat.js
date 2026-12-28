ServerEvents.recipes(e => {
    const { create, farmersdelight } = e.recipes
    remove_recipes_id(e, [
        "farmersdelight:cooking/peach_tea",
        "farmersdelight:cooking/mango_tea",
        "farmersdelight:cooking/mangosteen_tea",
        "farmersdelight:cooking/lychee_cherry_tea",
        "farmersdelight:cooking/hawberry_tea",
        "farmersrespite:filling/water_cup",
        "farmersrespite:emptying/water_cup",
        "ends_delight:food/chorus_flower_tea"
    ])
    create
        .mixing(Fluid.of("fruitsdelight:peach_tea", 500), [
            Fluid.of("farmersrespite:yellow_tea", 500),
            "fruitsdelight:peach"
        ])
        .heated()
        .id("createdelight:mixing/flowing_peach_tea")
    brewingAndPouring(
        e,
        "farmersrespite:yellow_tea",
        ["fruitsdelight:peach", "fruitsdelight:peach"],
        "fruitsdelight:peach_tea",
        "fruitsdelight:peach_tea"
    )
    create
        .mixing(Fluid.of("fruitsdelight:mango_tea", 500), [
            Fluid.of("farmersrespite:black_tea", 500),
            "fruitsdelight:mango"
        ])
        .heated()
        .id("createdelight:mixing/flowing_mango_tea")
    brewingAndPouring(
        e,
        "farmersrespite:black_tea",
        ["fruitsdelight:mango", "fruitsdelight:mango"],
        "fruitsdelight:mango_tea",
        "fruitsdelight:mango_tea"
    )
    create
        .mixing(Fluid.of("fruitsdelight:mangosteen_tea", 500), [
            Fluid.of("farmersrespite:green_tea", 500),
            "fruitsdelight:mangosteen"
        ])
        .heated()
        .id("createdelight:mixing/flowing_mangosteen_tea")
    brewingAndPouring(
        e,
        "farmersrespite:green_tea",
        ["fruitsdelight:mangosteen", "fruitsdelight:mangosteen"],
        "fruitsdelight:mangosteen_tea",
        "fruitsdelight:mangosteen_tea"
    )
    create
        .mixing(Fluid.of("fruitsdelight:lychee_cherry_tea", 1000), [
            Fluid.of("farmersrespite:green_tea", 1000),
            "trailandtales_delight:dried_cherry_petal",
            "#forge:fruits/lychee"
        ])
        .heated()
        .id("createdelight:mixing/flowing_lychee_cherry_tea")
    brewingAndPouring(
        e,
        "farmersrespite:green_tea",
        ["#forge:fruits/lychee", "trailandtales_delight:dried_cherry_petal"],
        "fruitsdelight:lychee_cherry_tea",
        "fruitsdelight:lychee_cherry_tea"
    )
    create
        .mixing(Fluid.of("fruitsdelight:hawberry_tea", 500), [
            Fluid.of("farmersrespite:yellow_tea", 500),
            "fruitsdelight:hawberry"
        ])
        .heated()
        .id("createdelight:mixing/flowing_hawberry_tea")
    brewingAndPouring(
        e,
        "farmersrespite:yellow_tea",
        ["fruitsdelight:hawberry", "fruitsdelight:hawberry"],
        "fruitsdelight:hawberry_tea",
        "fruitsdelight:hawberry_tea"
    )
    create
        .mixing(Fluid.of("create_central_kitchen:chorus_flower_tea", 500), [
            Fluid.water(500),
            "ends_delight:dried_chorus_flower"
        ])
        .heated()
        .id("createdelight:mixing/chorus_flower_tea")
    brewingAndPouring(
        e,
        "minecraft:water",
        ["ends_delight:dried_chorus_flower", "ends_delight:dried_chorus_flower"],
        "create_central_kitchen:chorus_flower_tea",
        "ends_delight:chorus_flower_tea"
    )
    create
        .filling("ends_delight:chorus_flower_tea", [
            "minecraft:glass_bottle",
            Fluid.of("create_central_kitchen:chorus_flower_tea", 250)
        ])
        .id("createdelight:filling/chorus_flower_tea")
    create
        .haunting("farmersrespite:yellow_tea_leaves", "farmersrespite:green_tea_leaves")
        .id("createdelight:haunting/yellow_tea_leaves")
    create
        .haunting("farmersrespite:black_tea_leaves", "farmersrespite:yellow_tea_leaves")
        .id("createdelight:haunting/black_tea_leaves")
    farmersdelight
        .cooking(
            [
                "#forge:cooked_fishes/cod",
                "farmersrespite:black_tea_leaves",
                "#festival_delicacies:cabbage",
                "createdelight:empty_riceball"
            ],
            "farmersrespite:black_cod",
            0.5,
            200,
            "minecraft:bowl"
        )
        .id("createdelight:black_cod")
})
