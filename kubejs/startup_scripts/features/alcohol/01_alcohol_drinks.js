// priority: 1100
// 基液、第三档伴随效果及无 CGT 时的回退酒液颜色来自森罗果酿 1.0.2。
const fruitBrewUsesCgt = Platform.isLoaded("creategearsandtavern")
global.CDKaleidoscopeFruitBrewDrinks = Platform.isLoaded("kaleidoscope_fruit_brew")
    ? [
          ["apple_cider", 0xffe471, ["minecraft:absorption"], "kaleidoscope_fruit_brew:apple_juice"],
          ["bayberry_wine", 0x841843, ["fruitsdelight:leaf_piercing"]],
          ["blueberry_wine", 0x4f1e85, ["fruitsdelight:brightening", "minecraft:night_vision"]],
          ["cranberry_wine", 0xdf5458, ["fruitsdelight:shrinking"]],
          ["durian_wine", 0xdeae00, ["fruitsdelight:alienating", "fruitsdelight:suspicious_smell"]],
          ["fig_wine", 0xf2ac38, ["fruitsdelight:digesting"]],
          ["glowberry_wine", 0xf1be5d, ["minecraft:glowing"], "kaleidoscope_tavern:glow_berries_juice"],
          ["hamimelon_wine", 0xffcd71, ["minecraft:health_boost"]],
          ["hawberry_wine", 0xbf1d1d, ["fruitsdelight:appetizing"]],
          ["kiwi_wine", 0x89d90d, ["fruitsdelight:cycling"]],
          ["lemon_wine", 0xdba40e, ["minecraft:haste", "fruitsdelight:refreshing"]],
          ["lychee_wine", 0xd192bc, ["minecraft:strength"]],
          ["mango_wine", 0xff8200, ["minecraft:strength", "fruitsdelight:rage_aura"]],
          ["mangosteen_wine", 0xc05375, ["fruitsdelight:sliding"]],
          ["orange_wine", 0xf2ac52, ["minecraft:regeneration", "fruitsdelight:recovering"]],
          ["peach_wine", 0xdd5e4b, ["fruitsdelight:heal_aura"]],
          ["pear_wine", 0xd5d279, ["fruitsdelight:lozenge"]],
          ["persimmon_wine", 0xe15f1e, ["fruitsdelight:astringent"]],
          ["pineapple_wine", 0xd49600, ["minecraft:speed", "fruitsdelight:sweetening"]],
          ["tequila", 0x5daf8d, ["minecraft:regeneration"], "kaleidoscope_fruit_brew:cactus_juice"]
      ].map(entry => ({
          item: "kaleidoscope_fruit_brew:" + entry[0],
          fluid: fruitBrewUsesCgt ? null : "createdelight:kaleidoscope_fruit_brew_" + entry[0],
          amount: 250,
          container: "kaleidoscope_tavern:empty_bottle",
          color: fruitBrewUsesCgt ? undefined : entry[1],
          cgt: fruitBrewUsesCgt,
          tavernEffects: entry[2],
          juice: entry[3] || "kaleidoscope_fruit_brew:" + entry[0].replace(/_wine$/, "_juice")
      }))
    : []

