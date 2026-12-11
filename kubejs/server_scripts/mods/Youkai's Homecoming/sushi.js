let SushiTable = {}
/**
 *
 * @param {Internal.VariantModelPart} part
 * @param {string} id
 * @param {Internal.Ingredient_} ingrdient
 * @returns {Internal.VariantModelPart$Entry}
 */
SushiTable.addMappingFromIngredient = function (part, id, ingrdient) {
    return part["addMapping(java.lang.String,java.util.function.Supplier)"](id, () => Ingredient.of(ingrdient))
}
/**
 *
 * @param {string} id
 * @param {string} path
 * @param {Internal.Ingredient_} ingredient
 * @param {VariantModelPart[]} parts
 */
SushiTable.addBulk = function (id, path, ingredient, parts) {
    parts.forEach(part => {
        SushiTable.addMappingFromIngredient(part, id, ingredient).tex(`youkaishomecoming:block/table/${path}`)
    })
}

// 用例
// SushiTable.addMappingFromIngredient(global.CDServerJavaClasses.$TableItemManager.SUSHI_TOP, "sculk_sensor_tendril", "silentsdelight:sculk_sensor_tendril")

// const {HOSOMAKI_INGREDIENT, FUTOMAKI_INGREDIENT, CAL_INGREDIENT} = global.CDServerJavaClasses.$TableItemManager
// let rolls = [HOSOMAKI_INGREDIENT, FUTOMAKI_INGREDIENT, CAL_INGREDIENT]
// SushiTable.addBulk("squid_tentacles", "ingredient/squid_tentacles", "#oceanic_delight:squid_tentacles", rolls);

