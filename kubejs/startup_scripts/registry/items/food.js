function registerCDNoodlesAndSushi(e) {
    // 土豆加牛肉
    e.create("createdelight:potato_stew_beef", "create:sequenced_assembly")
        .food(food => {
            food.hunger(7)
                .saturation(0.6)
                .meat()
        })
        .translationKey("item.createdelight.potato_stew_beef")
    // 河豚寿司
    e.create("createdelight:fugu_roll")
        .food(food => {
            food.hunger(7)
                .saturation(1)
        })
        .translationKey("item.createdelight.fugu_roll")
    //辐鳃鱼寿司
    e.create("createdelight:radgill_sushi")
        .texture("cavedelight:item/radgill_roll")
        .food(food => {
            food.hunger(7)
                .saturation(0.5)
                .effect("alexscaves:irradiated", 1200, 2, 1.0)
                .effect("minecraft:saturation", 1200, 0, 1.0)
        })
        .translationKey("item.createdelight.radgill_sushi")
    // 深海寿司卷切片
    e.create("createdelight:deep_sea_sushi_roll_slice")
        .food(food => {
            food.hunger(7)
                .saturation(1)
                .effect("alexscaves:deepsight", 1200, 0, 1.0)
        })
        .translationKey("item.createdelight.deep_sea_sushi_roll_slice")
    // 注册挂面
    e.create("createdelight:vermicelli")
        .translationKey("item.createdelight.vermicelli")
}

function registerCDPreparedFoods(e) {
    // 板面
    e.create("createdelight:board_noodles")
        .translationKey("item.createdelight.board_noodles")
    // 老冰棍
    e.create("createdelight:empty_popsicle")
        .translationKey("item.createdelight.empty_popsicle")
        .food(food => {
            food.hunger(2)
                .saturation(0.25)
                .fastToEat()
        })
    // 鱿鱼圈
    e.create("createdelight:raw_calamari")
        .translationKey("item.createdelight.raw_calamari")
        .food(food => {
            food.hunger(1)
                .saturation(1)
        })
    //生恶魂圈
    e.create("createdelight:raw_ghast_calamari")
        .translationKey("item.createdelight.raw_ghast_calamari")
        .food(food => {
            food.hunger(1)
                .saturation(1)
        })
    // 生潘恩达炸饺
    e.create("createdelight:raw_empanada")
        .translationKey("item.createdelight.raw_empanada")
        .food(food => {
            food.hunger(4)
                .saturation(0.25)
        })
    // 燕麦面包
    e.create("createdelight:oat_bread")
        .translationKey("item.createdelight.oat_bread")
        .food(food => {
            food.hunger(5)
                .saturation(0.5)
                .effect("minecraft:regeneration", 60, 1, 1.0)
        })
    // 玉米粉
    e.create("createdelight:corn_flour")
        .translationKey("item.createdelight.corn_flour")
    // 腊肠
    e.create("createdelight:salami")
        .translationKey("item.createdelight.salami")
        .food(food => {
            food.hunger(6)
                .saturation(0.7)
                .effect("farmersdelight:nourishment", 600, 1, 1.0)
        })
    // 生土豆饼
    e.create("createdelight:raw_potato_pancake")
        .translationKey("item.createdelight.raw_potato_pancake")
        .food(food => {
            food.hunger(2)
                .saturation(0.5)
        })
    // 威化面团
    e.create("createdelight:wafer_dough")
        .translationKey("item.createdelight.wafer_dough")
    // 九转大肠
    e.create("createdelight:braised_intestines_in_brown_sauce")
        .rarity("epic")
        .maxStackSize(16)
        .food(f => {
            f.hunger(20)
                .saturation(1)
                .effect("farmersdelight:nourishment", 6000, 0, 1.0)
                .eaten(ea => {
                    ea.server.scheduleInTicks(1, func => {
                        if (!ea.player.isCreative()) {
                            if (!ea.player.getInventory().add('minecraft:bowl')) {
                                ea.player.drop('minecraft:bowl', false)
                            }
                        }
                    })
                })
        })
        .translationKey("item.createdelight.braised_intestines_in_brown_sauce")
    //清水白菜
    e.create("createdelight:boiling_water_cabbage")
        .rarity("uncommon")
        .unstackable()
        .food(food => {
            food.hunger(8)
                .saturation(0.6)
                .effect("minecraft:resistance", 400, 1, 0.5)
                .effect("farmersdelight:nourishment", 3000, 0, 1.0)
                .eaten(ea => {
                    ea.server.scheduleInTicks(1, func => {
                        if (!ea.player.isCreative()) {
                            if (!ea.player.getInventory().add('minecraft:bowl')) {
                                ea.player.drop('minecraft:bowl', false)
                            }
                        }
                    })
                })
        })
        .translationKey("item.createdelight.boiling_water_cabbage")
    // 玉米热狗相关
    e.create("createdelight:mayo_corn_dog")
        .food(food => {
            food.hunger(8)
                .saturation(0.6)
                .effect("minecraft:resistance", 200, 0, 1.0)
        })
        .translationKey("item.createdelight.mayo_corn_dog")
    e.create("createdelight:ketchup_corn_dog")
        .food(food => {
            food.hunger(8)
                .saturation(0.6)
                .effect("minecraft:fire_resistance", 200, 0, 1.0)
        })
        .translationKey("item.createdelight.ketchup_corn_dog")
    //空饭团
    e.create("createdelight:empty_riceball")
        .food(food => {
            food.hunger(4)
                .saturation(0.6)
        })
        .translationKey("item.createdelight.empty_riceball")
    //纸包炸恶魂意面
    e.create("createdelight:wrapped_fries_ghasta")
        .food(f => {
            f.hunger(8)
                .saturation(0.6)
                .eaten(ea => {
                    ea.server.scheduleInTicks(1, func => {
                        if (!ea.player.isCreative()) {
                            if (!ea.player.getInventory().add('create_bic_bit:dirty_paper')) {
                                ea.player.drop('create_bic_bit:dirty_paper', false)
                            }
                        }
                    })
                })
        })
        .translationKey("item.createdelight.wrapped_fries_ghasta")
    //附魔金灯笼果
    e.create("createdelight:enchanted_golden_lantern_fruit")
        .texture("trailandtales_delight:item/golden_lantern_fruit")
        .rarity("epic")
        .food(f => {
            f.hunger(4)
                .saturation(1.5)
                .effect("minecraft:fire_resistance", 6000, 0, 1.0)
                .effect("minecraft:absorption", 3600, 3, 1.0)
                .effect("minecraft:regeneration", 400, 2, 1.0)
                .effect("minecraft:resistance", 3600, 0, 1.0)
        })
        .glow(true)
        .translationKey("item.createdelight.enchanted_golden_lantern_fruit")
    //附魔金胡萝卜
    e.create("createdelight:enchanted_golden_carrot")
        .texture("minecraft:item/golden_carrot")
        .rarity("rare")
        .food(f => {
            f.hunger(6)
                .saturation(1.2)
                .effect("minecraft:saturation", 20, 0, 1.0)
                .effect("farmersdelight:nourishment", 3600, 0, 1.0)
        })
        .glow(true)
        .translationKey("item.createdelight.enchanted_golden_carrot")
    //附魔金蛋黄果
    e.create("createdelight:enchanted_golden_lucuma")
        .texture("collectorsreap:item/gilded_lucuma")
        .rarity("epic")
        .food(f => {
            f.hunger(4)
                .saturation(1.25)
                .effect("collectorsreap:rebound", 4800, 3, 1.0)
                .effect("minecraft:fire_resistance", 6000, 0, 1.0)
                .effect("minecraft:absorption", 3600, 3, 1.0)
                .effect("minecraft:regeneration", 400, 2, 1.0)
                .effect("minecraft:resistance", 3600, 0, 1.0)
        })
        .glow(true)
        .translationKey("item.createdelight.enchanted_golden_lucuma")
}