// JEED 参考瓶酒第三档与杯装特调第一档，含整合包的 drink_effect 覆写。
// 此处只登记效果 ID。酸梅汤、嗨棒、金汤力和椰林飘香的基础时长由各自的 datamap 读取，再由品质规则换算。
const worldLiquorTipsy = "kaleidoscope_tavern:slightly_tipsy"
const worldLiquorBottleEffects = {
    absolut_vodka: [
        worldLiquorTipsy,
        "kaleidoscope_world_liquor:reverse_gravity",
        "minecraft:slow_falling",
        "minecraft:resistance"
    ],
    bacardi_carta_blanca: [
        worldLiquorTipsy,
        "kaleidoscope_world_liquor:treasure_sense",
        "minecraft:haste",
        "minecraft:luck"
    ],
    bamboo_leaf_green_liquor: [
        worldLiquorTipsy,
        "minecraft:invisibility",
        "kaleidoscope_tavern:grass_stealth",
        "minecraft:speed"
    ],
    bombay_sapphire_gin: [worldLiquorTipsy, "kaleidoscope_world_liquor:multi_jump"],
    cool_tea: ["minecraft:weakness", "minecraft:slow_falling", "kaleidoscope_world_liquor:frost_walker"],
    dassai: [worldLiquorTipsy, "kaleidoscope_world_liquor:luck"],
    "smc:friends_drink": [worldLiquorTipsy, "smc:ohh_ye_ye", "farmersdelight:comfort", "minecraft:speed"],
    "smc:ice_tea": ["minecraft:weakness", "minecraft:slow_falling", "smc:elbow_strike"],
    jack_daniel: [worldLiquorTipsy, "kaleidoscope_world_liquor:beheading"],
    johnnie_walker: [worldLiquorTipsy, "kaleidoscope_world_liquor:treasure_guide"],
    kwas_chlebowy: ["minecraft:weakness", "kaleidoscope_world_liquor:ground_crit"],
    lafite_1982: [worldLiquorTipsy, "minecraft:health_boost", "minecraft:regeneration"],
    maotai: [
        worldLiquorTipsy,
        "minecraft:levitation",
        "minecraft:slow_falling",
        "minecraft:strength",
        "minecraft:resistance"
    ],
    pina_colada: [
        worldLiquorTipsy,
        "kaleidoscope_world_liquor:boating_master",
        "minecraft:water_breathing",
        "minecraft:dolphins_grace"
    ],
    skyy_vodka: [worldLiquorTipsy, "kaleidoscope_world_liquor:hostile_detection", "minecraft:night_vision"],
    smirnoff_red_vodka: [worldLiquorTipsy, "minecraft:hero_of_the_village"],
    sour_plum: ["minecraft:weakness", "kaleidoscope_world_liquor:tequila"],
    spiryt_vodka: [worldLiquorTipsy, "kaleidoscope_world_liquor:captain_gift"],
    strongbow: [worldLiquorTipsy, "minecraft:absorption", "minecraft:regeneration"]
}
const worldLiquorCocktailEffects = {
    around_the_world: ["kaleidoscope_world_liquor:crazy"],
    gin_tonic: ["kaleidoscope_world_liquor:continuous_heal"],
    highball: ["kaleidoscope_world_liquor:creative_flight"],
    jerk: ["kaleidoscope_world_liquor:explosion"],
    long_island_iced_tea: ["kaleidoscope_world_liquor:respawn"],
    pine_colada: ["kaleidoscope_world_liquor:double_damage"],
    shrimp_cocktail: ["kaleidoscope_world_liquor:level_boost"]
}

function worldLiquorDrinks(effects, barrel) {
    return Object.keys(effects).map(path => ({
        item: path.includes(":") ? path : "kaleidoscope_world_liquor:" + path,
        fluid: null,
        amount: 250,
        container: barrel ? "kaleidoscope_tavern:empty_bottle" : "kaleidoscope_tavern:empty_glassware",
        cgt: Platform.isLoaded("creategearsandtavern"),
        tavernEffects: effects[path],
        drunk: effects[path].includes(worldLiquorTipsy),
        barrel: barrel
    }))
}

global.CDWorldLiquorDrinks = Platform.isLoaded("kaleidoscope_world_liquor")
    ? worldLiquorDrinks(worldLiquorBottleEffects, true).concat(worldLiquorDrinks(worldLiquorCocktailEffects, false))
    : []

const youkaiRice = "farmersdelight:rice"
const youkaiRiceWort = "createdelight:rice_wort"
global.CDYoukaiDrinks = Platform.isLoaded("youkaishomecoming")
    ? [
          ["mio", "minecraft:glass_bottle", [youkaiRice, "minecraft:sugar"]],
          ["sparrow_sake", "minecraft:bamboo", [youkaiRice, "vintagedelight:raw_oats", "minecraft:feather"]],
          ["kiku", "minecraft:bowl", [youkaiRice, "minecraft:brown_mushroom", "minecraft:oxeye_daisy"]],
          ["hakutsuru", "minecraft:bowl", [youkaiRice, "youkaishomecoming:white_tea_leaves"]],
          ["kappa_village", "minecraft:bowl", [youkaiRice, "vintagedelight:cucumber", "neapolitan:mint_leaves"]],
          ["suigei", "minecraft:bowl", [youkaiRice, "minecraft:dried_kelp", "fruitsdelight:lemon_slice"]],
          ["daiginjo", "minecraft:bowl", [youkaiRice, "minecraft:ice"], youkaiRiceWort, 7200],
          [
              "tengu_tango",
              "minecraft:bowl",
              [youkaiRice, "fruitsdelight:hawberry", "vintagedelight:ghost_pepper"],
              "minecraft:water",
              7200
          ],
          [
              "full_moons_eve",
              "minecraft:bowl",
              [youkaiRice, "youkaishomecoming:udumbara_flower"],
              "kaleidoscope_tavern:glow_berries_juice",
              7200
          ],
          [
              "wind_priestesses",
              "minecraft:glass_bottle",
              [youkaiRice, "youkaishomecoming:matcha", "youkaishomecoming:lime_circle_danmaku"],
              "minecraft:water",
              7200
          ],
          [
              "scarlet_mist",
              "minecraft:glass_bottle",
              ["collectorsreap:pomegranate"],
              "createdelight:scarlet_mist_wort",
              9600
          ]
      ].map(entry => {
          const path = entry[0]
          const item = "youkaishomecoming:" + path
          return {
              item: item,
              fluid: item,
              amount: 250,
              container: entry[1],
              barrel: {
                  id: "createdelight:tavern_barrel/youkaishomecoming/" + path,
                  ingredients: entry[2].concat("createdelight:dry_yeast"),
                  base: entry[3] || "minecraft:water",
                  unitTime: entry[4] || 6000,
                  servings: 16
              }
          }
      })
    : []

