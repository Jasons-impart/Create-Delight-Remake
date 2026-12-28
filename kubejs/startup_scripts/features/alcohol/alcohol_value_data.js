// priority: -100
// 酒类动态定价表：基于真实原料（含流体压榨/酒醪折算）、发酵时间、二次发酵与特调工艺计算基础售价，
// 并写入 global.FoodIngredientValueDict 末尾以覆盖 #quality_food:material_whitelist 的默认 1。

;(function () {
    // 仅用于酒类配方内部成本估算，绝不写入 global.FoodIngredientValueDict，防止非食物进入出货箱。
    let EXTRA_INGREDIENT_VALUES = {
        // 标签与通用食材映射
        "#forge:chorus_fruits": 2,
        "#forge:fruits/lime": 2,
        "#forge:fruits/pomegranate": 2,
        "#forge:fruits/strawberry": 2,
        "#forge:fruits/peach": 2,
        "#forge:fruits": 2,
        "#forge:eggs": 1,
        "#forge:milk": 2,
        "#forge:vegetables/beetroot": 1,
        "#forge:vegetables/potato": 1,
        "#forge:crops/cabbage": 1,
        "#forge:crops/carrot": 1,
        "#forge:crops/sugarcane": 1,
        "#forge:concrete_powders": 1,
        "#createdelight:silverfish_meat": 2,

        // 常见辅料、草本与冰品
        "minecraft:apple": 1,
        "minecraft:sweet_berries": 1,
        "minecraft:glow_berries": 2,
        "minecraft:melon": 2,
        "minecraft:glistering_melon_slice": 4,
        "minecraft:honeycomb": 2,
        "minecraft:honey_bottle": 4,
        "minecraft:sugar": 2,
        "minecraft:sugar_cane": 1,
        "minecraft:dandelion": 1,
        "minecraft:rose_bush": 1,
        "minecraft:poppy": 1,
        "minecraft:allium": 1,
        "minecraft:lily_of_the_valley": 1,
        "minecraft:oxeye_daisy": 1,
        "minecraft:pink_petals": 1,
        "minecraft:hanging_roots": 1,
        "minecraft:glow_lichen": 1,
        "minecraft:seagrass": 1,
        "minecraft:dried_kelp": 1,
        "minecraft:sea_pickle": 2,
        "minecraft:snowball": 1,
        "minecraft:ice": 2,
        "minecraft:packed_ice": 4,
        "minecraft:bamboo": 1,
        "minecraft:brick": 1,
        "minecraft:charcoal": 1,
        "minecraft:bone": 1,
        "minecraft:feather": 1,
        "minecraft:milk_bucket": 2,
        "farmersdelight:milk_bottle": 1,
        "minecraft:glass_bottle": 0,

        // 非食物/矿产/怪物掉落/魔法辅料（仅内算）
        "minecraft:iron_nugget": 1,
        "minecraft:iron_ingot": 4,
        "minecraft:gold_nugget": 1,
        "minecraft:gold_ingot": 6,
        "minecraft:redstone": 2,
        "minecraft:glowstone_dust": 2,
        "minecraft:amethyst_shard": 3,
        "minecraft:glow_ink_sac": 3,
        "minecraft:ink_sac": 2,
        "minecraft:blaze_powder": 4,
        "minecraft:prismarine_shard": 3,
        "minecraft:echo_shard": 12,
        "minecraft:sculk": 4,
        "minecraft:sculk_vein": 2,
        "minecraft:shroomlight": 3,
        "minecraft:nether_wart": 1,
        "minecraft:fermented_spider_eye": 3,
        "minecraft:turtle_egg": 4,
        "minecraft:rabbit_foot": 6,
        "minecraft:wither_rose": 8,
        "minecraft:phantom_membrane": 6,
        "iceandfire:pixie_dust": 6,
        "irons_spellbooks:arcane_essence": 5,
        "irons_spellbooks:divine_pearl": 12,
        "farmers_spell:wsip_butter": 9,

        // 模组农作物与加工辅料
        "ratatouille:wheat_kernels": 1,
        "create:wheat_flour": 1,
        "culturaldelights:corn_kernels": 1,
        "vintagedelight:raw_oats": 1,
        "vintagedelight:oat": 1,
        "vintagedelight:cucumber": 1,
        "vintagedelight:ghost_pepper": 2,
        "vintagedelight:salt_dust": 1,
        "createdelight:oat_bread": 3,
        "bakeries:brown_sugar_cube": 2,
        "farmersdelight:rice": 1,
        "farmersdelight:tomato": 1,
        "farmersdelight:tree_bark": 1,
        "farmersrespite:black_tea_leaves": 1,
        "youkaishomecoming:white_tea_leaves": 1,
        "youkaishomecoming:ice_cube": 1,
        "youkaishomecoming:lime_circle_danmaku": 4,
        "festival_delicacies:fennel": 1,
        "neapolitan:mint_leaves": 1,
        "neapolitan:mint_candies": 2,
        "neapolitan:vanilla_pods": 2,
        "mynethersdelight:bullet_pepper": 2,
        "northeast_china_delight:sour_corn_kernels": 2,
        "cosmopolitan:wheatgrass": 1,
        "cosmopolitan:herbal_powder": 2,
        "create_confectionery:bar_of_caramel": 3,
        "createcafe:roasted_coffee_beans": 2,
        "crabbersdelight:coconut_halve": 2,
        "crabbersdelight:coconut_milk": 3,
        "crabbersdelight:shrimp": 2,
        "crabbersdelight:crab_claw": 3,
        "collectorsreap:lime": 2,
        "collectorsreap:lime_slice": 1,
        "collectorsreap:pomegranate": 2,
        "collectorsreap:lunar_pearl": 4,
        "collectorsreap:lucuma": 3,
        "brewinandchewin:jerky": 3,
        "dungeonsdelight:gritty_flesh": 2,
        "ends_delight:chorus_fruit_grain": 2,
        "ends_delight:dragon_breath_soda": 8,

        // 水果与果片（补齐压榨果汁对应果价）
        "fruitsdelight:bayberry": 1,
        "fruitsdelight:blueberry": 1,
        "fruitsdelight:cranberry": 1,
        "fruitsdelight:durian_flesh": 3,
        "fruitsdelight:fig": 2,
        "fruitsdelight:hamimelon_slice": 2,
        "fruitsdelight:hawberry": 1,
        "fruitsdelight:kiwi": 2,
        "fruitsdelight:lemon": 2,
        "fruitsdelight:lemon_slice": 1,
        "fruitsdelight:lychee": 2,
        "fruitsdelight:mango": 2,
        "fruitsdelight:mangosteen": 2,
        "fruitsdelight:orange": 2,
        "fruitsdelight:peach": 2,
        "fruitsdelight:pear": 2,
        "fruitsdelight:persimmon": 2,
        "fruitsdelight:pineapple_slice": 2,
        "minecraft:cactus": 1
    }

    function getIngredientValue(ing) {
        if (Array.isArray(ing)) {
            let best = null
            for (let i = 0; i < ing.length; i++) {
                let v = getIngredientValue(ing[i])
                if (best === null || v < best) best = v
            }
            return best !== null ? best : 1
        }
        if (typeof ing !== "string") return 1
        if (global.FoodIngredientValueDict && global.FoodIngredientValueDict.has(ing)) {
            let defined = global.FoodIngredientValueDict.get(ing)
            if (typeof defined === "number" && defined > 0) return defined
        }
        if (EXTRA_INGREDIENT_VALUES[ing] !== undefined) {
            return EXTRA_INGREDIENT_VALUES[ing]
        }
        return 1
    }

    function sumIngredients(list) {
        let sum = 0
        if (!list) return sum
        for (let i = 0; i < list.length; i++) {
            sum += getIngredientValue(list[i])
        }
        return sum
    }

    // 按真实压榨比例计算每 250mB 果汁成本：min(250 / mbPerFruit, 4) * fruitPrice * 1.2
    function calcJuiceCost250(mbPerFruit, fruitItem) {
        let count250 = Math.min(250 / mbPerFruit, 4)
        return count250 * getIngredientValue(fruitItem) * 1.2
    }

    let JUICE_SPECS = [
        ["kaleidoscope_tavern:grape_juice", 100, "kaleidoscope_tavern:grape"],
        ["kaleidoscope_tavern:green_grape_juice", 200, "kaleidoscope_tavern:green_grape"],
        ["kaleidoscope_tavern:gold_grape_juice", 100, "kaleidoscope_tavern:gold_grape"],
        ["kaleidoscope_tavern:ice_grape_juice", 100, "kaleidoscope_tavern:ice_grape"],
        ["kaleidoscope_tavern:sweet_berries_juice", 40, "minecraft:sweet_berries"],
        ["kaleidoscope_tavern:glow_berries_juice", 50, "minecraft:glow_berries"],

        ["kaleidoscope_fruit_brew:apple_juice", 250, "minecraft:apple"],
        ["kaleidoscope_fruit_brew:bayberry_juice", 100, "fruitsdelight:bayberry"],
        ["kaleidoscope_fruit_brew:blueberry_juice", 50, "fruitsdelight:blueberry"],
        ["kaleidoscope_fruit_brew:cranberry_juice", 50, "fruitsdelight:cranberry"],
        ["kaleidoscope_fruit_brew:durian_juice", 250, "fruitsdelight:durian_flesh"],
        ["kaleidoscope_fruit_brew:fig_juice", 125, "fruitsdelight:fig"],
        ["kaleidoscope_fruit_brew:hamimelon_juice", 200, "fruitsdelight:hamimelon_slice"],
        ["kaleidoscope_fruit_brew:hawberry_juice", 50, "fruitsdelight:hawberry"],
        ["kaleidoscope_fruit_brew:kiwi_juice", 125, "fruitsdelight:kiwi"],
        ["kaleidoscope_fruit_brew:lemon_juice", 125, "fruitsdelight:lemon"],
        ["kaleidoscope_fruit_brew:lychee_juice", 100, "fruitsdelight:lychee"],
        ["kaleidoscope_fruit_brew:mango_juice", 250, "fruitsdelight:mango"],
        ["kaleidoscope_fruit_brew:mangosteen_juice", 100, "fruitsdelight:mangosteen"],
        ["kaleidoscope_fruit_brew:orange_juice", 200, "fruitsdelight:orange"],
        ["kaleidoscope_fruit_brew:peach_juice", 200, "fruitsdelight:peach"],
        ["kaleidoscope_fruit_brew:pear_juice", 200, "fruitsdelight:pear"],
        ["kaleidoscope_fruit_brew:persimmon_juice", 200, "fruitsdelight:persimmon"],
        ["kaleidoscope_fruit_brew:pineapple_juice", 125, "fruitsdelight:pineapple_slice"],
        ["kaleidoscope_fruit_brew:cactus_juice", 200, "minecraft:cactus"]
    ]

    let BASE_FLUID_COST_250 = {
        "minecraft:water": 0,
        "minecraft:lava": 0,
        "createdelight:grain_wort": 2.5,
        "createdelight:rice_wort": 2.5,
        "createdelight:scarlet_mist_wort": 12,
        "createdelight:amethyst_tequila_wort": 12,
        "createdelight:catacombs_wine_wort": 12,
        "createdelight:ice_venom_wine_wort": 12,
        "createdelight:ghastly_spirits_wort": 14,
        "minecraft:milk": 2,
        "create:honey": 4,
        "cosmopolitan:molasses": 2.5,
        "cosmopolitan:birch_sap": 2,
        "cosmopolitan:berry_syrup": 4,
        "farmersrespite:green_tea": 2.5,
        "farmersrespite:black_tea": 2.5,
        "createdelight:spring_soda": 2
    }

    JUICE_SPECS.forEach(spec => {
        BASE_FLUID_COST_250[spec[0]] = calcJuiceCost250(spec[1], spec[2])
    })

    // 基酒流体 -> 对应成品酒 ID（用于二次/多级发酵拓扑引用）
    let FLUID_TO_ALCOHOL_ITEM = {
        "creategearsandtavern:wine": "kaleidoscope_tavern:wine",
        "creategearsandtavern:rum": "kaleidoscope_tavern:rum",
        "creategearsandtavern:vodka": "kaleidoscope_tavern:vodka",
        "creategearsandtavern:whiskey": "kaleidoscope_tavern:whiskey",
        "creategearsandtavern:apple_cider": "kaleidoscope_fruit_brew:apple_cider",
        "youkaishomecoming:hakutsuru": "youkaishomecoming:hakutsuru",
        "youkaishomecoming:daiginjo": "youkaishomecoming:daiginjo",
        "brewinandchewin:beer": "brewinandchewin:beer",
        "brewinandchewin:strongroot_ale": "brewinandchewin:strongroot_ale",
        "brewinandchewin:egg_grog": "brewinandchewin:egg_grog",
        "brewinandchewin:saccharine_rum": "brewinandchewin:saccharine_rum",
        "brewinandchewin:salty_folly": "brewinandchewin:salty_folly",
        "brewinandchewin:red_rum": "brewinandchewin:red_rum"
    }

    let calculatedAlcohol = {}
    let nonAlcoholDrinks = {}

    function getAlcoholOrIngredientPrice(itemId) {
        if (calculatedAlcohol[itemId] !== undefined) return calculatedAlcohol[itemId]
        if (nonAlcoholDrinks[itemId] !== undefined) return nonAlcoholDrinks[itemId]
        return getIngredientValue(itemId)
    }

    // 1. 整理所有森罗酒桶批酿条目（排除燃烧瓶 molotov）
    let barrelBatches = []
    if (global.CDTavernBarrelBatches) {
        let barrelGroups = [
            global.CDTavernBarrelBatches.tavern || [],
            global.CDTavernBarrelBatches.fruitBrew || [],
            global.CDTavernBarrelBatches.worldLiquor || [],
            global.CDTavernBarrelBatches.external || [],
            global.CDYoukaiDrinks || []
        ]
        barrelGroups.forEach(group => {
            group.forEach(drink => {
                if (!drink || !drink.barrel) return
                if (drink.item === "kaleidoscope_tavern:molotov") return
                barrelBatches.push(drink)
            })
        })
    }

    // 2. 农夫酒厨发酵桶（brewinandchewin:fermenting，1000mB = 4 杯）
    let bcFermentRecipes = [
        {
            item: "brewinandchewin:beer",
            base: "minecraft:water",
            ingredients: ["ratatouille:wheat_kernels", "createdelight:dry_yeast"]
        },
        {
            item: "brewinandchewin:strongroot_ale",
            base: "brewinandchewin:beer",
            ingredients: [
                "#forge:vegetables/beetroot",
                "#forge:vegetables/potato",
                "minecraft:brown_mushroom",
                "brewinandchewin:jerky"
            ]
        },
        {
            item: "brewinandchewin:steel_toe_stout",
            base: "brewinandchewin:strongroot_ale",
            ingredients: [
                "minecraft:iron_ingot",
                "minecraft:crimson_fungus",
                "minecraft:nether_wart",
                "ratatouille:wheat_kernels"
            ]
        },
        {
            item: "brewinandchewin:egg_grog",
            base: "minecraft:milk",
            ingredients: ["#forge:eggs", "#forge:crops/cabbage", "minecraft:sugar"]
        },
        {
            item: "brewinandchewin:dread_nog",
            base: "brewinandchewin:egg_grog",
            ingredients: ["minecraft:nether_wart", "minecraft:turtle_egg", "minecraft:fermented_spider_eye"]
        },
        {
            item: "brewinandchewin:glittering_grenadine",
            base: "minecraft:water",
            ingredients: ["minecraft:glow_berries", "minecraft:glowstone_dust", "minecraft:glow_ink_sac"]
        },
        {
            item: "brewinandchewin:kombucha",
            base: "farmersrespite:green_tea",
            ingredients: ["#forge:crops/carrot", "minecraft:sweet_berries", "farmersrespite:black_tea_leaves"]
        },
        {
            item: "brewinandchewin:pale_jane",
            base: "youkaishomecoming:hakutsuru",
            ingredients: [
                "minecraft:honey_bottle",
                "farmersdelight:tree_bark",
                "minecraft:lily_of_the_valley",
                "minecraft:sugar"
            ]
        },
        {
            item: "brewinandchewin:red_rum",
            base: "creategearsandtavern:rum",
            ingredients: [
                "minecraft:crimson_fungus",
                "minecraft:nether_wart",
                "minecraft:fermented_spider_eye",
                "minecraft:shroomlight"
            ]
        },
        {
            item: "brewinandchewin:saccharine_rum",
            base: "create:honey",
            ingredients: ["minecraft:sweet_berries", "minecraft:sugar_cane", "minecraft:melon"]
        },
        {
            item: "brewinandchewin:salty_folly",
            base: "creategearsandtavern:vodka",
            ingredients: ["minecraft:sea_pickle", "minecraft:dried_kelp", "minecraft:seagrass"]
        },
        {
            item: "brewinandchewin:withering_dross",
            base: "brewinandchewin:salty_folly",
            ingredients: ["minecraft:wither_rose", "minecraft:ink_sac", "minecraft:nether_wart", "minecraft:bone"]
        },
        {
            item: "cosmopolitan:root_beer",
            base: "cosmopolitan:birch_sap",
            ingredients: ["minecraft:hanging_roots", "farmersdelight:tree_bark", "ratatouille:wheat_kernels"]
        },
        {
            item: "cosmopolitan:cachaca",
            base: "minecraft:water",
            ingredients: ["#forge:crops/sugarcane", "#forge:crops/sugarcane", "#forge:crops/sugarcane"]
        },
        {
            item: "cosmopolitan:generic_romance",
            base: "brewinandchewin:saccharine_rum",
            ingredients: ["minecraft:rose_bush", "minecraft:glistering_melon_slice", "cosmopolitan:herbal_powder"]
        },
        {
            item: "cosmopolitan:green_beer",
            base: "brewinandchewin:beer",
            ingredients: [
                "minecraft:rabbit_foot",
                "minecraft:gold_ingot",
                "cosmopolitan:herbal_powder",
                "cosmopolitan:wheatgrass"
            ]
        },
        {
            item: "cosmopolitan:wildberry_punch",
            base: "cosmopolitan:berry_syrup",
            ingredients: ["#forge:fruits", "#forge:fruits"]
        },
        {
            item: "irons_spellbooks:fire_ale",
            base: "brewinandchewin:beer",
            ingredients: [
                "minecraft:blaze_powder",
                "minecraft:nether_wart",
                "irons_spellbooks:arcane_essence",
                "createdelight:dry_yeast"
            ]
        },
        {
            item: "collectorsreap:deific_blood",
            base: "brewinandchewin:red_rum",
            ingredients: [
                "collectorsreap:pomegranate",
                "collectorsreap:pomegranate",
                "collectorsreap:pomegranate",
                "collectorsreap:pomegranate"
            ]
        },
        {
            item: "collectorsreap:reanimators_garden",
            base: "brewinandchewin:saccharine_rum",
            ingredients: [
                "#forge:fruits/lime",
                "#forge:fruits/pomegranate",
                "#forge:fruits/strawberry",
                "#forge:fruits/strawberry"
            ]
        },
        {
            item: "collectorsreap:rose_moon",
            base: "brewinandchewin:salty_folly",
            ingredients: [
                "collectorsreap:lunar_pearl",
                "collectorsreap:lunar_pearl",
                "minecraft:glow_ink_sac",
                "minecraft:sweet_berries"
            ]
        }
    ]

    // 3. 拓扑迭代求解所有酒桶与发酵桶酒类（自动区分一次发酵与二次/多级发酵）
    for (let pass = 0; pass < 6; pass++) {
        let progressed = false

        barrelBatches.forEach(drink => {
            if (calculatedAlcohol[drink.item] !== undefined) return
            let brew = drink.barrel
            let baseItem = FLUID_TO_ALCOHOL_ITEM[brew.base]
            let addonSum = sumIngredients(brew.ingredients)
            let unitTime = brew.unitTime || 4800

            if (baseItem) {
                let basePrice = calculatedAlcohol[baseItem]
                if (basePrice === undefined) return
                let timeFactor = 0.95 + (unitTime / 4800) * 0.25
                calculatedAlcohol[drink.item] = Math.round((basePrice + addonSum * 1.5 + 6) * timeFactor)
                progressed = true
            } else {
                let fluidCost250 = BASE_FLUID_COST_250[brew.base] !== undefined ? BASE_FLUID_COST_250[brew.base] : 0
                let timeFactor = 1 + (unitTime / 4800) * 0.25
                calculatedAlcohol[drink.item] = Math.round(((fluidCost250 + addonSum) * 1.6 + 4) * timeFactor)
                progressed = true
            }
        })

        bcFermentRecipes.forEach(recipe => {
            if (calculatedAlcohol[recipe.item] !== undefined) return
            let baseItem = FLUID_TO_ALCOHOL_ITEM[recipe.base]
            let addonSum = sumIngredients(recipe.ingredients)

            if (baseItem) {
                let basePrice = calculatedAlcohol[baseItem]
                if (basePrice === undefined) return
                calculatedAlcohol[recipe.item] = Math.round(basePrice * 1.2 + (addonSum / 4) * 2.0 + 5)
                progressed = true
            } else {
                let fluidCost250 = BASE_FLUID_COST_250[recipe.base] !== undefined ? BASE_FLUID_COST_250[recipe.base] : 0
                calculatedAlcohol[recipe.item] = Math.max(10, Math.round((fluidCost250 + addonSum / 4) * 1.8 + 9))
                progressed = true
            }
        })

        if (!progressed) break
    }

    // 4. 计算未在酒桶批酿中的软饮与茶饮（供雪克杯原料引用与白名单覆盖）
    nonAlcoholDrinks["kaleidoscope_world_liquor:cola"] = Math.round(
        (BASE_FLUID_COST_250["createdelight:spring_soda"] +
            sumIngredients([
                "create_confectionery:bar_of_caramel",
                "createcafe:roasted_coffee_beans",
                "fruitsdelight:lemon_slice"
            ]) /
                4) *
            1.4 +
            3
    )
    nonAlcoholDrinks["kaleidoscope_world_liquor:tonic_water"] = Math.round(
        (BASE_FLUID_COST_250["createdelight:spring_soda"] +
            sumIngredients(["farmersdelight:tree_bark", "collectorsreap:lime_slice", "minecraft:glow_lichen"]) / 4) *
            1.4 +
            3
    )
    nonAlcoholDrinks["kaleidoscope_world_liquor:cool_tea"] = Math.round(
        (BASE_FLUID_COST_250["farmersrespite:black_tea"] +
            sumIngredients(["neapolitan:mint_leaves", "youkaishomecoming:ice_cube"]) / 2) *
            1.4 +
            3
    )
    nonAlcoholDrinks["smc:ice_tea"] = Math.round(
        (BASE_FLUID_COST_250["farmersrespite:black_tea"] +
            sumIngredients(["fruitsdelight:lemon_slice", "youkaishomecoming:ice_cube"]) / 2) *
            1.4 +
            3
    )
    nonAlcoholDrinks["kaleidoscope_world_liquor:sour_plum"] = Math.round(
        (BASE_FLUID_COST_250["kaleidoscope_fruit_brew:bayberry_juice"] +
            sumIngredients(["fruitsdelight:hawberry", "minecraft:sugar"]) / 2) *
            1.4 +
            3
    )

    // 5. 独立配方与兜底酒类（在雪克杯之前计算，因为部分鸡尾酒颜色标签引用了它们）
    calculatedAlcohol["farmers_spell:butterbeer"] = Math.round(
        sumIngredients(["minecraft:honey_bottle", "farmers_spell:wsip_butter", "irons_spellbooks:arcane_essence"]) *
            1.5 +
            8
    )
    calculatedAlcohol["farmers_spell:ink_beer"] = Math.round(
        sumIngredients([
            "irons_spellbooks:arcane_essence",
            "irons_spellbooks:arcane_essence",
            "irons_spellbooks:arcane_essence",
            "irons_spellbooks:arcane_essence",
            "irons_spellbooks:arcane_essence",
            "irons_spellbooks:arcane_essence"
        ]) *
            1.2 +
            9
    )
    calculatedAlcohol["dungeonsdelight:bloody_mary"] = Math.round(
        sumIngredients([
            "dungeonsdelight:gritty_flesh",
            "dungeonsdelight:gritty_flesh",
            "#createdelight:silverfish_meat",
            "#forge:crops/cabbage"
        ]) *
            1.6 +
            10
    )
    calculatedAlcohol["fruitsdelight:bellini_cocktail"] = Math.round(
        sumIngredients(["minecraft:sugar", "minecraft:ice", "#forge:fruits/peach", "#forge:fruits/peach"]) * 1.4 + 4
    )
    calculatedAlcohol["cosmopolitan:winter_glogg"] = Math.round(
        (BASE_FLUID_COST_250["cosmopolitan:birch_sap"] +
            sumIngredients(["minecraft:sweet_berries", "minecraft:sweet_berries", "farmersdelight:tree_bark"])) *
            1.5 +
            5
    )
    calculatedAlcohol["kaleidoscope_tavern:mystery_cocktail"] = 8
    calculatedAlcohol["kaleidoscope_tavern:signature_cocktail"] = 20

    // 不可常规合成/联动条件酒兜底定价
    let FALLBACK_ALCOHOL_PRICES = {
        "cosmopolitan:cosmopolitan_cocktail": 45,
        "cosmopolitan:enchanted_cosmopolitan_cocktail": 80,
        "cosmopolitan:exotic_mirage": 28,
        "cosmopolitan:morning_fog": 26,
        "cosmopolitan:neverending_night": 32,
        "cosmopolitan:steeleaf_nectar": 30,
        "cosmopolitan:smoggy_aperol": 28,
        "cosmopolitan:twilight_chartreuse": 36,
        "collectorsreap:heavens_cream": 28,
        "collectorsreap:hermits_sour": 24
    }
    Object.keys(FALLBACK_ALCOHOL_PRICES).forEach(id => {
        calculatedAlcohol[id] = FALLBACK_ALCOHOL_PRICES[id]
    })

    // 6. 雪克杯特调鸡尾酒：颜色标签取标签内最低价合法饮品，双配方取成本最低一套，严防套利
    let COCKTAIL_COLOR_TAGS = {
        aqua: ["kaleidoscope_world_liquor:bacardi_carta_blanca"],
        blue: [
            "kaleidoscope_tavern:ice_wine",
            "kaleidoscope_tavern:polaris_sweet_white",
            "kaleidoscope_tavern:sherry",
            "kaleidoscope_world_liquor:bombay_sapphire_gin",
            "youkaishomecoming:mio",
            "farmers_spell:ice_venom_wine",
            "dungeonsdelight:ghastly_spirits"
        ],
        brown: [
            "kaleidoscope_world_liquor:cool_tea",
            "kaleidoscope_world_liquor:sour_plum",
            "kaleidoscope_world_liquor:kwas_chlebowy",
            "smc:ice_tea"
        ],
        dark_blue: ["kaleidoscope_world_liquor:skyy_vodka"],
        dark_purple: ["kaleidoscope_fruit_brew:blueberry_wine", "kaleidoscope_world_liquor:lafite_1982"],
        gold: [
            "kaleidoscope_tavern:miners_star",
            "kaleidoscope_tavern:honey_wine",
            "kaleidoscope_tavern:madame_shexiang",
            "kaleidoscope_fruit_brew:apple_cider",
            "kaleidoscope_fruit_brew:fig_wine",
            "kaleidoscope_fruit_brew:hamimelon_wine",
            "kaleidoscope_fruit_brew:mango_wine",
            "kaleidoscope_fruit_brew:orange_wine",
            "kaleidoscope_fruit_brew:pineapple_wine",
            "kaleidoscope_world_liquor:johnnie_walker",
            "youkaishomecoming:daiginjo",
            "youkaishomecoming:tengu_tango"
        ],
        green: [
            "kaleidoscope_tavern:sauvignon_blanc_dry_white",
            "kaleidoscope_tavern:riesling_dry_white",
            "kaleidoscope_fruit_brew:kiwi_wine",
            "kaleidoscope_fruit_brew:tequila",
            "kaleidoscope_world_liquor:bamboo_leaf_green_liquor",
            "kaleidoscope_world_liquor:dassai",
            "youkaishomecoming:sparrow_sake",
            "youkaishomecoming:wind_priestesses"
        ],
        light_blue: [
            "kaleidoscope_world_liquor:absolut_vodka",
            "kaleidoscope_world_liquor:spiryt_vodka",
            "kaleidoscope_tavern:mother_snow"
        ],
        light_purple: [
            "kaleidoscope_tavern:wine",
            "kaleidoscope_tavern:champagne",
            "kaleidoscope_tavern:brandy",
            "kaleidoscope_tavern:carignan",
            "kaleidoscope_fruit_brew:lychee_wine",
            "kaleidoscope_fruit_brew:mangosteen_wine",
            "kaleidoscope_fruit_brew:peach_wine",
            "ends_delight:chorus_fruit_wine",
            "farmers_spell:amethyst_tequila"
        ],
        orange: ["kaleidoscope_world_liquor:jack_daniel", "kaleidoscope_tavern:sunset_glow"],
        red: [
            "kaleidoscope_tavern:plum_wine",
            "kaleidoscope_tavern:sweet_berry_wine",
            "kaleidoscope_tavern:red_queen",
            "kaleidoscope_fruit_brew:cranberry_wine",
            "kaleidoscope_fruit_brew:persimmon_wine",
            "kaleidoscope_world_liquor:smirnoff_red_vodka",
            "fruitsdelight:bellini_cocktail",
            "cosmopolitan:winter_glogg",
            "farmers_spell:catacombs_wine",
            "dungeonsdelight:bloody_mary",
            "youkaishomecoming:kiku",
            "youkaishomecoming:scarlet_mist"
        ],
        white: [
            "kaleidoscope_tavern:vodka",
            "kaleidoscope_tavern:whiskey",
            "kaleidoscope_tavern:rum",
            "kaleidoscope_world_liquor:pina_colada",
            "kaleidoscope_world_liquor:maotai",
            "youkaishomecoming:hakutsuru",
            "youkaishomecoming:kappa_village",
            "youkaishomecoming:suigei",
            "youkaishomecoming:full_moons_eve"
        ],
        yellow: [
            "kaleidoscope_tavern:luminous_bride",
            "kaleidoscope_tavern:glowflower_brew",
            "kaleidoscope_fruit_brew:durian_wine",
            "kaleidoscope_fruit_brew:glowberry_wine",
            "kaleidoscope_fruit_brew:lemon_wine",
            "kaleidoscope_fruit_brew:pear_wine",
            "kaleidoscope_world_liquor:strongbow"
        ]
    }

    function getColorTagMinBase(colorName) {
        let candidates = COCKTAIL_COLOR_TAGS[colorName]
        if (!candidates || !candidates.length) return 12
        let minVal = null
        for (let i = 0; i < candidates.length; i++) {
            let v = getAlcoholOrIngredientPrice(candidates[i])
            if (minVal === null || v < minVal) minVal = v
        }
        return minVal !== null ? minVal : 12
    }

    function evalShakerRecipeCost(ingredients) {
        let sum = 0
        for (let i = 0; i < ingredients.length; i++) {
            let ing = ingredients[i]
            if (ing.indexOf("#color:") === 0) {
                sum += getColorTagMinBase(ing.substring(7))
            } else {
                sum += getAlcoholOrIngredientPrice(ing)
            }
        }
        return sum
    }

    let SHAKER_RECIPES = {
        "kaleidoscope_tavern:allium_garden": [
            ["#color:light_purple", "minecraft:allium", "minecraft:sugar"],
            ["#color:dark_purple", "minecraft:allium", "fruitsdelight:lemon_slice"]
        ],
        "kaleidoscope_tavern:bloody_mary": [["#color:red", "farmersdelight:tomato", "vintagedelight:salt_dust"]],
        "kaleidoscope_tavern:brass_heart": [
            ["#color:gold", "minecraft:honeycomb", "minecraft:glow_berries"],
            ["#color:orange", "minecraft:honeycomb", "fruitsdelight:orange"]
        ],
        "kaleidoscope_tavern:depth_charge": [
            ["#color:blue", "#color:light_purple", "youkaishomecoming:ice_cube"],
            ["#color:dark_blue", "#color:light_blue", "minecraft:prismarine_shard"]
        ],
        "kaleidoscope_tavern:emerald": [["#color:green", "collectorsreap:lime_slice", "minecraft:apple"]],
        "kaleidoscope_tavern:godfather": [
            ["#color:red", "#color:gold", "neapolitan:vanilla_pods"],
            ["#color:brown", "neapolitan:vanilla_pods", "minecraft:sugar"]
        ],
        "kaleidoscope_tavern:grasshopper": [
            ["#color:green", "neapolitan:mint_leaves", "farmersdelight:milk_bottle"],
            ["#color:aqua", "neapolitan:mint_candies", "farmersdelight:milk_bottle"]
        ],
        "kaleidoscope_tavern:mojito": [["#color:white", "collectorsreap:lime_slice", "neapolitan:mint_leaves"]],
        "kaleidoscope_tavern:nether_special": [
            ["#color:red", "mynethersdelight:bullet_pepper", "minecraft:nether_wart"]
        ],
        "kaleidoscope_tavern:screwdriver": [
            ["#color:yellow", "fruitsdelight:orange", "minecraft:sugar"],
            ["#color:white", "fruitsdelight:orange", "youkaishomecoming:ice_cube"]
        ],
        "kaleidoscope_tavern:sculk_special": [
            ["#color:blue", "minecraft:echo_shard", "minecraft:sculk_vein"],
            ["#color:dark_blue", "minecraft:echo_shard", "minecraft:sculk"]
        ],
        "kaleidoscope_tavern:white_lady": [
            ["#color:white", "fruitsdelight:lemon_slice", "minecraft:sugar"],
            ["#color:aqua", "fruitsdelight:lemon_slice", "minecraft:honeycomb"]
        ],

        "kaleidoscope_world_liquor:around_the_world": [
            [
                "kaleidoscope_world_liquor:maotai",
                "kaleidoscope_world_liquor:skyy_vodka",
                "ends_delight:chorus_fruit_grain"
            ]
        ],
        "kaleidoscope_world_liquor:gin_tonic": [
            [
                "kaleidoscope_world_liquor:bombay_sapphire_gin",
                "kaleidoscope_world_liquor:tonic_water",
                "collectorsreap:lime_slice"
            ]
        ],
        "kaleidoscope_world_liquor:highball": [
            ["kaleidoscope_world_liquor:jack_daniel", "ends_delight:dragon_breath_soda", "iceandfire:pixie_dust"],
            ["kaleidoscope_world_liquor:johnnie_walker", "ends_delight:dragon_breath_soda", "iceandfire:pixie_dust"]
        ],
        "kaleidoscope_world_liquor:jerk": [
            [
                "kaleidoscope_world_liquor:bamboo_leaf_green_liquor",
                "mynethersdelight:bullet_pepper",
                "irons_spellbooks:arcane_essence"
            ]
        ],
        "kaleidoscope_world_liquor:long_island_iced_tea": [
            [
                "kaleidoscope_world_liquor:cola",
                "kaleidoscope_world_liquor:bombay_sapphire_gin",
                "kaleidoscope_world_liquor:spiryt_vodka"
            ],
            [
                "kaleidoscope_world_liquor:bacardi_carta_blanca",
                "kaleidoscope_fruit_brew:tequila",
                "kaleidoscope_world_liquor:absolut_vodka"
            ]
        ],
        "kaleidoscope_world_liquor:pine_colada": [
            ["kaleidoscope_world_liquor:pina_colada", "crabbersdelight:coconut_milk", "mynethersdelight:bullet_pepper"]
        ],
        "kaleidoscope_world_liquor:shrimp_cocktail": [
            ["kaleidoscope_world_liquor:smirnoff_red_vodka", "crabbersdelight:shrimp", "collectorsreap:lime_slice"],
            ["kaleidoscope_world_liquor:dassai", "crabbersdelight:shrimp", "mynethersdelight:bullet_pepper"]
        ]
    }

    Object.keys(SHAKER_RECIPES).forEach(cocktailId => {
        let variants = SHAKER_RECIPES[cocktailId]
        let minCost = null
        for (let i = 0; i < variants.length; i++) {
            let cost = evalShakerRecipeCost(variants[i])
            if (minCost === null || cost < minCost) minCost = cost
        }
        calculatedAlcohol[cocktailId] = Math.round(minCost * 1.35 + 8)
    })

    // 7. 6 种果汁桶（1000mB = 4 份，不计铁桶金属价，保持普通品质倍率）
    let JUICE_BUCKETS = {
        "kaleidoscope_tavern:grape_bucket": "kaleidoscope_tavern:grape_juice",
        "kaleidoscope_tavern:green_grape_bucket": "kaleidoscope_tavern:green_grape_juice",
        "kaleidoscope_tavern:gold_grape_bucket": "kaleidoscope_tavern:gold_grape_juice",
        "kaleidoscope_tavern:ice_grape_bucket": "kaleidoscope_tavern:ice_grape_juice",
        "kaleidoscope_tavern:sweet_berries_bucket": "kaleidoscope_tavern:sweet_berries_juice",
        "kaleidoscope_tavern:glow_berries_bucket": "kaleidoscope_tavern:glow_berries_juice"
    }

    // 将 kaledoscope_world_liquor:kwas_chlebowy 从酒类品质集合分离（仍保留在 FoodIngredientValueDict 供白名单覆盖）
    let kwasPrice = calculatedAlcohol["kaleidoscope_world_liquor:kwas_chlebowy"]
    delete calculatedAlcohol["kaleidoscope_world_liquor:kwas_chlebowy"]
    if (kwasPrice !== undefined) {
        nonAlcoholDrinks["kaleidoscope_world_liquor:kwas_chlebowy"] = kwasPrice
    }

    // 8. 导出全局对象并精确覆盖 global.FoodIngredientValueDict
    global.AlcoholValueDict = calculatedAlcohol
    global.AlcoholItemIdSet = new Set(Object.keys(calculatedAlcohol))
    global.AlcoholQualityMultipliers = [1, 2, 4, 8]

    if (global.FoodIngredientValueDict) {
        Object.keys(calculatedAlcohol).forEach(id => {
            global.FoodIngredientValueDict.set(id, calculatedAlcohol[id])
        })
        Object.keys(nonAlcoholDrinks).forEach(id => {
            global.FoodIngredientValueDict.set(id, nonAlcoholDrinks[id])
        })
        Object.keys(JUICE_BUCKETS).forEach(bucketId => {
            let juiceId = JUICE_BUCKETS[bucketId]
            let fluid250 = BASE_FLUID_COST_250[juiceId] || 3
            global.FoodIngredientValueDict.set(bucketId, Math.round(fluid250 * 4))
        })
    }
})()
