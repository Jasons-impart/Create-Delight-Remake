ServerEvents.recipes(e => {
    const { kubejs, create, createmetallurgy, minecraft } = e.recipes
    remove_recipes_id(e, [
        "create:sandpaper_polishing/rose_quartz",
        "alexscaves:hot_chocolate_bottle",
        "create_oppenheimered:sequenced_assembly/peppermint_mocha",
        "create_oppenheimered:mixing/ice_cream_licoroot",
        "create_oppenheimered:mixing/ice_cream_chocolate",
        "create_oppenheimered:mixing/ice_cream_sweetberry",
        "alexscaves:caramel_apple",
        "alexscaves:purple_soda_bottle_rocket",
        "alexscaves:frostmint",
        "alexscaves:block_of_vanilla_frosting",
        "create_oppenheimered:mixing/purple_honey_soda",
        "neapolitan:mint/mint_candies",
        "create_oppenheimered:mixing/sweet_puff_spinning",
        "alexscaves:block_of_frosting",
        "alexscaves:cake_from_cake_layer"
    ])
    //焦糖苹果
    kubejs
        .shapeless("alexscaves:caramel_apple", ["create_confectionery:bar_of_caramel", "minecraft:apple"])
        .id("createdelight:caramel_apple")
    create
        .filling("alexscaves:caramel_apple", ["minecraft:apple", Fluid.of("create_confectionery:caramel", 250)])
        .id("createdelight:filling/caramel_apple")
    //苏打水
    create
        .mixing(Fluid.of("alexscaves:purple_soda", 500), [
            Fluid.water(500),
            "alexscaves:sprinkles",
            "alexscaves:peppermint_powder"
        ])
        .id("createdelight:mixing/purple_honey_soda")
    create
        .filling("alexscaves:purple_soda_bottle", ["minecraft:glass_bottle", Fluid.of("alexscaves:purple_soda", 250)])
        .id("createdelight:filling/purple_soda_bottle")
    create
        .emptying(["minecraft:glass_bottle", Fluid.of("alexscaves:purple_soda", 250)], "alexscaves:purple_soda_bottle")
        .id("createdelight:emptying/purple_soda_bottle")
    //苏打水火箭
    create
        .deploying("alexscaves:purple_soda_bottle_rocket", [
            "alexscaves:purple_soda_bottle",
            "#createdelight:mint_candy"
        ])
        .id("createdelight:purple_soda_bottle_rocket")
    //薄荷糖
    create
        .mixing("neapolitan:mint_candies", [
            "alexscaves:peppermint_powder",
            "#minecraft:ice",
            Fluid.of("create:honey", 50)
        ])
        .id("createdelight:mint/mint_candies")
    kubejs
        .shapeless("neapolitan:mint_candies", [
            "alexscaves:peppermint_powder",
            "minecraft:honey_bottle",
            "#minecraft:ice"
        ])
        .id("createdelight:mint/mint_candies_2")
        .replaceIngredient("minecraft:honey_bottle", "minecraft:glass_bottle")
    kubejs
        .shaped("alexscaves:frostmint", ["AAA"], {
            A: "neapolitan:mint_candies"
        })
        .id("createdelight:frostmint")
    //泡芙
    create
        .filling("alexscaves:sweet_puff", [Fluid.of("cosmopolitan:cream", 250), "create_deepfried:berliner"])
        .id("createdelight:filling/sweet_puff_spinning")
    //巧克力块系列
    create
        .deploying("alexscaves:block_of_frosted_chocolate", [
            "alexscaves:block_of_chocolate",
            "alexscaves:block_of_frosting"
        ])
        .id("createdelight:block_of_frosted_chocolate")
        .keepIngredient("alexscaves:block_of_frosting")
    create
        .mixing(Fluid.of("create_confectionery:black_chocolate", 100), "alexscaves:block_of_chocolate")
        .heated()
        .id("createdelight:mixing/block_of_chocolate")
    //糖霜块
    kubejs.shapeless("alexscaves:block_of_frosting", "4x minecraft:sugar").id("createdelight:block_of_frosting")
    kubejs.shapeless("4x minecraft:sugar", "alexscaves:block_of_frosting").id("createdelight:sugar")
    kubejs
        .shapeless("alexscaves:block_of_vanilla_frosting", [
            "alexscaves:block_of_frosting",
            "neapolitan:dried_vanilla_pods"
        ])
        .id("createdelight:block_of_vanilla_frosting")
    kubejs
        .shapeless("alexscaves:block_of_chocolate_frosting", ["alexscaves:block_of_frosting", "#forge:bars/chocolate"])
        .id("createdelight:block_of_chocolate_frosting")
    //蛋糕胚
    create
        .compacting("ratatouille:cake_base", "3x alexscaves:cake_layer")
        .heated()
        .id("createdelight:compacting/cake_base")
    create.cutting("3x alexscaves:cake_layer", "ratatouille:cake_base").id("createdelight:cutting/cake_layer")
    //蛋糕合成
    kubejs
        .shaped("minecraft:cake", ["AAA", "BBB"], {
            A: "alexscaves:block_of_frosting",
            B: "alexscaves:cake_layer"
        })
        .id("createdelight:cake_from_cake_layer")
    kubejs
        .shaped("neapolitan:vanilla_cake", ["AAA", "BBB"], {
            A: "alexscaves:block_of_vanilla_frosting",
            B: "alexscaves:cake_layer"
        })
        .id("createdelight:vanilla_cake_from_cake_layer")
    kubejs
        .shaped("neapolitan:chocolate_cake", ["AAA", "BBB"], {
            A: "alexscaves:block_of_chocolate_frosting",
            B: "alexscaves:cake_layer"
        })
        .id("createdelight:chocolate_cake_from_cake_layer")
    //曲奇
    create.cutting("2x minecraft:cookie", "alexscaves:cookie_block").id("createdelight:cutting/cookie_block")
    //统一拐杖糖
    create.mixing("alexscaves:candy_cane", [Fluid.water(250), "4x minecraft:sugar", "neapolitan:mint_leaves"])
    //拐杖糖打磨成尖拐杖糖
    createmetallurgy
        .grinding("alexscaves:sharpened_candy_cane", "#createdelight:candy_cane")
        .id("createdelight:grinding/sharpened_candy_cane")

    //拐杖糖粉碎成薄荷糖粉
    create.crushing(
        [Item.of("3x alexscaves:peppermint_powder"), Item.of("2x alexscaves:peppermint_powder").withChance(0.5)],
        [["alexscaves:sharpened_candy_cane", "#createdelight:candy_cane"]]
    )
    //姜饼块to姜饼块
    minecraft
        .stonecutting("6x alexscaves:gingerbread_block", "create_confectionery:gingerbread_block")
        .id("gingerbread_block_from_gingerbread_block")

    //姜饼面团to生面团块
    create.compacting("alexscaves:dough_block", "farmersdelight:wheat_dough").id("createdelight:compacting/dough_block")

    //甘草糖粉碎出甘草蔓
    create
        .crushing(
            [Item.of("alexscaves:licoroot_vine"), Item.of("alexscaves:licoroot_vine").withChance(0.25)],
            "alexscaves:licoroot"
        )
        .id("createdelight:crushing/licoroot_vine")
    create
        .item_application("alexscaves:licoroot_sprout", ["alexscaves:licoroot_vine", "minecraft:sugar"])
        .id("createdelight:item_application/licoroot_sprout")
    //姜饼块粉碎出姜饼屑
    create
        .milling("alexscaves:gingerbread_crumbs", "alexscaves:gingerbread_block")
        .id("createdelight:milling/gingerbread_crumbs")
})
