function buildChestTables(namespace, groups) {
    const tables = []
    Object.keys(groups).forEach(root => {
        groups[root].forEach(entry => {
            tables.push(`${namespace}/chests/${root}/${entry}`)
        })
    })
    return tables
}

function buildMirroredChestTables(namespace, themes) {
    const tablesByTheme = {}
    Object.keys(themes).forEach(theme => {
        const themeTables = []
        themes[theme].suffixes.forEach(suffix => {
            themeTables.push(`${namespace}/chests/${theme}/${theme}${suffix}`)
        })
        tablesByTheme[theme] = themeTables
    })
    return tablesByTheme
}

function flattenTableGroups(groups) {
    const tables = []
    Object.keys(groups).forEach(key => {
        groups[key].forEach(tableId => {
            tables.push(tableId)
        })
    })
    return tables
}

function hasKey(id, keys) {
    return keys.some(key => id.indexOf(key) !== -1)
}

function collectTablesWithKeys(tableIds, keys) {
    return tableIds.filter(tableId => hasKey(tableId, keys))
}

function combinePools() {
    const combined = []
    let sourcePoolList
    let sourceIndex
    let poolIndex
    for (sourceIndex = 0; sourceIndex < arguments.length; sourceIndex++) {
        sourcePoolList = arguments[sourceIndex] || []
        for (poolIndex = 0; poolIndex < sourcePoolList.length; poolIndex++) {
            combined.push(sourcePoolList[poolIndex])
        }
    }
    return combined
}

function toLootTableId(id) {
    if (id.indexOf(":") !== -1) return id
    const splitIndex = id.indexOf("/")
    if (splitIndex === -1) return id
    return id.substring(0, splitIndex) + ":" + id.substring(splitIndex + 1)
}

const IDAS_CHEST_GROUPS = {
    "abandonedhouse": ["abandonedhouse", "abandonedhouse_create", "abandonedhouse_library"],
    "ancient_mines": ["minesbasic", "minescreate", "mineshall"],
    "ancient_portal": ["ancient_portal_nether", "ancient_portal_overworld"],
    "ancient_statue": [
        "ancient_statue_jungle",
        "ancient_statue_treasure_desert",
        "ancient_statue_treasure_jungle",
        "ancient_statue_treasure_plains"
    ],
    "apothecary_abode": ["apothecary_abode", "apothecary_abode_books"],
    "archmages_tower": ["archmages_tower", "archmages_tower_library", "archmages_tower_treasure"],
    "bazaar": ["bazaar", "bazaar_food", "bazaar_tools"],
    "bearclaw_inn": ["bearclaw_inn_bedroom", "bearclaw_inn_food"],
    "beekeepers_house": ["beekeepers_bedroom", "beekeepers_food", "beekeepers_tools"],
    "botanist": ["botanist", "botanist_bedroom", "botanist_food"],
    "brickhouse": ["brickhouse", "brickhouse_library", "brickhouse_windmill"],
    "castle": ["castle", "castle_bedroom", "castle_food", "castle_library", "castle_throne"],
    "collectors_museum": [
        "museum_basic",
        "museum_bedroom",
        "museum_farm",
        "museum_food",
        "museum_jail",
        "museum_library",
        "museum_space",
        "museum_treasure"
    ],
    "cottage": ["cottage"],
    "desert_pyramid": [
        "desert_pyramid",
        "desert_pyramid_library",
        "desert_pyramid_surface",
        "desert_pyramid_tomb",
        "desert_pyramid_tools",
        "desert_pyramid_treasure"
    ],
    "dig_site": ["dig_site", "dig_site_desert", "dig_site_tools", "dig_site_treasure"],
    "dread_citadel": ["dread_citadel", "dread_citadel_library", "dread_citadel_throne"],
    "enchantingtower": [
        "enchantingtower_basic",
        "enchantingtower_basic_ars",
        "enchantingtower_library",
        "enchantingtower_top",
        "enchantingtower_top_ars"
    ],
    "farmhouse": ["farmhouse", "farmhouse_bedroom", "farmhouse_food", "farmhouse_mill"],
    "fishermans_lodge": ["fishermans_lodge", "fishermans_lodge_tools"],
    "frozen_crypt": ["frozen_crypt"],
    "haunted_manor": [
        "haunted_manor",
        "haunted_manor_library",
        "haunted_manor_tools",
        "haunted_manor_treasure",
        "if_haunted_manor"
    ],
    "hermits_hollow": ["hollow_bedroom", "hollow_food"],
    "hunters_cabin": ["hunters_cabin", "hunters_cabin_library", "hunters_cabin_tools"],
    "labyrinth": [
        "if_labyrinth_tomb",
        "labyrinth",
        "labyrinth_croc",
        "labyrinth_library",
        "labyrinth_tomb",
        "labyrinth_treasure"
    ],
    "mason_house": ["mason_house", "mason_house_bedroom", "mason_house_food"],
    "necromancers_spire": ["necromancers_spire"],
    "nexus": ["nexus"],
    "pillager_camp": ["pillager_camp"],
    "pillager_fortress": ["pillager_basic", "pillager_bedroom", "pillager_jail", "pillager_library"],
    "redhorn_guild": ["redhorn_guild", "redhorn_guild_bedroom", "redhorn_guild_tools"],
    "ruined_church": ["ruined_church"],
    "ruined_fort": ["ruined_fort"],
    "ruins_of_the_deep": [
        "ruins_basic",
        "ruins_bedroom",
        "ruins_create",
        "ruins_food",
        "ruins_library",
        "ruins_ocean",
        "ruins_tools",
        "ruins_treasure"
    ],
    "sirens_cove": ["sirens_cove"],
    "sunken_ship": ["sunken_ship_supply", "sunken_ship_treasure"],
    "the_log": ["the_log", "the_log_tools"],
    "tinkers_citadel": [
        "tinkers_citadel",
        "tinkers_citadel_bedroom",
        "tinkers_citadel_create",
        "tinkers_citadel_library",
        "tinkers_citadel_tools",
        "tinkers_citadel_vault"
    ],
    "tinkers_workshop": [
        "tinkers_workshop",
        "tinkers_workshop_basic",
        "tinkers_workshop_bedroom",
        "tinkers_workshop_tools",
        "tinkers_workshop_vault"
    ],
    "train_ruins": ["train_ruins", "train_ruins_bedroom", "train_ruins_create"],
    "tree_of_wisdom": ["tree_of_wisdom"],
    "treetop_tavern": ["treetop_tavern", "treetop_tavern_bedroom", "treetop_tavern_food", "treetop_tavern_tools"],
    "windswept_shrine": ["windswept_shrine"],
    "winter_wagon": ["winter_wagon", "winter_wagon_tools"],
    "witches_treestump": ["witches_treestump"],
    "wizardtower": ["wizardtower_basic", "wizardtower_library", "wizardtower_top"]
}

