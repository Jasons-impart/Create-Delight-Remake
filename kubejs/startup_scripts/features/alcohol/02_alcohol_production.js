// priority: 1000
// 酒醪属于加工原料，不加入成品酒清单、饮酒行为或 JEED 效果来源。
global.CDAlcoholWorts = [
    { fluid: "createdelight:amethyst_tequila_wort", color: 0xa596cf },
    { fluid: "createdelight:catacombs_wine_wort", color: 0xa23333 },
    { fluid: "createdelight:ice_venom_wine_wort", color: 0x33ccff },
    { fluid: "createdelight:ghastly_spirits_wort", color: 0x85b9ba },
    { fluid: "createdelight:grain_wort", color: 0xdfb76b },
    { fluid: "createdelight:rice_wort", color: 0xe2dac1 },
    { fluid: "createdelight:scarlet_mist_wort", color: 0xa22442 }
]
// 同一份投料定义供服务端组装配方、客户端查询 JEI 用量。
global.CDTavernBarrelBatches = (() => {
    const tavern = "kaleidoscope_tavern:"
    const fruitBrew = "kaleidoscope_fruit_brew:"
    const worldLiquor = "kaleidoscope_world_liquor:"
    const cgt = "creategearsandtavern:"
    const bottle = tavern + "empty_bottle"
    const glass = "minecraft:glass_bottle"
    const yeast = "createdelight:dry_yeast"
    const water = "minecraft:water"
    const sugar = "minecraft:sugar"
    const honeycomb = "minecraft:honeycomb"
    const apple = "minecraft:apple"
    const mint = "neapolitan:mint_leaves"
    const vanilla = "neapolitan:vanilla_pods"
    const petals = "minecraft:pink_petals"
    const brownSugar = "bakeries:brown_sugar_cube"
    const oats = "vintagedelight:raw_oats"
    const lemon = "fruitsdelight:lemon_slice"
    const lime = "collectorsreap:lime"
    const wheat = "ratatouille:wheat_kernels"
    const corn = "culturaldelights:corn_kernels"
    const grainWort = "createdelight:grain_wort"
    const molasses = "cosmopolitan:molasses"
    const grapeJuice = tavern + "grape_juice"
    const greenGrapeJuice = tavern + "green_grape_juice"
    const goldGrapeJuice = tavern + "gold_grape_juice"
    const iceGrapeJuice = tavern + "ice_grape_juice"
    const sweetBerriesJuice = tavern + "sweet_berries_juice"
    const glowBerriesJuice = tavern + "glow_berries_juice"
    const appleJuice = fruitBrew + "apple_juice"
    const wine = cgt + "wine"
    const rum = cgt + "rum"
    const vodka = cgt + "vodka"
    const whiskey = cgt + "whiskey"
    const appleCider = cgt + "apple_cider"
    const daiginjo = "youkaishomecoming:daiginjo"

    function batch(item, id, container, base, flavors, unitTime, addYeast) {
        return {
            item: item,
            container: container,
            barrel: {
                id: id,
                base: base,
                ingredients: addYeast ? flavors.concat(yeast) : flavors,
                unitTime: unitTime,
                servings: 16
            }
        }
    }

    const tavernBatches = [
        ["brandy", wine, [apple, brownSugar], 3600],
        ["carignan", grapeJuice, ["minecraft:sweet_berries", "fruitsdelight:hawberry"], 6000],
        ["champagne", grapeJuice, [tavern + "green_grape", sugar], 4800],
        ["glowflower_brew", glowBerriesJuice, ["minecraft:glowstone_dust", "minecraft:glow_lichen"], 6000],
        ["honey_wine", goldGrapeJuice, [honeycomb, "minecraft:dandelion"], 6000],
        ["ice_wine", iceGrapeJuice, [tavern + "ice_grape"], 4800],
        ["luminous_bride", glowBerriesJuice, ["minecraft:glow_ink_sac", "minecraft:amethyst_shard"], 4800],
        ["madame_shexiang", goldGrapeJuice, ["minecraft:gold_nugget", "festival_delicacies:fennel"], 6000],
        ["miners_star", goldGrapeJuice, ["minecraft:iron_nugget", "minecraft:glowstone_dust"], 6000],
        ["molotov", "minecraft:lava", ["#mynethersdelight:hot_spice"], 7200],
        ["mother_snow", iceGrapeJuice, ["minecraft:snowball", mint], 4800],
        ["plum_wine", appleJuice, ["fruitsdelight:bayberry", brownSugar], 4800],
        ["polaris_sweet_white", iceGrapeJuice, ["minecraft:packed_ice", honeycomb], 4800],
        ["red_queen", sweetBerriesJuice, ["minecraft:redstone", "minecraft:red_mushroom"], 4800],
        ["riesling_dry_white", greenGrapeJuice, [apple, lemon], 4800],
        ["rum", molasses, ["minecraft:sugar_cane", brownSugar], 6000],
        ["sakura_wine", grapeJuice, [petals, "fruitsdelight:peach"], 6000],
        ["sauvignon_blanc_dry_white", greenGrapeJuice, [lime, mint], 4800],
        ["sherry", goldGrapeJuice, [oats, brownSugar], 4800],
        ["sunset_glow", goldGrapeJuice, ["fruitsdelight:orange", "minecraft:blaze_powder"], 6000],
        ["sweet_berry_wine", sweetBerriesJuice, ["minecraft:sweet_berries", honeycomb], 4800],
        ["vodka", water, ["minecraft:potato", wheat], 6000],
        ["whiskey", grainWort, [wheat, corn], 6000],
        ["wine", grapeJuice, [tavern + "grape"], 6000]
    ].map(entry =>
        batch(
            tavern + entry[0],
            tavern + "barrel/" + entry[0],
            bottle,
            entry[1],
            entry[2],
            entry[3],
            entry[0] !== "molotov"
        )
    )

    const fruitBrewFlavors = {
        apple_cider: [4800, [apple, sugar]],
        bayberry_wine: [4800, ["fruitsdelight:bayberry", sugar]],
        blueberry_wine: [6000, ["minecraft:glow_berries", "minecraft:amethyst_shard"]],
        cranberry_wine: [4800, ["minecraft:sweet_berries", sugar]],
        durian_wine: [6000, ["fruitsdelight:durian_flesh", "minecraft:brown_mushroom"]],
        fig_wine: [4800, [honeycomb, oats]],
        glowberry_wine: [6000, ["minecraft:glow_berries", "minecraft:glow_lichen"]],
        hamimelon_wine: [4800, [mint, vanilla]],
        hawberry_wine: [4800, ["fruitsdelight:hawberry", sugar]],
        kiwi_wine: [4800, [lime, mint]],
        lemon_wine: [6000, [honeycomb, lemon]],
        lychee_wine: [6000, [petals, vanilla]],
        mango_wine: [6000, ["fruitsdelight:mango", "mynethersdelight:bullet_pepper"]],
        mangosteen_wine: [6000, ["fruitsdelight:lychee", honeycomb]],
        orange_wine: [6000, [lemon, sugar]],
        peach_wine: [4800, [petals, honeycomb]],
        pear_wine: [4800, [vanilla, honeycomb]],
        persimmon_wine: [4800, ["fruitsdelight:persimmon", brownSugar]],
        pineapple_wine: [4800, ["crabbersdelight:coconut_halve", sugar]],
        tequila: [6000, ["minecraft:charcoal", "collectorsreap:lime_slice"]]
    }
    const fruitBrewBatches = global.CDKaleidoscopeFruitBrewDrinks.map(drink => {
        const path = drink.item.split(":")[1]
        const flavor = fruitBrewFlavors[path]
        return batch(drink.item, tavern + "barrel/" + path, drink.container, drink.juice, flavor[1], flavor[0], true)
    })

    const charcoal = "minecraft:charcoal"
    const worldLiquorBatches = global.CDWorldLiquorDrinks.length
        ? [
              ["absolut_vodka", vodka, [wheat, "ends_delight:chorus_fruit_grain"], 4800],
              ["bacardi_carta_blanca", rum, ["minecraft:sugar_cane", charcoal], 3600],
              [
                  "bamboo_leaf_green_liquor",
                  "youkaishomecoming:hakutsuru",
                  ["minecraft:bamboo", "festival_delicacies:fennel"],
                  4800
              ],
              ["bombay_sapphire_gin", vodka, ["minecraft:spruce_leaves", lemon, lime], 4800],
              ["dassai", daiginjo, ["fruitsdelight:pear", "minecraft:ice"], 4800],
              ["smc:friends_drink", wine, ["#forge:concrete_powders", "minecraft:brick"], 4800],
              ["jack_daniel", whiskey, [corn, charcoal], 4800],
              ["johnnie_walker", whiskey, [oats, "cosmopolitan:wheatgrass", "minecraft:gold_nugget"], 4800],
              ["kwas_chlebowy", water, ["createdelight:oat_bread", sugar], 4800],
              ["lafite_1982", wine, [tavern + "ice_grape", "collectorsreap:pomegranate"], 4800],
              [
                  "maotai",
                  daiginjo,
                  ["northeast_china_delight:sour_corn_kernels", wheat, "minecraft:phantom_membrane"],
                  4800
              ],
              ["pina_colada", rum, ["crabbersdelight:coconut_halve", "fruitsdelight:pineapple_slice"], 3600],
              ["skyy_vodka", vodka, ["vintagedelight:salt_dust", "minecraft:glow_ink_sac"], 4800],
              ["smirnoff_red_vodka", vodka, [charcoal, honeycomb], 4800],
              ["spiryt_vodka", vodka, ["create:wheat_flour", "crabbersdelight:crab_claw"], 4800],
              ["strongbow", appleCider, [apple, lemon], 3600]
          ].map(entry => {
              const name = entry[0]
              const item = name.includes(":") ? name : worldLiquor + name
              const id = worldLiquor + "barrel/" + item.split(":")[1]
              return batch(item, id, bottle, entry[1], entry[2], entry[3], true)
          })
        : []

    const chorus = ["#forge:chorus_fruits", "minecraft:chorus_fruit", "ends_delight:chorus_fruit_grain"]
    const externalBatches = [
        batch(
            "ends_delight:chorus_fruit_wine",
            "createdelight:tavern_barrel/chorus_fruit_wine",
            glass,
            water,
            [chorus, chorus, sugar],
            7200,
            true
        )
    ]
    const wortDrinks = [
        "farmers_spell:amethyst_tequila",
        "farmers_spell:catacombs_wine",
        "farmers_spell:ice_venom_wine",
        "dungeonsdelight:ghastly_spirits"
    ]
    wortDrinks.forEach(item => {
        const path = item.split(":")[1]
        // 每批前置加工累计 320 tick，酒桶再用 9280 tick。
        externalBatches.push(
            batch(item, "createdelight:tavern_barrel/" + path, glass, "createdelight:" + path + "_wort", [], 9280, true)
        )
    })

    return {
        tavern: tavernBatches,
        fruitBrew: fruitBrewBatches,
        worldLiquor: worldLiquorBatches,
        external: externalBatches
    }
})()

global.CDTavernFermentedDrinks = global.CDTavernBarrelBatches.external
    .concat(global.CDYoukaiDrinks)
    .map(drink => drink.item)

const tavernBatches = global.CDTavernBarrelBatches
tavernBatches.tavern
    .concat(tavernBatches.fruitBrew, tavernBatches.worldLiquor, tavernBatches.external, global.CDYoukaiDrinks)
    .forEach(drink => {
        const brew = drink.barrel
        global.CDStartupJavaClasses.$TavernBarrelRecipes.registerFixedBatch(
            brew.id,
            brew.ingredients.map(() => brew.servings)
        )
    })
if (global.CDStartupJavaClasses.$TavernBarrelFluidOutput) {
    global.CDTavernFermentedDrinks.forEach(item => {
        global.CDStartupJavaClasses.$TavernBarrelFluidOutput.allowFixedOutputIfPresent(item)
    })
    if (!Platform.isLoaded("creategearsandtavern")) {
        tavernBatches.fruitBrew.forEach(drink => {
            global.CDStartupJavaClasses.$TavernBarrelFluidOutput.allowFixedOutputIfPresent(drink.item)
        })
    }
}
