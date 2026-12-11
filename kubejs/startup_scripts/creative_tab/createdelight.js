// 物品栏分类
StartupEvents.modifyCreativeTab("createdelightcore:food", e => {
    //食物
    e.add([
        // 原材料
        "createdelight:corn_flour",
        "createdelight:butter",
        // 面团及其直接产物
        "createdelight:dry_yeast",
        "createdelight:oil_dough",
        "createdelight:wafer_dough",
        "createdelight:puff_pastry",
        "createdelight:board_noodles",
        "createdelight:vermicelli",
        // 未烤制的派
        "createdelight:raw_pie_crust",
        "createdelight:unbake_chorus_fruit_pie",
        "createdelight:unbake_apple_pie",
        "createdelight:unbake_sweet_berry_cheesecake",
        "createdelight:unbake_chocolate_pie",
        "createdelight:unbake_rose_hip_pie",
        "createdelight:unbake_lime_pie",
        "createdelight:unbake_pinenut_pie",
        "createdelight:unbake_cherry_cheese_pie",
        "createdelight:unbake_tarte_lune",
        "createdelight:unbake_spider_pie",
        "createdelight:unbake_sculk_tart",
        "createdelight:unbake_tectonic_cheesecake",
        "createdelight:unbake_water_pie",
        "createdelight:unbake_stargazy_pie",
        "createdelight:unbake_portobello_quiche",
        "createdelight:unbake_quiche_lorraine",
        "createdelight:unbake_pineapple_pie",
        "createdelight:unbake_durian_pie",
        // 曲奇面团
        "createdelight:persimmon_cookie_dough",
        "createdelight:lemon_cookie_dough",
        "createdelight:oatmeal_cookie_dough",
        "createdelight:green_tea_cookie_dough",
        "createdelight:cranberry_cookie_dough",
        "createdelight:bayberry_cookie_dough",
        "createdelight:chocolate_cookie_dough",
        "createdelight:honey_cookie_dough",
        "createdelight:sweet_berry_cookie_dough",
        "createdelight:lime_cookie_dough",
        "createdelight:chorus_cookie_dough",
        "createdelight:star_cookie_dough",
        "createdelight:herbal_cookie_dough",
        "createdelight:paw_cookie_dough",
        "createdelight:bat_cookie_dough",
        // 未烤制玛芬
        "createdelight:unbaked_red_velvet_cupcake",
        "createdelight:unbaked_mixed_berry_muffin",
        "createdelight:unbaked_chocolate_pumpkin_muffin",
        "createdelight:unbaked_blueberry_muffin",
        "createdelight:unbaked_cranberry_muffin",
        "createdelight:unbaked_monster_muffin",
        // 生食物
        "createdelight:raw_empanada",
        "createdelight:raw_calamari",
        "createdelight:raw_ghast_calamari",
        "createdelight:raw_potato_pancake",
        // 红丝绒蛋糕相关
        "createdelight:red_velvet_cake_mold_filled",
        "createdelight:red_velvet_cake_mold_baked",
        // 食物
        "createdelight:wrapped_fries_ghasta",
        "createdelight:oat_bread",
        "createdelight:ketchup_corn_dog",
        "createdelight:mayo_corn_dog",
        "createdelight:salami",
        "createdelight:deep_sea_sushi_roll_slice",
        "createdelight:fugu_roll",
        "createdelight:radgill_sushi",
        "createdelight:empty_riceball",
        "createdelight:yorkshire_pudding_and_beef",
        "createdelight:boiling_water_cabbage",
        "createdelight:braised_intestines_in_brown_sauce",
        "createdelight:empty_popsicle",
        "createdelight:enchanted_golden_lantern_fruit",
        "createdelight:enchanted_golden_carrot",
        "createdelight:enchanted_golden_lucuma"
    ])
})
StartupEvents.modifyCreativeTab("createdelightcore:misc", e => {
    e.add([
        // 矿物
        "createdelight:enriched_sky_stone_block",
        // 金属锭
        "createdelight:sky_copper_ingot",
        // 金属板
        "createdelight:forged_steel_ingot",
        "createdelight:forged_steel_sheet",
        "createdelight:steel_sheet",
        "createdelight:andesite_alloy_nugget",
        // 板材
        "createdelight:carbon_plate",
        // 粉碎粗金属
        "createdelight:crushed_raw_titanium",
        // 污浊粉末
        "createdelight:dirty_tin_dust",
        "createdelight:dirty_silver_dust",
        "createdelight:dirty_titanium_dust",
        // 洁净粉末
        "createdelight:tin_dust",
        "createdelight:silver_dust",
        "createdelight:titanium_dust",
        // 铀
        "createdelight:uranium_dust",
        "createdelight:enriched_uraniumdust",
        "createdelight:depleted_uranium_dust",
        //石墨粉
        "createdelight:carbon_dust",
        // 杂项
        "createdelight:mmd_diamond",
        "createdelight:phase_transition_iron",
        "createdelight:fuel_hotcream",
        "createdelight:blood_collection_device",
        "createdelight:needle",
        "createdelight:dread_upgrade_smithing_template",
        "createdelight:guncotton",
        "createdelight:graycotton_seed",
        // 构件
        "createdelight:magnetic_mechanism",
        //外壳
        "createdelight:iron_casing",
        "createdelight:space_casing",
        "createdelight:sky_steel_casing",
        // 杂项
        "createdelight:incomplete_paper",
        "createdelight:waste_paper",
        // 基因种子
        "createdelight:unfinished_leather",
        "createdelight:life_matter",
        "createdelight:quality_harvest_calibrator_tier_1",
        "createdelight:quality_harvest_calibrator_tier_2",
        "createdelight:quality_harvest_calibrator_tier_3",
        "createdelight:inferior_genetic_seed",
        "createdelight:normal_genetic_seed",
        "createdelight:refined_genetic_seed",
        "createdelight:pure_genetic_seed",
        "createdelight:flawless_genetic_seed",
        // 盔甲
        "createdelight:air_helmet",
        "createdelight:air_chestplate",
        "createdelight:air_leggings",
        "createdelight:air_boots"
    ])
})
StartupEvents.modifyCreativeTab("createdelightcore:fluid", e => {
    e.add([
        // 熔融液体
        "createdelight:fire_dragon_blood_bucket",
        "createdelight:ice_dragon_blood_bucket",
        "createdelight:lightning_dragon_blood_bucket",
        "createdelight:end_dragon_blood_bucket",
        // 工业大生产液体
        "createdelight:cryo_fuel_bucket",
        "createdelight:fuel_mixtures_bucket",
        "createdelight:sky_solution_bucket",
        "createdelight:spent_liquor_bucket",
        "createdelight:unfermented_paper_pulp_bucket",
        "createdelight:paper_pulp_bucket",
        "createdelight:light_crude_oil_bucket",
        "createdelight:ethylene_fluid_bucket",
        "createdelight:lubricating_oil_bucket",
        "createdelight:ice_lubricating_oil_bucket",
        // 气体桶
        "createdelight:radon_bucket",
        // 食物相关流体
        "createdelight:cake_batter_bucket",
        "createdelight:blaze_cake_batter_bucket",
        "createdelight:frost_cake_batter_bucket",
        "createdelight:experience_cake_batter_bucket",
        "createdelight:red_velvet_cake_batter_bucket",
        "createdelight:egg_yolk_bucket",
        "createdelight:egg_tart_fluid_bucket",
        "createdelight:artificial_egg_yolk_bucket",
        "createdelight:soya_milk_bucket",
        "createdelight:nut_milk_bucket",
        "createdelight:vinegar_bucket",
        "createdelight:yeast_bucket",
        "createdelight:radpop_fluid_bucket",
        "createdelight:green_soylent_bucket",
        // 特殊流体
        "createdelight:malice_solution_bucket"
    ])
})
StartupEvents.registry("creative_mode_tab", e => {
    e.create("createdelight:machine")
        .translationKey("itemGroup.createdelight.machine")
        .icon(() => Item.of("createdelight:centrifuge_rotor"))
        .content(() => [
            "mbd2:mbd_gadgets",
            "createdelight:andesite_structure_component",
            "createdelight:copper_fluid_component",
            "createdelight:brass_control_component",
            "createdelight:kinetic_transmission_component",
            "createdelight:sealed_joint_component",
            "createdelight:logic_component",
            "createdelight:order_deliverer_item",
            "createdelight:order_reputation_certificate",
            "createdelight:quality_absorber",
            "createdelight:life_matter_extractor",
            "createdelight:order",
            "createdelight:unopened_order",
            Item.of("createdelight:order_seal", { OrderSeal: "human" }),
            Item.of("createdelight:order_seal", { OrderSeal: "elven" }),
            Item.of("createdelight:order_seal", { OrderSeal: "dwarven" }),
            Item.of("createdelight:order_seal", { OrderSeal: "monster" }),
            Item.of("createdelight:order_seal", { OrderSeal: "drink" }),
            Item.of("createdelight:order_seal", { OrderSeal: "dessert" }),
            Item.of("createdelight:order_seal", { OrderSeal: "staple" }),
            Item.of("createdelight:order_seal", { OrderSeal: "feast" }),
            Item.of("createdelight:order_clause", { OrderClause: "newcomer" }),
            Item.of("createdelight:order_clause", { OrderClause: "small_trial" }),
            Item.of("createdelight:order_clause", { OrderClause: "lenient_acceptance" }),
            Item.of("createdelight:order_clause", { OrderClause: "specialty_supply" }),
            Item.of("createdelight:order_clause", { OrderClause: "banquet_assortment" }),
            Item.of("createdelight:order_clause", { OrderClause: "small_premium" }),
            Item.of("createdelight:order_clause", { OrderClause: "bulk_purchase" }),
            Item.of("createdelight:order_clause", { OrderClause: "quality_inspection" }),
            Item.of("createdelight:order_clause", { OrderClause: "reputation_priority" }),
            Item.of("createdelight:order_clause", { OrderClause: "cash_settlement" }),
            Item.of("createdelight:order_clause", { OrderClause: "urgent_delivery" })
        ])
})
