ServerEvents.recipes(e => {
    const { create, kubejs, farmersdelight } = e.recipes
    remove_recipes_id(e, [
        "supplementaries:lumisene_bottle",
        "supplementaries:netherite_trapdoor",
        "supplementaries:pancake_fd"
    ])
    remove_recipes_output(e, [
        "supplementaries:sugar_cube"
    ])
    // 古式墨水
    let iner_1 = "minecraft:glass_bottle"
    create.sequenced_assembly('supplementaries:antique_ink', 'minecraft:glass_bottle',
        [
            create.filling(iner_1, [iner_1, Fluid.of("create_dragons_plus:black_dye", 1000)]),
            create.deploying(iner_1, [iner_1, "#minecraft:planks"]),
        ]
    )
        .transitionalItem(iner_1)
        .loops(1)
        .id("createdelight:sequenced_assembly/antique_ink")
    // 高燃液体
    create.mixing(
        Fluid.of("supplementaries:lumisene", 100),
        [
            Fluid.of("minecraft:water", 90),
            Fluid.of("createdelight:fuel_mixtures", 10)
        ]
    ).id("createdelight:mixing/lumisene")
    create.filling(
        'supplementaries:lumisene_bottle',
        [
            "minecraft:glass_bottle",
            Fluid.of("supplementaries:lumisene", 250)
        ]
    ).id("createdelight:filling/lumisene_bottle")
    create.emptying(
        [
            "minecraft:glass_bottle",
            Fluid.of("supplementaries:lumisene", 250)
        ],
        'supplementaries:lumisene_bottle'
    ).id("createdelight:emptying/lumisene_bottle")
    create.emptying(
        [
            "minecraft:bucket",
            Fluid.of("supplementaries:lumisene", 1000)
        ],
        'supplementaries:lumisene_bucket'
    ).id("createdelight:emptying/lumisene_bucket")
    kubejs.shapeless(
        'supplementaries:lumisene_bucket',
        [
            "minecraft:bucket",
            "4x supplementaries:lumisene_bottle"
        ]
    )
        .replaceIngredient("supplementaries:lumisene_bottle", "minecraft:glass_bottle")
        .id("createdelight:lumisene_bucket")
    kubejs.shapeless(
        '4x supplementaries:lumisene_bottle',
        [
            "4x minecraft:glass_bottle",
            "supplementaries:lumisene_bucket"
        ]
    )
        .replaceIngredient("supplementaries:lumisene_bucket", "minecraft:bucket")
        .id("createdelight:lumisene_bottle")
    // 靛蓝炸弹合成
    let iner_2 = 'supplementaries:bomb'
    create.sequenced_assembly("supplementaries:bomb_blue", iner_2,
        [
            create.filling(iner_2, [iner_2, Fluid.of("supplementaries:lumisene", 100)]),
            create.deploying(iner_2, [iner_2, "minecraft:string"]),
        ]
    )   
        .transitionalItem(iner_2)
        .loops(2)
        .id("createdelight:sequenced_assembly/bomb_blue")
    // 高燃液体合成
    create.mixing(
        Fluid.of("supplementaries:lumisene", 100),
        [
            'minecraft:gunpowder',
            Fluid.of("createdieselgenerators:plant_oil", 100)
        ]
    ).id("createdelight:mixing/lumisene_2")
    create.mixing(
        Fluid.of("supplementaries:lumisene", 100),
        [
            'minecraft:gunpowder',
            Fluid.of("createdieselgenerators:ethanol", 100)
        ]
    ).id("createdelight:mixing/lumisene_3")
    create.mixing(
        Fluid.of("supplementaries:lumisene", 300),
        [
            'minecraft:fire_charge',
            Fluid.of("createdieselgenerators:plant_oil", 100)
        ]
    ).id("createdelight:mixing/lumisene_4")
    create.mixing(
        Fluid.of("supplementaries:lumisene", 300),
        [
            'minecraft:fire_charge',
            Fluid.of("createdieselgenerators:ethanol", 100)
        ]
    ).id("createdelight:mixing/lumisene_5")
    // 下界合金活板门
    e.shaped("supplementaries:netherite_trapdoor", [
        "AA",
        "AA"
    ], {
        A: "minecraft:netherite_ingot"
    }).id("createdelight:shaped/netherite_trapdoor")
    //煎饼
    create.compacting(
        'supplementaries:pancake',
        Fluid.of("createdelight:cake_batter", 250)
    ).heated().id("createdelight:compacting/pancake")
    farmersdelight.cooking(
        'createdelight:cake_batter_bucket',
        '4x supplementaries:pancake',
        1.0, 100
    ).id("createdelight:cooking/pancake")
})