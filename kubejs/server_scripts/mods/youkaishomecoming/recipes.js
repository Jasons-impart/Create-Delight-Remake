ServerEvents.recipes(e => {
    const { create, farmersdelight, youkaishomecoming, kubejs, ratatouille, farmersrespite, createdieselgenerators } =
        e.recipes
    create.compacting("supplementaries:ash", "create:limestone").heated().id("createdelight:compacting/ash")
    remove_recipes_output(e, [
        "youkaishomecoming:tofu",
        "youkaishomecoming:green_coffee_bean",
        "youkaishomecoming:coffee_beans",
        "youkaishomecoming:ice_cube",
        "youkaishomecoming:kettle",
        "youkaishomecoming:red_grape_crate",
        "youkaishomecoming:black_grape_crate",
        "youkaishomecoming:white_grape_crate",
        "youkaishomecoming:red_grape_seeds",
        "youkaishomecoming:black_grape_seeds",
        "youkaishomecoming:white_grape_seeds",
        "youkaishomecoming:red_grape",
        "youkaishomecoming:black_grape",
        "youkaishomecoming:white_grape"
    ])
    remove_recipes_input(e, [
        "youkaishomecoming:red_grape_crate",
        "youkaishomecoming:black_grape_crate",
        "youkaishomecoming:white_grape_crate",
        "youkaishomecoming:red_grape_seeds",
        "youkaishomecoming:black_grape_seeds",
        "youkaishomecoming:white_grape_seeds",
        "youkaishomecoming:red_grape",
        "youkaishomecoming:black_grape",
        "youkaishomecoming:white_grape"
    ])
    remove_recipes_id(e, [
        "youkaishomecoming:redbean_bag",
        "youkaishomecoming:coffee_bean_bag",
        "youkaishomecoming:oily_bean_curd_from_tofu_campfire",
        "youkaishomecoming:oily_bean_curd_from_tofu_smelting",
        "youkaishomecoming:oily_bean_curd_from_tofu_smoking",
        "youkaishomecoming:iron_ingot_from_can_smelting",
        "youkaishomecoming:pods_cutting",
        "youkaishomecoming:red_velvet_cake",
        "youkaishomecoming:emptying/blood_bottle_emptying",
        "youkaishomecoming:mandrake_root_cutting",
        "youkaishomecoming:raw_lamprey_cutting",
        "youkaishomecoming:red_velvet_cake_slice",
        "youkaishomecoming:clay_saucer_from_clay_ball_stonecutting",
        "youkaishomecoming:redbean_from_redbean_bag",
        "youkaishomecoming:copper_tank_from_copper_block_stonecutting",
        "youkaishomecoming:copper_faucet_from_copper_ingot_stonecutting",
        "youkaishomecoming:cucumber_crate",
        "youkaishomecoming:cucumber_seeds_from_cucumber_crate",
        "youkaishomecoming:cucumber_from_cucumber_crate",
        "youkaishomecoming:cucumber_seeds",
        "youkaishomecoming:green_tea_bag",
        "youkaishomecoming:green_tea_leaves_from_green_tea_bag",
        "youkaishomecoming:oolong_tea_bag",
        "youkaishomecoming:oolong_tea_leaves_from_oolong_tea_bag",
        "youkaishomecoming:black_tea_bag",
        "youkaishomecoming:black_tea_leaves_from_black_tea_bag",
        "youkaishomecoming:dark_tea_bag",
        "youkaishomecoming:dark_tea_leaves_from_dark_tea_bag",
        "youkaishomecoming:mayonnaise_bottle",
        "youkaishomecoming:butter",
        "youkaishomecoming:coffee_powder",
        "youkaishomecoming:straw_from_wheat_drying",
        "youkaishomecoming:doughnut",
        "youkaishomecoming:sake_bottle_from_glass_stonecutting",
        "youkaishomecoming:white_grape_juice",
        "youkaishomecoming:black_grape_juice",
        "youkaishomecoming:red_grape_juice",
        "youkaishomecoming:white_wine",
        "youkaishomecoming:red_wine",
        "youkaishomecoming:van_allen",
        "youkaishomecoming:burgundy",
        "youkaishomecoming:champagne",
        "youkaishomecoming:filling/white_wine",
        "youkaishomecoming:filling/red_wine",
        "youkaishomecoming:filling/van_allen",
        "youkaishomecoming:filling/burgundy",
        "youkaishomecoming:filling/champagne",
        "youkaishomecoming:filling/white_wine_bottle",
        "youkaishomecoming:filling/red_wine_bottle",
        "youkaishomecoming:filling/van_allen_bottle",
        "youkaishomecoming:filling/burgundy_bottle",
        "youkaishomecoming:filling/champagne_bottle",
        "youkaishomecoming:emptying/white_wine_emptying",
        "youkaishomecoming:emptying/red_wine_emptying",
        "youkaishomecoming:emptying/van_allen_emptying",
        "youkaishomecoming:emptying/burgundy_emptying",
        "youkaishomecoming:emptying/champagne_emptying",
        "youkaishomecoming:emptying/white_wine_bottle_emptying",
        "youkaishomecoming:emptying/red_wine_bottle_emptying",
        "youkaishomecoming:emptying/van_allen_bottle_emptying",
        "youkaishomecoming:emptying/burgundy_bottle_emptying",
        "youkaishomecoming:emptying/champagne_bottle_emptying",
        "youkaishomecoming:emptying/cornflower_tea_emptying",
        "youkaishomecoming:emptying/genmai_tea_emptying",
        "youkaishomecoming:emptying/green_water_emptying",
        "youkaishomecoming:emptying/saidi_tea_emptying",
        "youkaishomecoming:emptying/sakura_honey_tea_emptying",
        "youkaishomecoming:emptying/scarlet_tea_emptying",
        "youkaishomecoming:emptying/tea_mocha_emptying",
        "youkaishomecoming:emptying/white_tea_emptying",
        "youkaishomecoming:pork_rice_ball",
        "youkaishomecoming:shaved_ice_over_rice",
        "farmersdelight:cutting/cooked_crab",
        "youkaishomecoming:crab_meat",
        "farmersdelight:cutting/cooked_crab_using_deployer",
        "youkaishomecoming:crab_meat_using_deployer",
        "youkaishomecoming:yellow_tea_bag",
        "youkaishomecoming:yellow_tea_leaves_from_yellow_tea_bag",
        "youkaishomecoming:yellow_tea_leaves_from_green_tea_leaves_drying"
    ])
    remove_recipes_type(e, ["youkaishomecoming:moka_pot", "youkaishomecoming:kettle"])
    e.replaceInput({ id: "youkaishomecoming:imitation_crab" }, "minecraft:wheat", "bakeries:flour")
    e.replaceInput({ id: "youkaishomecoming:imitation_crab" }, "#forge:raw_fishes/cod", "#forge:raw_fishes")
    e.replaceInput(
        { mod: "youkaishomecoming", not: "youkaishomecoming:imitation_crab" },
        "minecraft:wheat",
        "farmersdelight:rice"
    )
    e.replaceInput({ mod: "youkaishomecoming" }, "minecraft:cocoa_beans", "create:bar_of_chocolate")
    e.replaceInput({ id: "youkaishomecoming:apaki" }, "minecraft:pink_petals", "neapolitan:dried_vanilla_pods")
    e.replaceInput({ id: "youkaishomecoming:avgolemono" }, "minecraft:glow_berries", "#forge:fruits/lemon")
    e.replaceInput(
        { output: ["youkaishomecoming:blazing_red_curry", "youkaishomecoming:mapo_tofu"] },
        "minecraft:blaze_powder",
        "#mynethersdelight:hot_spice"
    )
    e.replaceInput(
        { output: ["youkaishomecoming:flesh_chocolate_mousse", "youkaishomecoming:scarlet_devil_cake"] },
        "minecraft:wheat",
        "create:dough"
    )
    e.replaceInput(
        { output: ["youkaishomecoming:sakura_mochi", "youkaishomecoming:seven_colored_yokan"] },
        "minecraft:cherry_leaves",
        "trailandtales_delight:cherry_petal"
    )
    e.replaceInput({ id: "youkaishomecoming:longevity_noodles" }, "#forge:pasta", "createdelight:vermicelli")

    // 烤箱批量烤制
    ratatouille
        .baking("youkaishomecoming:white_tea_leaves", "youkaishomecoming:tea_leaves")
        .processingTime(200)
        .id("createdelight:baking/white_tea_leaves_from_tea_leaves_drying")
    ratatouille
        .baking("youkaishomecoming:raisin", "#forge:fruits/grape")
        .processingTime(200)
        .id("createdelight:baking/raisin_from_fruits_grape_drying")
    ratatouille
        .baking("minecraft:dried_kelp", "minecraft:kelp")
        .processingTime(200)
        .id("createdelight:baking/dried_kelp_from_kelp_drying")
    ratatouille
        .baking("youkaishomecoming:dried_mandrake_flower", "youkaishomecoming:mandrake_flower")
        .processingTime(200)
        .id("createdelight:baking/dried_mandrake_flower_from_mandrake_flower_drying")
    ratatouille
        .baking("minecraft:dead_bush", "#minecraft:saplings")
        .processingTime(200)
        .id("createdelight:baking/dead_bush_from_saplings_drying")

    //饭团
    kubejs
        .shapeless("2x youkaishomecoming:onigili", [
            "minecraft:dried_kelp",
            "2x createdelight:empty_riceball",
            "#forge:vegetables"
        ])
        .id("createdelight:onigili")
    farmersdelight
        .cooking(
            ["createdelight:empty_riceball", "createdelight:empty_riceball", "#forge:meat/processed/raw/pork"],
            "2x youkaishomecoming:pork_rice_ball",
            1.0,
            200
        )
        .id("createdelight:pork_rice_ball")
    //豆浆
    create
        .compacting(Fluid.of("createdelight:soya_milk", 250), [Fluid.water(100), "youkaishomecoming:soybean"])
        .heated()
        .id("createdelight:compacting/soya_milk")
    youkaishomecoming
        .drying_rack("trailandtales_delight:dried_cherry_petal", "trailandtales_delight:cherry_petal")
        .id("createdelight:dried_cherry_petal_drying")
    ratatouille
        .baking("trailandtales_delight:dried_cherry_petal", "trailandtales_delight:cherry_petal")
        .processingTime(200)
        .id("createdelight:baking/dried_cherry_petal")
    create.pressing("youkaishomecoming:clay_saucer", "minecraft:clay_ball").id("createdelight:pressing/clay_saucer")

    create
        .sequenced_assembly("youkaishomecoming:red_velvet_cake", "bakeries:red_velvet_cake_base", [
            create.filling("bakeries:red_velvet_cake_base", ["bakeries:red_velvet_cake_base", Fluid.of("milk", 1000)]),
            create.deploying("bakeries:red_velvet_cake_base", [
                "bakeries:red_velvet_cake_base",
                "youkaishomecoming:flesh"
            ])
        ])
        .loops(1)
        .transitionalItem("bakeries:red_velvet_cake_base")
        .id("createdelight:sequenced_assembly/red_velvet_cake")
    threshing(e, "youkaishomecoming:pods", [
        "2x youkaishomecoming:soybean",
        Item.of("2x youkaishomecoming:soybean").withChance(0.5),
        "createaddition:biomass"
    ])
    farmersdelight
        .cooking(
            ["youkaishomecoming:soybean", "youkaishomecoming:soybean", "#forge:salt"],
            "youkaishomecoming:tofu",
            1.0,
            200
        )
        .id("createdelight:tofu")
    create
        .mixing("youkaishomecoming:tofu", [
            Fluid.of("createdelight:soya_milk", 250),
            Fluid.of("bakeries:salt_water", 10)
        ])
        .id("createdelight:compacting/tofu")
    cutting(e, "youkaishomecoming:mandrake_root", "youkaishomecoming:stripped_mandrake_root")
    cutting(e, "youkaishomecoming:raw_lamprey", [
        "2x youkaishomecoming:raw_lamprey_fillet",
        "crabbersdelight:fish_bones"
    ])
    cutting(e, "youkaishomecoming:red_velvet_cake", "7x youkaishomecoming:red_velvet_cake_slice")

    remove_recipes_id(
        e,
        global.CDYoukaiDrinks.map(drink => drink.item)
    )
    global.CDYoukaiDrinks.forEach(drink => {
        add_tavern_barrel_batch(e, drink.item, drink.container, drink.barrel)
    })
    create
        .mixing(Fluid.of("createdelight:scarlet_mist_wort", 1000), [
            Fluid.of("butchercraft:blood_fluid", 1000),
            "2x minecraft:rose_bush",
            "minecraft:poppy",
            "2x youkaishomecoming:red_circle_danmaku"
        ])
        .processingTime(80)
        .id("createdelight:alcohol_preparation/scarlet_mist_wort")

    youkaishomecoming
        .simple_fermentation(
            ["#forge:mushrooms", "#forge:flour", "minecraft:sugar"],
            Fluid.of("minecraft:water", 250),
            Fluid.of("createdelight:yeast", 250),
            [],
            2400
        )
        .id("createdelight:simple_fermentation/yeast")
    // 与森罗酒桶、东北乐事大缸统一制醋比例：每 250 mB 醋需 1 份主料（粮食或淇酒）+ 1 份干酵母。
    const vinegarGrainInputs = [
        "#createdelight:vinegar_grains",
        "#createdelight:vinegar_grains",
        "#createdelight:vinegar_grains",
        "#createdelight:vinegar_grains",
        "createdelight:dry_yeast",
        "createdelight:dry_yeast",
        "createdelight:dry_yeast",
        "createdelight:dry_yeast",
        Fluid.water(1000)
    ]
    createdieselgenerators
        .basin_fermenting([Fluid.of("createdelight:vinegar", 1000)], vinegarGrainInputs)
        .processingTime(1200)
        .id("createdelight:basin_fermenting/vinegar_from_grains")
    createdieselgenerators
        .bulk_fermenting([Fluid.of("createdelight:vinegar", 1000)], vinegarGrainInputs)
        .processingTime(600)
        .id("createdelight:bulk_fermenting/vinegar_from_grains")

    const vinegarMioInputs = [
        "createdelight:dry_yeast",
        "createdelight:dry_yeast",
        "createdelight:dry_yeast",
        "createdelight:dry_yeast",
        Fluid.of("youkaishomecoming:mio", 1000)
    ]
    createdieselgenerators
        .basin_fermenting([Fluid.of("createdelight:vinegar", 1000)], vinegarMioInputs)
        .processingTime(600)
        .id("createdelight:basin_fermenting/vinegar_from_mio")
    createdieselgenerators
        .bulk_fermenting([Fluid.of("createdelight:vinegar", 1000)], vinegarMioInputs)
        .processingTime(300)
        .id("createdelight:bulk_fermenting/vinegar_from_mio")
    create.milling("youkaishomecoming:matcha", "#forge:tea_leaves/green").id("createdelight:milling/matcha")

    fermenting(
        e,
        [Fluid.of("northeast_china_delight:soy_sauce", 1000)],
        [
            "youkaishomecoming:soybean",
            "youkaishomecoming:soybean",
            "youkaishomecoming:soybean",
            "youkaishomecoming:soybean",
            Fluid.water(1000)
        ],
        1800
    )

    //咖啡调配
    create
        .filling("youkaishomecoming:americano", ["youkaishomecoming:espresso", Fluid.water(250)])
        .id("createdelight:filling/americano")

    create
        .deploying("youkaishomecoming:ristretto", ["youkaishomecoming:espresso", "createcafe:coffee_grounds"])
        .id("createdelight:deploying/ristretto")
    create
        .filling("youkaishomecoming:latte", ["youkaishomecoming:espresso", FluidIngredients("forge:milk", 250)])
        .id("createdelight:filling/latte")

    create
        .filling("youkaishomecoming:con_panna", ["youkaishomecoming:ristretto", Fluid.of("cosmopolitan:cream", 250)])
        .id("createdelight:filling/con_panna")
    create
        .filling("youkaishomecoming:macchiato", ["youkaishomecoming:espresso", Fluid.of("cosmopolitan:cream", 250)])
        .id("createdelight:filling/macchiato")
    create
        .filling("youkaishomecoming:cappuccino", ["youkaishomecoming:latte", Fluid.of("cosmopolitan:cream", 250)])
        .id("createdelight:filling/cappuccino")
    create
        .deploying("youkaishomecoming:mocha", ["youkaishomecoming:latte", "ratatouille:cocoa_powder"])
        .id("createdelight:filling/mocha")

    let coffee_list = [
        "espresso",
        "americano",
        "ristretto",
        "latte",
        "affogato",
        "con_panna",
        "cappuccino",
        "macchiato",
        "mocha"
    ]
    coffee_list.forEach(coffee => {
        create
            .filling(`youkaishomecoming:${coffee}`, [
                "minecraft:glass_bottle",
                Fluid.of(`createdelight:${coffee}_fluid`, 250)
            ])
            .id(`createdelight:filling/${coffee}_from_fluid`)
        create
            .emptying(
                ["minecraft:glass_bottle", Fluid.of(`createdelight:${coffee}_fluid`, 250)],
                `youkaishomecoming:${coffee}`
            )
            .id(`createdelight:emptying/${coffee}_fluid_from_bottle`)
    })
    let tea_list = [
        "scarlet_tea",
        "lemon_black_tea",
        "tea_mocha",
        "saidi_tea",
        "white_tea",
        "cornflower_tea",
        "sakura_honey_tea",
        "genmai_tea",
        "green_water"
    ]
    tea_list.forEach(tea => {
        create
            .filling(`youkaishomecoming:${tea}`, ["minecraft:glass_bottle", Fluid.of(`createdelight:${tea}`, 250)])
            .id(`createdelight:filling/${tea}`)
        create
            .emptying(["minecraft:glass_bottle", Fluid.of(`createdelight:${tea}`, 250)], `youkaishomecoming:${tea}`)
            .id(`createdelight:emptying/${tea}`)
    })

    pouring(e, Item.of("minecraft:potion", '{Potion:"minecraft:water"}').strongNBT(), "minecraft:water")
    brewingAndPouring(
        e,
        "minecraft:water",
        ["createcafe:coffee_grounds", "createcafe:coffee_grounds"],
        "createdelight:espresso_fluid",
        "youkaishomecoming:espresso"
    )
    brewingAndPouring(
        e,
        "minecraft:water",
        ["createcafe:coffee_grounds"],
        "createdelight:americano_fluid",
        "youkaishomecoming:americano"
    )
    brewingAndPouring(
        e,
        "createdelight:espresso_fluid",
        ["createcafe:coffee_grounds"],
        "createdelight:ristretto_fluid",
        "youkaishomecoming:ristretto"
    )
    brewingAndPouring(
        e,
        "createdelight:espresso_fluid",
        ["#forge:milk/milk_bottle"],
        "createdelight:latte_fluid",
        "youkaishomecoming:latte"
    )
    brewingAndPouring(
        e,
        "createdelight:espresso_fluid",
        ["alexscaves:vanilla_ice_cream_scoop", "#forge:ice_cubes"],
        "createdelight:affogato_fluid",
        "youkaishomecoming:affogato"
    )
    brewingAndPouring(
        e,
        "createdelight:espresso_fluid",
        ["#forge:cream", "createcafe:coffee_grounds"],
        "createdelight:con_panna_fluid",
        "youkaishomecoming:con_panna"
    )
    brewingAndPouring(
        e,
        "createdelight:espresso_fluid",
        ["ratatouille:cocoa_powder", "#forge:milk/milk_bottle"],
        "createdelight:mocha_fluid",
        "youkaishomecoming:mocha"
    )
    brewingAndPouring(
        e,
        "createdelight:espresso_fluid",
        ["#forge:cream", "#forge:milk/milk_bottle"],
        "createdelight:cappuccino_fluid",
        "youkaishomecoming:cappuccino"
    )
    brewingAndPouring(
        e,
        "createdelight:espresso_fluid",
        ["#forge:cream"],
        "createdelight:macchiato_fluid",
        "youkaishomecoming:macchiato"
    )
    brewingAndPouring(
        e,
        "butchercraft:blood_fluid",
        ["farmersrespite:black_tea_leaves"],
        "createdelight:scarlet_tea",
        "youkaishomecoming:scarlet_tea"
    )
    brewingAndPouring(
        e,
        "farmersrespite:black_tea",
        ["fruitsdelight:lemon_slice", "minecraft:sugar"],
        "createdelight:lemon_black_tea",
        "youkaishomecoming:lemon_black_tea"
    )
    brewingAndPouring(
        e,
        "farmersrespite:black_tea",
        ["ratatouille:cocoa_powder", "#forge:milk/milk_bottle"],
        "createdelight:tea_mocha",
        "youkaishomecoming:tea_mocha"
    )
    brewingAndPouring(
        e,
        "farmersrespite:black_tea",
        ["minecraft:sugar", "minecraft:sugar"],
        "createdelight:saidi_tea",
        "youkaishomecoming:saidi_tea"
    )
    brewingAndPouring(
        e,
        "minecraft:water",
        ["minecraft:cornflower", "minecraft:cornflower"],
        "createdelight:cornflower_tea",
        "youkaishomecoming:cornflower_tea"
    )
    brewingAndPouring(
        e,
        "minecraft:water",
        ["trailandtales_delight:dried_cherry_petal", "minecraft:honey_bottle"],
        "createdelight:sakura_honey_tea",
        "youkaishomecoming:sakura_honey_tea"
    )
    brewingAndPouring(
        e,
        "farmersrespite:green_tea",
        ["#forge:crops/rice", "#forge:crops/rice"],
        "createdelight:genmai_tea",
        "youkaishomecoming:genmai_tea"
    )
    brewingAndPouring(
        e,
        "minecraft:water",
        ["#forge:salad_ingredients/cabbage", "#forge:salad_ingredients/cabbage"],
        "createdelight:green_water",
        "youkaishomecoming:green_water"
    )
    brewingAndPouring(
        e,
        "minecraft:water",
        ["youkaishomecoming:white_tea_leaves", "youkaishomecoming:white_tea_leaves"],
        "createdelight:white_tea",
        "youkaishomecoming:white_tea"
    )
    farmersrespite
        .brewing(
            { fluid: "minecraft:water", count: 1000 },
            ["#forge:cream", "createcafe:coffee_grounds"],
            { fluid: "createdelight:macchiato_fluid", count: 1000 },
            200,
            0.35
        )
        .id("createdelight:brewing/macchiato_fluid_from_water")
    // pouring(e, "youkaishomecoming:espresso", "createdelight:espresso_fluid")
    // pouring(e, "youkaishomecoming:americano", "createdelight:americano_fluid")
    // pouring(e, "youkaishomecoming:ristretto", "createdelight:ristretto_fluid")
    // brewing_2(e, "minecraft:water", ["#forge:milk/milk_bottle", "createcafe:coffee_grounds"], "createdelight:latte_fluid", "youkaishomecoming:latte")
    // pouring(e, "youkaishomecoming:latte", "createdelight:latte_fluid")
    // pouring(e, "youkaishomecoming:affogato", "createdelight:affogato_fluid")
    // pouring(e, "youkaishomecoming:con_panna", "createdelight:con_panna_fluid")
    // pouring(e, "youkaishomecoming:mocha", "createdelight:mocha_fluid")
    // pouring(e, "youkaishomecoming:cappuccino", "createdelight:cappuccino_fluid")
    // pouring(e, "youkaishomecoming:macchiato", "createdelight:macchiato_fluid")
    create
        .mixing(Fluid.of("createdelight:scarlet_tea", 1000), [
            Fluid.of("butchercraft:blood_fluid", 1000),
            "farmersrespite:black_tea_leaves"
        ])
        .id("createdelight:mixing/scarlet_tea")
    create
        .mixing(Fluid.of("createdelight:lemon_black_tea", 1000), [
            Fluid.of("farmersrespite:black_tea", 1000),
            "fruitsdelight:lemon_slice",
            "minecraft:sugar"
        ])
        .id("createdelight:mixing/lemon_black_tea")
    create
        .mixing(Fluid.of("createdelight:saidi_tea", 1000), [
            Fluid.of("farmersrespite:black_tea", 1000),
            "minecraft:sugar",
            "minecraft:sugar"
        ])
        .id("createdelight:mixing/saidi_tea")
    create
        .mixing(Fluid.of("createdelight:cornflower_tea", 500), [
            Fluid.of("minecraft:water", 500),
            "minecraft:cornflower"
        ])
        .id("createdelight:mixing/cornflower_tea")
    create
        .mixing(Fluid.of("createdelight:sakura_honey_tea", 500), [
            Fluid.of("minecraft:water", 500),
            Fluid.of("create:honey", 250),
            "trailandtales_delight:dried_cherry_petal"
        ])
        .id("createdelight:mixing/sakura_honey_tea")
    create
        .mixing(Fluid.of("createdelight:genmai_tea", 500), [
            Fluid.of("farmersrespite:green_tea", 500),
            "#forge:crops/rice"
        ])
        .id("createdelight:mixing/genmai_tea")
    create
        .mixing(Fluid.of("createdelight:green_water", 500), [
            Fluid.of("minecraft:water", 500),
            "#forge:salad_ingredients/cabbage"
        ])
        .id("createdelight:mixing/green_water")
    create
        .mixing(Fluid.of("createdelight:white_tea", 500), [
            Fluid.of("minecraft:water", 500),
            "youkaishomecoming:white_tea_leaves"
        ])
        .id("createdelight:mixing/white_tea")
    create
        .mixing(Fluid.of("createdelight:espresso_fluid", 1000), [
            Fluid.of("createdelight:americano_fluid", 1000),
            "createcafe:coffee_grounds"
        ])
        .heated()
        .id("createdelight:mixing/espresso_fluid")
    create
        .crushing(
            ["3x youkaishomecoming:ice_cube", Item.of("3x youkaishomecoming:ice_cube").withChance(0.25)],
            "minecraft:ice"
        )
        .id("createdelight:crushing/compat/neapolitan/ice")
    create
        .compacting("youkaishomecoming:tamagoyaki", [
            Fluid.of("createdelight:egg_yolk", 500),
            FluidIngredients("forge:milk", 250),
            "minecraft:sugar"
        ])
        .heated()
        .id("createdelight:compacting/tamagoyaki")
    kubejs
        .shapeless("youkaishomecoming:shaved_ice_over_rice", [
            "minecraft:glass_bottle",
            "youkaishomecoming:ice_cube",
            "#forge:crops/rice",
            "createdelight:adzuki_beans_seed",
            "farmersdelight:cod_roll"
        ])
        .id("createdelight:shapeless/shaved_ice_over_rice")
    {
        let iner = "minecraft:glass_bottle"
        create
            .sequenced_assembly("youkaishomecoming:shaved_ice_over_rice", iner, [
                create.deploying(iner, [iner, "#forge:crops/rice"]),
                create.deploying(iner, [iner, "createdelight:adzuki_beans_seed"]),
                create.deploying(iner, [iner, "farmersdelight:cod_roll"]),
                create.deploying(iner, [iner, "youkaishomecoming:ice_cube"])
            ])
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:sequenced_assembly/shaved_ice_over_rice")
    }

    cutting(e, "youkaishomecoming:steamed_crab", ["4x crabbersdelight:crab_legs", "youkaishomecoming:crab_meat"])

    // 晾肉架配方（原为 kubejs/data/youkaishomecoming/recipes/ 下的数据包配方）
    youkaishomecoming.drying_rack("brewinandchewin:jerky", "#forge:meat/raw", 9600).id("youkaishomecoming:jerky_drying")
    // 切割配方
    farmersdelight
        .cutting("vintagedelight:cucumber_noodles", "#forge:tools/knives", ["2x youkaishomecoming:cucumber_slice"])
        .id("youkaishomecoming:cucumber_cutting")
    farmersdelight
        .cutting("minecraft:salmon_bucket", "#forge:tools/knives", [
            "minecraft:water_bucket",
            "2x farmersdelight:salmon_slice",
            "minecraft:bone_meal",
            Item.of("oceanic_delight:salmon_eggs").withChance(0.5)
        ])
        .id("youkaishomecoming:roe")
})
