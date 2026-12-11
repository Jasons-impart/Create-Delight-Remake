ServerEvents.recipes(e => {
    const { create, kubejs, farmersdelight } = e.recipes
    remove_recipes_id(e, [
        "neapolitan:adzuki/adzuki_crate",
        "neapolitan:milk/milk_bottles_from_bucket",
        "neapolitan:adzuki/adzuki_crate_uncompress",
        "neapolitan:vanilla/vanilla_fudge",
        "neapolitan:banana/banana_bread",
        "create_central_kitchen:mixing/vanilla_fudge",
        "cosmopolitan:neapolitan/chocolate_banana_cream_bun"
    ])
    remove_recipes_output(e, [
        "neapolitan:chocolate_strawberries",
        "neapolitan:vanilla_chocolate_fingers",
        "neapolitan:chocolate_bar",
        "neapolitan:chocolate_spider_eye",
        "neapolitan:vanilla_cake",
        "neapolitan:chocolate_cake",
        "neapolitan:strawberry_cake",
        "neapolitan:banana_cake",
        "neapolitan:mint_cake",
        "neapolitan:adzuki_cake",
        "neapolitan:adzuki_curry",
        "neapolitan:adzuki_stew",
        "neapolitan:strawberry_banana_smoothie"
    ])
    e.replaceInput(
        { not: { output: ["minecraft:packed_ice", Fluid.water(), "neapolitan:ice_cubes"] } },
        "minecraft:ice",
        "#forge:ice_cubes"
    )
    e.replaceInput({}, "neapolitan:chocolate_bar", "create:bar_of_chocolate")
    e.replaceInput({ id: "neapolitan:adzuki/adzuki_bun" }, "minecraft:wheat", "create:dough")
    e.replaceInput({ id: "neapolitan:strawberry/strawberry_scones" }, "minecraft:wheat", "vintagedelight:oat_dough")

    make_cake(e, "neapolitan:dried_vanilla_pods", "neapolitan:vanilla_cake")
    make_cake(e, "neapolitan:strawberries", "neapolitan:strawberry_cake")
    make_cake(e, "#forge:fruits/banana", "neapolitan:banana_cake")
    make_cake(e, "neapolitan:mint_leaves", "neapolitan:mint_cake")
    make_cake(e, "neapolitan:roasted_adzuki_beans", "neapolitan:adzuki_cake")
    package_item(e, "createdelight:adzuki_beans_seed", "neapolitan:adzuki_crate", 9)

    create
        .filling("neapolitan:chocolate_strawberries", ["neapolitan:strawberries", Fluid.of("create:chocolate", 250)])
        .id("createdelight:filling/chocolate_strawberries")
    create
        .filling("neapolitan:vanilla_chocolate_fingers", [
            "neapolitan:dried_vanilla_pods",
            Fluid.of("create:chocolate", 250)
        ])
        .id("createdelight:filling/vanilla_chocolate_fingers")
    create
        .filling("neapolitan:chocolate_spider_eye", ["minecraft:spider_eye", Fluid.of("create:chocolate", 125)])
        .id("createdelight:filling/chocolate_spider_eye")
    create
        .haunting("neapolitan:white_strawberries", "neapolitan:strawberries")
        .id("createdelight:haunting/white_strawberries")

    cutting(e, "neapolitan:banana_bunch", [
        "2x neapolitan:banana",
        Item.of("neapolitan:banana").withChance(0.5),
        Item.of("neapolitan:banana").withChance(0.25)
    ])
    cutting(e, "neapolitan:banana_bundle", "9x neapolitan:banana_bunch")

    farmersdelight
        .cooking(
            [
                "2x createdelight:adzuki_beans_seed",
                "minecraft:beetroot",
                "#forge:vegetables/carrot",
                "#forge:mushrooms"
            ],
            "neapolitan:adzuki_stew",
            10.0,
            200,
            "minecraft:bowl"
        )
        .id("createdelight:cooking/adzuki_stew")

    farmersdelight
        .cooking(
            [
                "createdelight:adzuki_beans_seed",
                "neapolitan:dried_banana",
                "#forge:vegetables/carrot",
                "#forge:pumpkins"
            ],
            "neapolitan:adzuki_curry",
            10.0,
            200,
            "minecraft:bowl"
        )
        .id("createdelight:cooking/adzuki_curry")

    create
        .deploying(
            [
                "neapolitan:banana_bundle",
                Item.of("neapolitan:banana").withChance(0.05),
                Item.of("neapolitan:banana_bunch").withChance(0.02)
            ],
            ["neapolitan:banana_bundle", "neapolitan:chimpanzee_head"]
        )
        .keepHeldItem()
        .id("createdelight:deploying/banana")
    kubejs
        .shapeless("neapolitan:strawberry_banana_smoothie", [
            "minecraft:glass_bottle",
            "youkaishomecoming:ice_cube",
            "#forge:milk",
            "#forge:fruits/banana",
            "#forge:fruits/strawberry"
        ])
        .id("createdelight:shapeless/strawberry_banana_smoothie")
    {
        let iner = "minecraft:glass_bottle"
        create
            .sequenced_assembly("neapolitan:strawberry_banana_smoothie", iner, [
                create.deploying(iner, [iner, "#forge:fruits/banana"]),
                create.deploying(iner, [iner, "#forge:fruits/strawberry"]),
                create.deploying(iner, [iner, "youkaishomecoming:ice_cube"]),
                create.filling(iner, [iner, FluidIngredients("forge:milk", 250)])
            ])
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:sequenced_assembly/strawberry_banana_smoothie")
    }
    kubejs
        .shapeless("4x cosmopolitan:chocolate_banana_cream_bun", [
            "4x cosmopolitan:cream_bun",
            "#supplementaries:chocolate_bars",
            "neapolitan:banana"
        ])
        .id("createdelight:shapeless/chocolate_banana_cream_bun")
})