// Note: "shepard" matches the jar's actual file names.
const INTEGRATED_VILLAGE_THEMES = {
    "airship_village": {
        suffixes: [
            "",
            "_bedroom",
            "_blacksmith",
            "_cartographer",
            "_cleric",
            "_create",
            "_farmhouse",
            "_fletcher",
            "_kitchen",
            "_leatherworker",
            "_library",
            "_mason",
            "_shepard",
            "_treasure"
        ],
        crops: ["createcafe:coffee_beans", "create_bic_bit:sunflower_seeds", "supplementaries:flax_seeds"]
    },
    "cabin_village": {
        suffixes: [
            "",
            "_bedroom",
            "_blacksmith",
            "_cartographer",
            "_cleric",
            "_farmhouse",
            "_fisherman",
            "_fletcher",
            "_kitchen",
            "_leatherworker",
            "_library",
            "_mason",
            "_shepard"
        ],
        crops: ["vintagedelight:oat_seeds", "minecraft:pumpkin_seeds", "minecraft:beetroot_seeds"]
    },
    "clockwork_village": {
        suffixes: [
            "",
            "_bedroom",
            "_blacksmith",
            "_cartographer",
            "_cleric",
            "_farmhouse",
            "_fisherman",
            "_fletcher",
            "_kitchen",
            "_leatherworker",
            "_library",
            "_mason",
            "_shepard"
        ],
        crops: ["create_bic_bit:sunflower_seeds", "frycooks_delight:canola_seeds", "minecraft:wheat_seeds"]
    },
    "kutcha_village": {
        suffixes: [
            "",
            "_bedroom",
            "_blacksmith",
            "_cartographer",
            "_cleric",
            "_farmhouse",
            "_fisherman",
            "_fletcher",
            "_kitchen",
            "_leatherworker",
            "_library",
            "_mason",
            "_shepard"
        ],
        crops: [
            "festival_delicacies:garlic_chive_seeds",
            "festival_delicacies:eggplant_seeds",
            "culturaldelights:cucumber_seeds"
        ]
    },
    "marketstead_village": {
        suffixes: [
            "",
            "_bedroom",
            "_blacksmith",
            "_butcher",
            "_cleric",
            "_create",
            "_farmhouse",
            "_fisherman",
            "_fletcher",
            "_kitchen",
            "_leatherworker",
            "_library",
            "_mason",
            "_tomb"
        ],
        crops: ["farmersdelight:cabbage_seeds", "farmersdelight:tomato_seeds", "corn_delight:corn_seeds"]
    },
    "mediterranean_village": {
        suffixes: [
            "",
            "_bedroom",
            "_blacksmith",
            "_butcher",
            "_create",
            "_farmhouse",
            "_kitchen",
            "_library",
            "_shepard",
            "_treasure"
        ],
        crops: ["culturaldelights:avocado_pit"]
    },
    "minka_village": {
        suffixes: [
            "",
            "_bedroom",
            "_blacksmith",
            "_cartographer",
            "_cleric",
            "_farmhouse",
            "_fisherman",
            "_fletcher",
            "_kitchen",
            "_library",
            "_treasure"
        ],
        crops: [
            "createdelight:adzuki_beans_seed",
            "festival_delicacies:chinese_cabbage_seeds",
            "festival_delicacies:fennel_seeds"
        ]
    },
    "mossy_mounds": {
        suffixes: [
            "",
            "_bedroom",
            "_blacksmith",
            "_cartographer",
            "_cleric",
            "_farmhouse",
            "_fisherman",
            "_fletcher",
            "_kitchen",
            "_leatherworker",
            "_library",
            "_mason",
            "_shepard",
            "_treasure"
        ],
        crops: ["supplementaries:flax_seeds", "collectorsreap:pomegranate_seeds", "collectorsreap:lime_seeds"]
    },
    "oasis_village": {
        suffixes: [
            "",
            "_bedroom",
            "_blacksmith",
            "_cartographer",
            "_cleric",
            "_farmhouse",
            "_kitchen",
            "_leatherworker",
            "_library",
            "_mason",
            "_shepard"
        ],
        crops: ["createcafe:cassava_seeds", "collectorsreap:lime_seeds", "culturaldelights:cucumber_seeds"]
    },
    "pirate_village": {
        suffixes: [
            "",
            "_bedroom",
            "_blacksmith",
            "_cartographer",
            "_cleric",
            "_create",
            "_farmhouse",
            "_kitchen",
            "_leatherworker",
            "_library",
            "_mason",
            "_shepard",
            "_treasure"
        ],
        crops: ["corn_delight:corn_seeds", "frycooks_delight:canola_seeds", "minecraft:melon_seeds"]
    },
    "swamp_village": {
        suffixes: [
            "",
            "_armorer",
            "_bedroom",
            "_blacksmith",
            "_butcher",
            "_cleric",
            "_create",
            "_farmhouse",
            "_fisherman",
            "_fletcher",
            "_kitchen",
            "_leatherworker",
            "_library",
            "_mason",
            "_tomb"
        ],
        crops: ["culturaldelights:eggplant_seeds", "festival_delicacies:fennel_seeds", "neapolitan:strawberry_pips"]
    },
    "tavern_village": {
        suffixes: [
            "",
            "_bedroom",
            "_blacksmith",
            "_butcher",
            "_create",
            "_farmhouse",
            "_kitchen",
            "_library",
            "_shepard",
            "_treasure"
        ],
        crops: ["frycooks_delight:canola_seeds", "vintagedelight:cucumber_seeds", "farmersdelight:rice_panicle"]
    }
}

