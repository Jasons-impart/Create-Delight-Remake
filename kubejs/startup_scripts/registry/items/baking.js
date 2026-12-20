function registerCDPastryAndDessertItems(e) {
    // 注册未烤制的派
    let UnbakedPie = [
        "chorus_fruit_pie",
        "sweet_berry_cheesecake",
        "chocolate_pie",
        "rose_hip_pie",
        "lime_pie",
        "pinenut_pie",
        "cherry_cheese_pie",
        "tarte_lune",
        "spider_pie",
        "sculk_tart",
        "pineapple_pie",
        "durian_pie",
        "tectonic_cheesecake",
        "water_pie",
        "stargazy_pie",
        "portobello_quiche",
        "quiche_lorraine",
    ]
    UnbakedPie.forEach(pie => {
        e.create(`createdelight:unbake_${pie}`)
            .tag("createdelight:unbake_pie")
            .translationKey(`item.createdelight.unbake_${pie}`)
    })

    // 注册曲奇面团
    let CookieDough = [
        "persimmon",
        "lemon",
        "oatmeal",
        "green_tea",
        "cranberry",
        "bayberry",
        "chocolate",
        "honey",
        "sweet_berry",
        "lime",
        "chorus",
        "star",
        "herbal",
        "paw",
        "bat",
    ]
    CookieDough.forEach(dough => {
        e.create(`createdelight:${dough}_cookie_dough`)
            .tag("forge:cookie_dough")
            .translationKey(`item.createdelight.${dough}_cookie_dough`)
            .food(food => {
                food.hunger(1)
                    .saturation(1)
                    .fastToEat()
                    .effect("minecraft:hunger", 200, 1, 0.8)
            })
    })


    //注册未烤制玛芬
    let muffin_list = [
        'red_velvet_cupcake',
        'mixed_berry_muffin',
        'chocolate_pumpkin_muffin',
        'blueberry_muffin',
        'cranberry_muffin',
        'monster_muffin'
    ]
    muffin_list.forEach(muffin => {
        e.create(`createdelight:unbaked_${muffin}`)
            .tag("forge:unbaked_muffin")
            .translationKey(`item.createdelight.unbaked_${muffin}`)
    })

    //注册冰棍中间形态
    let popsicle_list = [
        'empty',
        'chorus_fruit',
        'tear',
        'milk',
        'hamimelon',
        'lime',
        'kiwi',
        'berry',
        'big',
        'corn',
    ]
    popsicle_list.forEach(popsicle => {
        e.create(`createdelight:${popsicle}_popsicle_mold_filled`)
            .tag("forge:popsicle_mold_filled")
            .translationKey(`item.createdelight.${popsicle}_popsicle_mold_filled`)
        e.create(`createdelight:${popsicle}_popsicle_mold_solid`)
            .tag("forge:popsicle_mold_solid")
            .translationKey(`item.createdelight.${popsicle}_popsicle_mold_solid`)
    })
    e.create("createdelight:green_tongue_mold_filled")
        .tag("forge:popsicle_mold_filled")
        .translationKey("item.createdelight.green_tongue_mold_filled")
    e.create("createdelight:green_tongue_mold_solid")
        .tag("forge:popsicle_mold_solid")
        .translationKey("item.createdelight.green_tongue_mold_solid")

    // 开酥相关
    e.create("createdelight:butter")
        .translationKey("item.createdelight.butter")
        .food(food => {
            food.hunger(1)
                .saturation(1)
                .fastToEat()
                .effect("minecraft:hunger", 200, 1, 1.0)
                .effect("minecraft:nausea", 200, 1, 1.0)
        })
    e.create("createdelight:oil_dough")
        .translationKey("item.createdelight.oil_dough")
        .food(food => {
            food.hunger(1)
                .saturation(1)
                .fastToEat()
                .effect("minecraft:hunger", 200, 1, 1.0)
                .effect("minecraft:nausea", 200, 1, 1.0)
        })
    e.create("createdelight:puff_pastry")
        .translationKey("item.createdelight.puff_pastry")
        .food(food => {
            food.hunger(1)
                .saturation(1)
                .fastToEat()
                .effect("minecraft:hunger", 200, 1, 1.0)
                .effect("minecraft:nausea", 200, 1, 1.0)
        })
    e.create("createdelight:raw_pie_crust")
        .translationKey("item.createdelight.raw_pie_crust")

    e.create("createdelight:yorkshire_pudding_and_beef")
        .translationKey("item.createdelight.yorkshire_pudding_and_beef")
        .food(food => {
            food.hunger(12)
                .saturation(1)
        })
    e.create("createdelight:oil_dough_with_butter", "create:sequenced_assembly")
        .translationKey("item.createdelight.oil_dough_with_butter")
        .food(food => {
            food.hunger(1)
                .saturation(1)
                .fastToEat()
                .effect("minecraft:hunger", 200, 1, 0.5)
                .effect("minecraft:nausea", 200, 1, 1.0)
        })
}

function registerCDRedVelvetCakeMolds(e) {
    //注册红丝绒蛋糕相关
    e.create("createdelight:red_velvet_cake_mold_filled")
        .translationKey("item.createdelight.red_velvet_cake_mold_filled")
    e.create("createdelight:red_velvet_cake_mold_baked")
        .translationKey("item.createdelight.red_velvet_cake_mold_baked")
}