function registerCDIncompleteSushi(e) {
    //未完成的寿司
    // e.create("createdelight:sushi_unrolledroll", "create:sequenced_assembly")
    //     .translationKey("item.createdelight.sushi_unrolledroll")
    e.create("createdelight:incomplete_gunkan", "create:sequenced_assembly")
        .translationKey("item.createdelight.incomplete_gunkan")
    e.create("createdelight:incomplete_nigiri", "create:sequenced_assembly")
        .texture("createdelight:item/empty_riceball")
        .translationKey("item.createdelight.incomplete_nigiri")
    e.create("createdelight:incomplete_hosomaki", "create:sequenced_assembly")
        .translationKey("item.createdelight.incomplete_hosomaki")
    e.create("createdelight:incomplete_futomaki", "create:sequenced_assembly")
        .translationKey("item.createdelight.incomplete_futomaki")
    e.create("createdelight:incomplete_california", "create:sequenced_assembly")
        .translationKey("item.createdelight.incomplete_california")
}

function registerCDIncompleteSandwiches(e) {
    let incomplete_burger = [
        "alexsdelight:bison_burger",
        "culturaldelights:eggplant_burger",
        "farmersdelight:hamburger",
        "silentsdelight:heartburger",
        "vintagedelight:cheese_burger",
        "vintagedelight:deluxe_burger",
        "collectorsreap:portobello_burger",
        "collectorsreap:land_and_sea_burger"
    ].forEach(item => {
        e.create(`createdelight:incomplete_${item.split(":")[1]}`, "create:sequenced_assembly")
            .texture("create_central_kitchen:item/incomplete_hamburger")
            .translationKey(`item.createdelight.incomplete_${item}`)
    })
    let incomplete_sandwich = [
        "alexsmobs:kangaroo_burger",
        "alexsdelight:bunfungus_sandwich",
        "culturaldelights:mutton_sandwich",
        "farmersdelight:egg_sandwich",
        "farmersdelight:chicken_sandwich",
        "farmersdelight:bacon_sandwich",
        "collectorsreap:prawn_po_boy",
        "cavedelight:lux_and_ham_sandwich",
        "cavedelight:pine_and_sap_sandwich",
        "miners_delight:vegan_hamburger",
        "miners_delight:squid_sandwich",
        "miners_delight:insect_sandwich"
    ].forEach(item => {
        e.create(`createdelight:incomplete_${item.split(":")[1]}`, "create:sequenced_assembly")
            .texture("create_central_kitchen:incomplete_bacon_sandwich")
            .translationKey(`item.createdelight.incomplete_${item}`)
    })
}
