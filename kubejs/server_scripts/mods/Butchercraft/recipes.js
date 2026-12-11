ServerEvents.recipes(e => {
    const { farmersdelight, create, kubejs } = e.recipes
    // 猪剥皮产出的肥肉可用于屠夫工艺原有脂肪配方
    e.shapeless("butchercraft:fat", ["northeast_china_delight:pork_fat"]).id("createdelight:crafting/pork_fat_to_fat")
    // 动物胶水洗生成粘液球
    create
        .splashing(
            ["minecraft:slime_ball", Item.of("minecraft:slime_ball").withChance(0.1)],
            Ingredient.of("#forge:gelatin").subtract("minecraft:slime_ball")
        )
        .id("createdelight:splashing/gelatin")
    // 机械动力兼容相关
    const big_anms = ["beef", "pork", "lamb", "goat"]
    big_anms.forEach(big_anm => {
        cutting(e, `butchercraft:${big_anm}_ribs`, [`butchercraft:${big_anm}_roast`, "4x minecraft:bone"])
        cutting(e, `butchercraft:cooked_${big_anm}_ribs`, [`butchercraft:cooked_${big_anm}_roast`, "4x minecraft:bone"])
        farmersdelight.cutting(`butchercraft:cubed_${big_anm}`, "butchercraft:butcher_knife", [
            `2x butchercraft:${big_anm}_stewmeat`
        ])
        farmersdelight.cutting(`butchercraft:cooked_cubed_${big_anm}`, "butchercraft:butcher_knife", [
            `2x butchercraft:cooked_${big_anm}_stewmeat`
        ])
        create
            .milling(`butchercraft:ground_${big_anm}`, `butchercraft:${big_anm}_stewmeat`)
            .id(`createdelight:milling/${big_anm}_stewmeat`)
        create
            .milling(`2x butchercraft:ground_${big_anm}`, `butchercraft:cubed_${big_anm}`)
            .id(`createdelight:milling/cubed_${big_anm}`)
        create
            .milling(`4x butchercraft:ground_${big_anm}`, `butchercraft:${big_anm}_scraps`)
            .id(`createdelight:milling/${big_anm}_scraps`)
        create
            .milling(`butchercraft:cooked_ground_${big_anm}`, `butchercraft:cooked_${big_anm}_stewmeat`)
            .id(`createdelight:milling/cooked_${big_anm}_stewmeat`)
        create
            .milling(`2x butchercraft:cooked_ground_${big_anm}`, `butchercraft:cooked_cubed_${big_anm}`)
            .id(`createdelight:milling/cooked_cubed_${big_anm}`)
        create
            .milling(`4x butchercraft:cooked_ground_${big_anm}`, `butchercraft:cooked_${big_anm}_scraps`)
            .id(`createdelight:milling/cooked_${big_anm}_scraps`)
    })
    const small_anms = ["chicken", "rabbit"]
    small_anms.forEach(small_anm => {
        farmersdelight.cutting(
            `butchercraft:cubed_${small_anm}`,
            "butchercraft:butcher_knife",
            `2x butchercraft:${small_anm}_stewmeat`
        )
        farmersdelight.cutting(`butchercraft:cooked_cubed_${small_anm}`, "butchercraft:butcher_knife", [
            `2x butchercraft:cooked_${small_anm}_stewmeat`
        ])
        create
            .milling(`butchercraft:ground_${small_anm}`, `butchercraft:${small_anm}_stewmeat`)
            .id(`createdelight:milling/${small_anm}_stewmeat`)
        create
            .milling(`2x butchercraft:ground_${small_anm}`, `butchercraft:cubed_${small_anm}`)
            .id(`createdelight:milling/cubed_${small_anm}`)
        create
            .milling(`4x butchercraft:ground_${small_anm}`, `butchercraft:${small_anm}_scraps`)
            .id(`createdelight:milling/${small_anm}_scraps`)
        create
            .milling(`butchercraft:cooked_ground_${small_anm}`, `butchercraft:cooked_${small_anm}_stewmeat`)
            .id(`createdelight:milling/cooked_${small_anm}_stewmeat`)
        create
            .milling(`2x butchercraft:cooked_ground_${small_anm}`, `butchercraft:cooked_cubed_${small_anm}`)
            .id(`createdelight:milling/cooked_cubed_${small_anm}`)
        create
            .milling(`4x butchercraft:cooked_ground_${small_anm}`, `butchercraft:cooked_${small_anm}_scraps`)
            .id(`createdelight:milling/cooked_${small_anm}_scraps`)
    })
    // 牛肉
    farmersdelight.cutting("butchercraft:beef_roast", "butchercraft:butcher_knife", ["4x minecraft:beef"])
    farmersdelight.cutting("butchercraft:cooked_beef_roast", "butchercraft:butcher_knife", ["4x minecraft:cooked_beef"])
    farmersdelight.cutting("minecraft:beef", "butchercraft:butcher_knife", ["2x butchercraft:cubed_beef"])
    farmersdelight.cutting("minecraft:cooked_beef", "butchercraft:butcher_knife", ["2x butchercraft:cooked_cubed_beef"])
    create.cutting("4x minecraft:beef", "butchercraft:beef_roast").id("createdelight:cutting/beef_roast")
    create
        .cutting("4x minecraft:cooked_beef", "butchercraft:cooked_beef_roast")
        .id("createdelight:cutting/cooked_beef_roast")
    create.milling("4x butchercraft:ground_beef", "minecraft:beef").id("createdelight:milling/beef")
    create
        .milling("4x butchercraft:cooked_ground_beef", "minecraft:cooked_beef")
        .id("createdelight:milling/cooked_beef")
    // 猪肉
    farmersdelight.cutting("butchercraft:pork_roast", "butchercraft:butcher_knife", ["4x minecraft:porkchop"])
    farmersdelight.cutting("butchercraft:cooked_pork_roast", "butchercraft:butcher_knife", [
        "4x minecraft:cooked_porkchop"
    ])
    farmersdelight.cutting("minecraft:porkchop", "butchercraft:butcher_knife", ["2x butchercraft:cubed_pork"])
    farmersdelight.cutting("minecraft:cooked_porkchop", "butchercraft:butcher_knife", [
        "2x butchercraft:cooked_cubed_pork"
    ])
    create.cutting("4x minecraft:porkchop", "butchercraft:pork_roast").id("createdelight:cutting/pork_roast")
    create
        .cutting("4x minecraft:cooked_porkchop", "butchercraft:cooked_pork_roast")
        .id("createdelight:cutting/cooked_pork_roast")
    create.milling("4x butchercraft:ground_pork", "minecraft:porkchop").id("createdelight:milling/porkchop")
    create
        .milling("4x butchercraft:cooked_ground_pork", "minecraft:cooked_porkchop")
        .id("createdelight:milling/cooked_porkchop")
    // 羊肉
    farmersdelight.cutting("butchercraft:lamb_roast", "butchercraft:butcher_knife", ["4x minecraft:mutton"])
    farmersdelight.cutting("butchercraft:cooked_lamb_roast", "butchercraft:butcher_knife", [
        "4x minecraft:cooked_mutton"
    ])
    farmersdelight.cutting("minecraft:mutton", "butchercraft:butcher_knife", ["2x butchercraft:cubed_lamb"])
    farmersdelight.cutting("minecraft:cooked_mutton", "butchercraft:butcher_knife", [
        "2x butchercraft:cooked_cubed_lamb"
    ])
    create.cutting("4x minecraft:mutton", "butchercraft:lamb_roast").id("createdelight:cutting/lamb_roast")
    create
        .cutting("4x minecraft:cooked_mutton", "butchercraft:cooked_lamb_roast")
        .id("createdelight:cutting/cooked_lamb_roast")
    create.milling("4x butchercraft:ground_lamb", "minecraft:mutton").id("createdelight:milling/mutton")
    create
        .milling("4x butchercraft:cooked_ground_lamb", "minecraft:cooked_mutton")
        .id("createdelight:milling/cooked_mutton")
    // 山羊肉
    farmersdelight.cutting("butchercraft:goat_roast", "butchercraft:butcher_knife", ["4x butchercraft:goat_chop"])
    farmersdelight.cutting("butchercraft:cooked_goat_roast", "butchercraft:butcher_knife", [
        "4x butchercraft:cooked_goat_chop"
    ])
    farmersdelight.cutting("butchercraft:goat_chop", "butchercraft:butcher_knife", ["2x butchercraft:cubed_goat"])
    farmersdelight.cutting("butchercraft:cooked_goat_chop", "butchercraft:butcher_knife", [
        "2x butchercraft:cooked_cubed_goat"
    ])
    create.cutting("4x butchercraft:goat_chop", "butchercraft:goat_roast").id("createdelight:cutting/goat_roast")
    create
        .cutting("4x butchercraft:cooked_goat_chop", "butchercraft:cooked_goat_roast")
        .id("createdelight:cutting/cooked_goat_roast")
    create.milling("4x butchercraft:ground_goat", "butchercraft:goat_chop").id("createdelight:milling/goat_chop")
    create
        .milling("4x butchercraft:cooked_ground_goat", "butchercraft:cooked_goat_chop")
        .id("createdelight:milling/cooked_goat_chop")
    // 鸡肉
    cutting(e, "butchercraft:chicken_breast", [Item.of("butchercraft:cubed_chicken", 2)])
    cutting(e, "butchercraft:chicken_leg", [Item.of("butchercraft:cubed_chicken"), Item.of("minecraft:bone")])
    cutting(e, "butchercraft:chicken_thigh", [Item.of("butchercraft:cubed_chicken"), Item.of("minecraft:bone")])
    cutting(e, "butchercraft:chicken_wing", [Item.of("butchercraft:cubed_chicken"), Item.of("minecraft:bone")])
    cutting(e, "butchercraft:cooked_chicken_breast", [Item.of("butchercraft:cooked_cubed_chicken", 2)])
    cutting(e, "butchercraft:cooked_chicken_leg", [
        Item.of("butchercraft:cooked_cubed_chicken"),
        Item.of("minecraft:bone")
    ])
    cutting(e, "butchercraft:cooked_chicken_thigh", [
        Item.of("butchercraft:cooked_cubed_chicken"),
        Item.of("minecraft:bone")
    ])
    cutting(e, "butchercraft:cooked_chicken_wing", [
        Item.of("butchercraft:cooked_cubed_chicken"),
        Item.of("minecraft:bone")
    ])
    // 兔肉
    cutting(e, "butchercraft:rabbit_saddle", [Item.of("butchercraft:cubed_rabbit", 2)])
    cutting(e, "butchercraft:rabbit_leg", [Item.of("butchercraft:cubed_rabbit"), Item.of("minecraft:bone")])
    cutting(e, "butchercraft:rabbit_thigh", [Item.of("butchercraft:cubed_rabbit"), Item.of("minecraft:bone")])
    cutting(e, "butchercraft:cooked_rabbit_saddle", [Item.of("butchercraft:cooked_cubed_rabbit", 2)])
    cutting(e, "butchercraft:cooked_rabbit_leg", [
        Item.of("butchercraft:cooked_cubed_rabbit"),
        Item.of("minecraft:bone")
    ])
    cutting(e, "butchercraft:cooked_rabbit_thigh", [
        Item.of("butchercraft:cooked_cubed_rabbit"),
        Item.of("minecraft:bone")
    ])

    kubejs
        .shapeless("minecraft:slime_ball", [
            "minecraft:water_bucket",
            Ingredient.of("#forge:gelatin").subtract("minecraft:slime_ball")
        ])
        .id("createdelight:gelatin_to_slime_ball")
    create
        .mixing("minecraft:slime_ball", [
            Fluid.of("water", 250),
            Ingredient.of("#forge:gelatin").subtract("minecraft:slime_ball")
        ])
        .id("createdelight:mixing/gelatin_to_slime_ball")
    create.cutting("8x minecraft:leather", "butchercraft:cow_hide").id("createdelight:cutting/cow_hide_create")
    create.cutting("6x minecraft:leather", "butchercraft:pig_hide").id("createdelight:cutting/pig_hide_create")
    create.cutting("6x minecraft:leather", "butchercraft:sheep_hide").id("createdelight:cutting/sheep_hide_create")
    create.cutting("6x minecraft:leather", "butchercraft:goat_hide").id("createdelight:cutting/goat_hide_create")
    cutting(e, "butchercraft:cow_hide", [Item.of("minecraft:leather", 8)])
    cutting(e, "butchercraft:pig_hide", [Item.of("minecraft:leather", 6)])
    cutting(e, "butchercraft:sheep_hide", [Item.of("minecraft:leather", 6)])
    cutting(e, "butchercraft:goat_hide", [Item.of("minecraft:leather", 6)])
    create
        .crushing(
            ["4x minecraft:bone_meal", Item.of("minecraft:bone_meal", 4).withChance(0.25)],
            [
                [
                    "butchercraft:cow_skull_head_item",
                    "butchercraft:sheep_skull_head_item",
                    "butchercraft:pig_skull_head_item",
                    "butchercraft:goat_skull_head_item"
                ]
            ]
        )
        .id("createdelight:crushing/large_skull_head")
    create
        .crushing(
            ["3x minecraft:bone_meal", Item.of("minecraft:bone_meal", 2).withChance(0.25)],
            [["butchercraft:chicken_skull_head_item", "butchercraft:rabbit_skull_head_item"]]
        )
        .id("createdelight:crushing/small_skull_head")
    // 血肠混合料
    e.shapeless("8x butchercraft:blood_sausage_mix", [
        Ingredient.of("#forge:ground_meat/raw").withCount(6),
        "butchercraft:fat",
        "ratatouille:wheat_kernels",
        "butchercraft:blood_fluid_bottle"
    ]).id("butchercraft:blood_sausage_mix")

    create
        .mixing("8x butchercraft:blood_sausage_mix", [
            Ingredient.of("#forge:ground_meat/raw").withCount(6),
            Fluid.of("butchercraft:blood_fluid").withAmount(250),
            "butchercraft:fat",
            "ratatouille:wheat_kernels"
        ])
        .id("createdelight:mixing/blood_sausage_mix")
    // e.recipes.create.compacting(Fluid.of("ratatouille:mince_meat", 250), [
    //   "butchercraft:blood_sausage_mix",
    //   "#forge:salt",
    // ]);
})