//global.CDServerJavaClasses.$FoodModelHelper用例
// let model = global.CDServerJavaClasses.$FoodModelHelper.hosomaki("sculk_sensor_tendril_roll") //取物品id的path
// global.CDServerJavaClasses.$FoodModelHelper.map("silentsdelight:sculk_sensor_tendril_roll", model)
ServerEvents.recipes(e => {
    const {
        SUSHI_SAUCE,
        HOSOMAKI_SAUCE,
        FUTOMAKI_SAUCE,
        CAL_SAUCE,
        CAL_TOP_SAUCE,
        HOSOMAKI_INGREDIENT,
        FUTOMAKI_INGREDIENT,
        CAL_INGREDIENT,
        GUNKAN_TOP,
        SUSHI_TOP,
        CAL_COVER
    } = global.CDServerJavaClasses.$TableItemManager
    // 酱汁
    let sauces = [SUSHI_SAUCE, HOSOMAKI_SAUCE, FUTOMAKI_SAUCE, CAL_SAUCE, CAL_TOP_SAUCE]
    // 寿司卷馅料
    let rools = [HOSOMAKI_INGREDIENT, FUTOMAKI_INGREDIENT, CAL_INGREDIENT]

    remove_recipes_id(e, ["farmersdelight:salmon_roll", "farmersdelight:cod_roll"])
    const { youkaishomecoming } = e.recipes
    youkaishomecoming
        .cuisine_mixed(
            "youkaishomecoming:california_roll",
            "youkaishomecoming:california",
            "create_bic_bit:mayonnaise_bottle",
            ["#forge:slices/cucumber", "youkaishomecoming:tamagoyaki_slice", "youkaishomecoming:imitation_crab"]
        )
        .id("createdelight:california_roll")
    SushiTable.addBulk("mayonnaise", "sauce/mayonnaise", "create_bic_bit:mayonnaise_bottle", sauces)
    youkaishomecoming
        .cuisine_ordered("2x youkaishomecoming:tobiko_gunkan", "youkaishomecoming:gunkan", ["#forge:roe"])
        .id("createdelight:tobiko_gunkan")
    SushiTable.addMappingFromIngredient(CAL_COVER, "roe", "#forge:roe")
    SushiTable.addMappingFromIngredient(GUNKAN_TOP, "roe", "#forge:roe")
    youkaishomecoming
        .cuisine_ordered("2x culturaldelights:pufferfish_roll", "youkaishomecoming:sushi", ["#forge:pufferfish"])
        .id("createdelight:pufferfish_roll")
    SushiTable.addMappingFromIngredient(SUSHI_TOP, "pufferfish", "#forge:pufferfish")
    youkaishomecoming
        .cuisine_ordered("2x createdelight:fugu_roll", "youkaishomecoming:sushi", [
            "crabbersdelight:cooked_pufferfish_slice"
        ])
        .id("createdelight:fugu_roll")
    SushiTable.addMappingFromIngredient(SUSHI_TOP, "cooked_pufferfish", "crabbersdelight:cooked_pufferfish_slice")
    youkaishomecoming
        .cuisine_ordered("2x collectorsreap:uni_roll", "youkaishomecoming:gunkan", ["collectorsreap:uni"])
        .id("createdelight:uni_roll")
    SushiTable.addMappingFromIngredient(GUNKAN_TOP, "uni", "collectorsreap:uni")
    youkaishomecoming
        .cuisine_ordered("2x culturaldelights:tropical_roll", "youkaishomecoming:sushi", ["#forge:tropical"])
        .id("createdelight:tropical_roll")
    SushiTable.addMappingFromIngredient(SUSHI_TOP, "tropical", "#forge:tropical")
    youkaishomecoming
        .cuisine_ordered("2x oceanic_delight:shrimp_roll", "youkaishomecoming:sushi", [
            "#forge:shrimps",
            "minecraft:dried_kelp"
        ])
        .id("createdelight:shrimp_roll")
    SushiTable.addMappingFromIngredient(SUSHI_TOP, "shrimp", "#forge:shrimps")
    youkaishomecoming
        .cuisine_ordered("2x culturaldelights:calamari_roll", "youkaishomecoming:sushi", [
            "#oceanic_delight:squid_tentacles",
            "minecraft:dried_kelp"
        ])
        .id("createdelight:calamari_roll")
    SushiTable.addMappingFromIngredient(SUSHI_TOP, "squid", "#oceanic_delight:squid_tentacles")
    youkaishomecoming
        .cuisine_ordered("2x cavedelight:musubi", "youkaishomecoming:sushi", [
            "#cavedelight:slam",
            "minecraft:dried_kelp"
        ])
        .id("createdelight:musubi")
    SushiTable.addMappingFromIngredient(SUSHI_TOP, "slam", "#cavedelight:slam")
    youkaishomecoming
        .cuisine_ordered("2x collectorsreap:clam_roll", "youkaishomecoming:sushi", ["#forge:raw_clam"])
        .id("createdelight:clam_roll")
    SushiTable.addMappingFromIngredient(SUSHI_TOP, "clam", "#forge:raw_clam")
    youkaishomecoming
        .cuisine_ordered("2x cavedelight:trilocaris_roll", "youkaishomecoming:sushi", [
            "cavedelight:raw_trilocaris_slice"
        ])
        .id("createdelight:trilocaris_roll")
    SushiTable.addMappingFromIngredient(SUSHI_TOP, "trilocaris", "cavedelight:raw_trilocaris_slice")
    youkaishomecoming
        .cuisine_ordered("2x createdelight:radgill_sushi", "youkaishomecoming:sushi", ["#createdelight:raw_radgill"])
        .id("createdelight:radgill_sushi")
    SushiTable.addMappingFromIngredient(SUSHI_TOP, "radgill", "#createdelight:raw_radgill")
    youkaishomecoming
        .cuisine_ordered("farmersdelight:kelp_roll", "youkaishomecoming:hosomaki", [
            "northeast_china_delight:soy_sauce",
            "minecraft:carrot"
        ])
        .id("createdelight:kelp_roll")
    youkaishomecoming
        .cuisine_ordered("silentsdelight:sculk_sensor_tendril_roll", "youkaishomecoming:hosomaki", [
            "northeast_china_delight:soy_sauce",
            "silentsdelight:sculk_sensor_tendril"
        ])
        .id("createdelight:sculk_sensor_tendril_roll")
    SushiTable.addBulk("tendril", "ingredient/tendril", "silentsdelight:sculk_sensor_tendril", rools)
    global.CDServerJavaClasses.$FoodModelHelper.map(
        "silentsdelight:sculk_sensor_tendril_roll",
        global.CDServerJavaClasses.$FoodModelHelper.hosomaki("sculk_sensor_tendril_roll")
    )
    youkaishomecoming
        .cuisine_mixed(
            "oceanic_delight:sea_pickle_roll",
            "youkaishomecoming:futomaki",
            "northeast_china_delight:soy_sauce",
            [
                "#oceanic_delight:squid_tentacles",
                "#oceanic_delight:squid_tentacles",
                "#forge:sea_pickles",
                "#forge:sea_pickles"
            ]
        )
        .id("createdelight:sea_pickle_roll")
    SushiTable.addBulk("sea_pickle", "ingredient/sea_pickle", "#forge:sea_pickles", rools)
    SushiTable.addBulk("squid", "ingredient/squid", "#oceanic_delight:squid_tentacles", rools)
    global.CDServerJavaClasses.$FoodModelHelper.map(
        "oceanic_delight:sea_pickle_roll",
        global.CDServerJavaClasses.$FoodModelHelper.futomaki("sea_pickle_roll")
    )
    youkaishomecoming
        .cuisine_mixed(
            "culturaldelights:midori_roll",
            "youkaishomecoming:futomaki",
            "northeast_china_delight:soy_sauce",
            [
                "youkaishomecoming:cucumber_slice",
                "youkaishomecoming:cucumber_slice",
                "culturaldelights:cut_avocado",
                "culturaldelights:cut_avocado"
            ]
        )
        .id("createdelight:midori_roll")
    SushiTable.addBulk("avocado", "ingredient/avocado", "culturaldelights:cut_avocado", rools)
    global.CDServerJavaClasses.$FoodModelHelper.map(
        "culturaldelights:midori_roll",
        global.CDServerJavaClasses.$FoodModelHelper.futomaki("midori_roll")
    )
    youkaishomecoming
        .cuisine_mixed(
            "culturaldelights:chicken_roll",
            "youkaishomecoming:futomaki",
            "northeast_china_delight:soy_sauce",
            [
                ["minecraft:carrot", "minecraft:beetroot"],
                ["minecraft:carrot", "minecraft:beetroot"],
                "#forge:cooked_chicken",
                "#forge:cooked_chicken"
            ]
        )
        .id("createdelight:chicken_roll")
    SushiTable.addBulk("chicken", "ingredient/chicken", "#forge:cooked_chicken", rools)
    global.CDServerJavaClasses.$FoodModelHelper.map(
        "culturaldelights:chicken_roll",
        global.CDServerJavaClasses.$FoodModelHelper.futomaki("chicken_roll")
    )
    youkaishomecoming
        .cuisine_mixed(
            "alexscaves:deep_sea_sushi_roll",
            "youkaishomecoming:futomaki",
            "northeast_china_delight:soy_sauce",
            [
                "alexscaves:tripodfish",
                "alexscaves:sea_pig",
                "alexscaves:lanternfish",
                "youkaishomecoming:cucumber_slice"
            ]
        )
        .id("createdelight:deep_sea_sushi_roll")
    SushiTable.addBulk("tripodfish", "ingredient/tripodfish", "alexscaves:tripodfish", rools)
    SushiTable.addBulk("sea_pig", "ingredient/sea_pig", "alexscaves:sea_pig", rools)
    SushiTable.addBulk("lanternfish", "ingredient/lanternfish", "alexscaves:lanternfish", rools)
    global.CDServerJavaClasses.$FoodModelHelper.map(
        "alexscaves:deep_sea_sushi_roll",
        global.CDServerJavaClasses.$FoodModelHelper.futomaki("deep_sea_roll")
    )
    youkaishomecoming
        .cuisine_ordered("youkaishomecoming:roe_california_roll", "youkaishomecoming:california_roll", ["#forge:roe"])
        .id("createdelight:roe_california_roll")
})