// 酒类统一清单：颜色取物品贴图中的酒体主色，可直接手动调整 color。
// color 只用于本包新增的纯流体；已有原生流体保持原注册。
global.CDAlcoholDrinks = [
    {
        "item": "fruitsdelight:bellini_cocktail",
        "fluid": "fruitsdelight:bellini_cocktail",
        "amount": 250,
        "container": "minecraft:glass_bottle"
    },
    {
        "item": "ends_delight:chorus_fruit_wine",
        "fluid": "create_central_kitchen:chorus_fruit_wine",
        "amount": 250,
        "container": "minecraft:glass_bottle",
        "fillingId": "ends_delight:filling/chorus_fruit_wine",
        "emptyingId": "ends_delight:emptying/chorus_fruit_wine"
    },
    {
        "item": "brewinandchewin:beer",
        "fluid": "brewinandchewin:beer",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "brewinandchewin:dread_nog",
        "fluid": "brewinandchewin:dread_nog",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "brewinandchewin:egg_grog",
        "fluid": "brewinandchewin:egg_grog",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "brewinandchewin:pale_jane",
        "fluid": "brewinandchewin:pale_jane",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "brewinandchewin:red_rum",
        "fluid": "brewinandchewin:red_rum",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "brewinandchewin:saccharine_rum",
        "fluid": "brewinandchewin:saccharine_rum",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "brewinandchewin:salty_folly",
        "fluid": "brewinandchewin:salty_folly",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "brewinandchewin:steel_toe_stout",
        "fluid": "brewinandchewin:steel_toe_stout",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "brewinandchewin:strongroot_ale",
        "fluid": "brewinandchewin:strongroot_ale",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "cosmopolitan:cosmopolitan_cocktail",
        "fluid": "createdelight:cosmopolitan_cosmopolitan_cocktail",
        "amount": 250,
        "container": "minecraft:glass_bottle",
        "color": 0xf54d8b
    },
    {
        "item": "cosmopolitan:enchanted_cosmopolitan_cocktail",
        "fluid": "createdelight:cosmopolitan_enchanted_cosmopolitan_cocktail",
        "amount": 250,
        "container": "minecraft:glass_bottle",
        "color": 0xf34e9c
    },
    {
        "item": "cosmopolitan:cachaca",
        "fluid": "cosmopolitan:cachaca",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "cosmopolitan:exotic_mirage",
        "fluid": "cosmopolitan:exotic_mirage",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "cosmopolitan:generic_romance",
        "fluid": "cosmopolitan:generic_romance",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "cosmopolitan:green_beer",
        "fluid": "cosmopolitan:green_beer",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "cosmopolitan:morning_fog",
        "fluid": "cosmopolitan:morning_fog",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "cosmopolitan:neverending_night",
        "fluid": "cosmopolitan:neverending_night",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "cosmopolitan:steeleaf_nectar",
        "fluid": "cosmopolitan:steeleaf_nectar",
        "amount": 250,
        "container": "minecraft:glass_bottle"
    },
    {
        "item": "brewinandchewin:glittering_grenadine",
        "fluid": "brewinandchewin:glittering_grenadine",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "brewinandchewin:kombucha",
        "fluid": "brewinandchewin:kombucha",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "brewinandchewin:withering_dross",
        "fluid": "brewinandchewin:withering_dross",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "collectorsreap:deific_blood",
        "fluid": "collectorsreap:deific_blood",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "collectorsreap:hermits_sour",
        "fluid": "collectorsreap:hermits_sour",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "collectorsreap:rose_moon",
        "fluid": "collectorsreap:rose_moon",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "collectorsreap:reanimators_garden",
        "fluid": "collectorsreap:reanimators_garden",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "collectorsreap:heavens_cream",
        "fluid": "collectorsreap:heavens_cream",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "cosmopolitan:wildberry_punch",
        "fluid": "cosmopolitan:wildberry_punch",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "cosmopolitan:smoggy_aperol",
        "fluid": "cosmopolitan:smoggy_aperol",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "cosmopolitan:twilight_chartreuse",
        "fluid": "cosmopolitan:twilight_chartreuse",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "cosmopolitan:root_beer",
        "fluid": "cosmopolitan:root_beer",
        "amount": 250,
        "container": "brewinandchewin:tankard"
    },
    {
        "item": "cosmopolitan:winter_glogg",
        "fluid": "createdelight:winter_glogg",
        "amount": 250,
        "container": "minecraft:glass_bottle",
        "fillingId": "createdelight:filling/winter_glogg",
        "emptyingId": "createdelight:emptying/winter_glogg"
    },
    {
        "item": "farmers_spell:amethyst_tequila",
        "fluid": "farmers_spell:amethyst_tequila",
        "amount": 250,
        "container": "minecraft:glass_bottle",
        "removeNausea": true
    },
    {
        "item": "farmers_spell:butterbeer",
        "fluid": "createdelight:farmers_spell_butterbeer",
        "amount": 250,
        "container": "minecraft:glass_bottle",
        "removeNausea": true,
        "color": 0xfe9201
    },
    {
        "item": "farmers_spell:catacombs_wine",
        "fluid": "farmers_spell:catacombs_wine",
        "amount": 250,
        "container": "minecraft:glass_bottle",
        "removeNausea": true
    },
    {
        "item": "farmers_spell:ice_venom_wine",
        "fluid": "farmers_spell:ice_venom_wine",
        "amount": 250,
        "container": "minecraft:glass_bottle",
        "removeNausea": true
    },
    {
        "item": "farmers_spell:ink_beer",
        "fluid": "createdelight:farmers_spell_ink_beer",
        "amount": 250,
        "container": "minecraft:glass_bottle",
        "removeNausea": true,
        "color": 0x202020
    },
    {
        "item": "dungeonsdelight:bloody_mary",
        "fluid": "createdelight:dungeonsdelight_bloody_mary",
        "amount": 250,
        "container": "minecraft:glass_bottle",
        "color": 0x782535
    },
    {
        "item": "dungeonsdelight:ghastly_spirits",
        "fluid": "createdelight:dungeonsdelight_ghastly_spirits",
        "amount": 250,
        "container": "minecraft:glass_bottle",
        "color": 0x67a8a9
    },
    {
        "item": "irons_spellbooks:fire_ale",
        "fluid": "createdelight:irons_spellbooks_fire_ale",
        "amount": 250,
        "container": "brewinandchewin:tankard",
        "color": 0x831312,
        "qualityBonuses": [
            { "effect": "minecraft:fire_resistance", "duration": 900, "amplifier": 0, "durationOnly": true },
            { "effect": "minecraft:haste", "duration": 900, "amplifier": 0, "durationOnly": false },
            { "effect": "blackknightarmor:magma_walking", "duration": 900, "amplifier": 0, "durationOnly": true }
        ]
    }
].concat(
    global.CDYoukaiDrinks,
    global.CDKaleidoscopeFruitBrewDrinks,
    global.CDWorldLiquorDrinks.filter(drink => drink.cgt)
)

// 已移除获取方式的原生葡萄酒仅保留注册 ID，不再接入酒类适配。
global.CDRemovedWineCups = [
    "youkaishomecoming:red_wine",
    "youkaishomecoming:white_wine",
    "youkaishomecoming:burgundy",
    "youkaishomecoming:champagne",
    "youkaishomecoming:van_allen"
]
global.CDRemovedWineItems = []
global.CDRemovedWineCups.forEach(item => {
    global.CDRemovedWineItems.push(item, item + "_bottle")
})

global.CDRetiredDrinkItems = [
    "farmersdelight:apple_cider",
    "farmersrespite:strong_apple_cider",
    "farmersrespite:long_apple_cider",
    "youkaishomecoming:dassai",
    "youkaishomecoming:mead",
    "brewinandchewin:mead",
    "brewinandchewin:vodka",
    "brewinandchewin:bloody_mary",
    "brewinandchewin:rice_wine",
    "dungeonsdelight:liveroot_beer",
    "northeast_china_delight:kvass"
].concat(global.CDRemovedWineItems)