const NORTHSTAR_CHEST_TABLES = [
    "northstar:chests/lunar_base_chest",
    "northstar:chests/martian_base_chest",
    "northstar:chests/martian_base_seed_chest"
]

const INTEGRATED_STRONGHOLD_TABLES = [
    "integrated_stronghold/chests/armory",
    "integrated_stronghold/chests/bedroom",
    "integrated_stronghold/chests/brewing",
    "integrated_stronghold/chests/crypt",
    "integrated_stronghold/chests/dining_hall",
    "integrated_stronghold/chests/enchanting",
    "integrated_stronghold/chests/farm",
    "integrated_stronghold/chests/grand_library",
    "integrated_stronghold/chests/intersection",
    "integrated_stronghold/chests/maze",
    "integrated_stronghold/chests/mine",
    "integrated_stronghold/chests/nether_portal",
    "integrated_stronghold/chests/prison",
    "integrated_stronghold/chests/sanctorum",
    "integrated_stronghold/chests/secret_lab",
    "integrated_stronghold/chests/storage",
    "integrated_stronghold/chests/stronghold",
    "integrated_stronghold/chests/torture_chamber",
    "integrated_stronghold/chests/treasure"
]

const KAISYN_TABLES = [
    "kaisyn/outpost/common/armory",
    "kaisyn/outpost/common/food",
    "kaisyn/outpost/exclusives/outpost_beach_barrel",
    "kaisyn/outpost/exclusives/outpost_mediterranean_barrel",
    "kaisyn/outpost/exclusives/outpost_rustic_barrel",
    "kaisyn/village/exclusives/village_classic_blacksmith",
    "kaisyn/village/exclusives/village_mediterranean_house",
    "kaisyn/village/exclusives/village_piglin_barrel",
    "kaisyn/village/exclusives/village_piglin_house",
    "kaisyn/village/exclusives/village_wandering_trader_hut",
    "kaisyn/village/village_badlands_house",
    "kaisyn/village/village_jungle_house",
    "kaisyn/village/village_mushroom_house",
    "kaisyn/village/village_swamp_house"
]

const IDAS_CHEST_TABLES = buildChestTables("idas", IDAS_CHEST_GROUPS)
const INTEGRATED_VILLAGE_TABLES_BY_THEME = buildMirroredChestTables("integrated_villages", INTEGRATED_VILLAGE_THEMES)
const INTEGRATED_VILLAGE_TABLES = flattenTableGroups(INTEGRATED_VILLAGE_TABLES_BY_THEME)
const INTEGRATED_VILLAGE_BONUS_TABLES = collectTablesWithKeys(INTEGRATED_VILLAGE_TABLES, ["_treasure", "_tomb"])
const IDAS_SPACE_TABLES = ["idas/chests/collectors_museum/museum_space"]
