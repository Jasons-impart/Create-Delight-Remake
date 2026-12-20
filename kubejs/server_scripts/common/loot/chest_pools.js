const HIGH_TIER_KEYS = [
    "treasure", "throne", "tomb", "crypt", "dungeon", "citadel", "stronghold",
    "sanctorum", "secret_lab", "maze", "torture", "prison", "armory", "nether_portal",
]

const MID_TIER_KEYS = [
    "library", "blacksmith", "create", "castle", "mines", "temple", "ruins", "tower",
]

// Currency follows a straight 1:10 denomination chain:
// iron -> copper -> gold -> emerald -> netherite.
function currencyTierForTable(id, baseTier) {
    if (
        id.indexOf("vault") !== -1 ||
        id.indexOf("throne") !== -1 ||
        id.indexOf("museum_space") !== -1 ||
        id.indexOf("martian_base_chest") !== -1
    ) {
        return 4
    }

    if (id.indexOf("seed_chest") !== -1) {
        return Math.max(2, baseTier)
    }

    return baseTier
}

function buildCurrencyPools(tableId, baseTier) {
    const tier = currencyTierForTable(tableId, baseTier)

    if (tier >= 4) {
        return [
            {
                name: "currency_hoard",
                rolls: [1, 1],
                entries: [
                    ["createdelightcore:emerald_coin", 15, [1, 2]],
                    ["createdelightcore:gold_coin", 6, [4, 8]],
                    ["createdelightcore:copper_coin", 2, [8, 16]],
                ],
            },
            {
                name: "currency_hoard_bonus",
                rolls: [0, 1],
                entries: [
                    ["createdelightcore:emerald_coin", 10, [1, 3]],
                    ["createdelightcore:gold_coin", 4, [3, 6]],
                    ["createdelightcore:netherite_coin", 1],
                ],
            },
        ]
    }

    if (tier === 3) {
        return [
            {
                name: "currency_cache",
                rolls: [1, 1],
                entries: [
                    ["createdelightcore:gold_coin", 18, [1, 3]],
                    ["createdelightcore:copper_coin", 7, [4, 10]],
                    ["createdelightcore:emerald_coin", 4],
                    ["createdelightcore:iron_coin", 2, [20, 40]],
                ],
            },
            {
                name: "currency_cache_bonus",
                rolls: [0, 1],
                entries: [
                    ["createdelightcore:gold_coin", 12, [2, 4]],
                    ["createdelightcore:emerald_coin", 5],
                    ["createdelightcore:copper_coin", 3, [6, 12]],
                ],
            },
        ]
    }

    if (tier === 2) {
        return [
            {
                name: "currency_pouch",
                rolls: [1, 1],
                entries: [
                    ["createdelightcore:copper_coin", 18, [1, 3]],
                    ["createdelightcore:iron_coin", 8, [10, 20]],
                    ["createdelightcore:gold_coin", 5],
                ],
            },
            {
                name: "currency_pouch_bonus",
                rolls: [0, 1],
                entries: [
                    ["createdelightcore:copper_coin", 14, [2, 4]],
                    ["createdelightcore:gold_coin", 6],
                    ["createdelightcore:iron_coin", 4, [12, 24]],
                ],
            },
        ]
    }

    return [
        {
            name: "currency_loose_change",
            rolls: [1, 1],
            entries: [
                ["createdelightcore:iron_coin", 16, [4, 12]],
                ["createdelightcore:copper_coin", 7, [1, 2]],
            ],
        },
        {
            name: "currency_loose_change_bonus",
            rolls: [0, 1],
            entries: [
                ["createdelightcore:iron_coin", 12, [2, 8]],
                ["createdelightcore:copper_coin", 4],
            ],
        },
    ]
}

function buildTechPools(tableId, tier) {
    const techPools = [
        {
            name: "tech_salvage",
            rolls: [1, 2],
            entries: [
                ["create:andesite_alloy", 28, [1, 6]],
                ["create:electron_tube", 14, [1, 3]],
                ["createaddition:copper_wire", 16, [1, 5]],
                ["createaddition:iron_rod", 14, [1, 4]],
            ],
        },
    ]

    if (tier >= 2) {
        const componentPool = {
            name: "tech_components",
            rolls: [0, 1],
            entries: [
                ["create:brass_ingot", 14, [1, 4]],
                ["createaddition:electrum_ingot", 8, [1, 3]],
                ["createaddition:capacitor", 7, [1, 2]],
                ["createdieselgenerators:engine_piston", 6, [1, 2]],
                ["create_new_age:overcharged_iron", 3, [1, 2]]
            ],
        }

        if (tier === 2) {
            componentPool.entries.push(["create:precision_mechanism", 6])
        }

        techPools.push(componentPool)
    }

    if (tier >= 3) {
        techPools.push({
            name: "tech_relic",
            rolls: [0, 1],
            entries: [
                ["create:precision_mechanism", 10],
                ["create_sa:heat_engine", 5],
                ["northstar:circuit", 5],
                ["createaddition:superconducting_connector", 3],
            ],
        })
    }

    const contextualEntries = []
    if (tableId.indexOf("library") !== -1) {
        contextualEntries.push(["create:schematic", 12])
    }
    if (
        tableId.indexOf("tools") !== -1 ||
        tableId.indexOf("blacksmith") !== -1 ||
        tableId.indexOf("armory") !== -1
    ) {
        contextualEntries.push(["create:wrench", 10])
    }

    if (contextualEntries.length > 0) {
        techPools.push({
            name: "tech_context",
            rolls: [0, 1],
            entries: contextualEntries,
        })
    }

    return techPools
}

function buildNorthstarSpacePools(tableId) {
    const spacePools = [
        {
            name: "space_core",
            rolls: [1, 2],
            entries: [
                ["northstar:liquid_oxygen_bucket", 20],
                ["northstar:lunar_sapphire_shard", 25],
                ["northstar:circuit", 18],
                ["northstar:titanium_nugget", 22, [2, 6]],
            ],
        },
        {
            name: "space_ae_salvage",
            rolls: tableId.indexOf("seed_chest") !== -1 ? [0, 1] : [1, 1],
            entries: [
                ["ae2:certus_quartz_crystal", 18, [1, 4]],
                ["ae2:fluix_crystal", 12, [1, 3]],
                ["ae2:sky_dust", 10, [1, 4]],
                ["ae2:silicon", 14, [1, 3]],
            ],
        },
    ]

    if (tableId.indexOf("martian_base") !== -1) {
        spacePools.push({
            name: "space_martian_tech",
            rolls: [0, 1],
            entries: [
                ["northstar:martian_steel_ingot", 20],
                ["northstar:advanced_circuit", 8],
            ],
        })
    }

    if (tableId.indexOf("martian_base_chest") !== -1) {
        spacePools.push({
            name: "space_ae_processors",
            rolls: [0, 1],
            entries: [
                ["ae2:charged_certus_quartz_crystal", 14, [1, 3]],
                ["ae2:logic_processor", 8],
                ["ae2:calculation_processor", 5],
                ["ae2:engineering_processor", 3],
            ],
        })
    }

    if (tableId.indexOf("seed_chest") !== -1) {
        spacePools.push({
            name: "space_biology",
            rolls: [1, 2],
            entries: [
                ["northstar:dormant_martian_seed", 30],
                ["northstar:dormant_martian_sapling", 18],
                ["northstar:martian_strawberry", 26],
            ],
        })
    }

    return spacePools
}

function tierForTable(id) {
    if (hasKey(id, HIGH_TIER_KEYS)) return 3
    if (hasKey(id, MID_TIER_KEYS)) return 2
    return 1
}

function buildVillageCropPools(tableId, crops) {
    const isAgricultural = (
        tableId.indexOf("farmhouse") !== -1 ||
        tableId.indexOf("kitchen") !== -1 ||
        tableId.indexOf("food") !== -1
    )

    const themeCropEntries = []
    crops.forEach((crop, index) => {
        const themeCropWeight = isAgricultural ? (24 - index * 3) : (14 - index * 2)
        if (themeCropWeight > 3) {
            themeCropEntries.push([crop, themeCropWeight])
        }
    })

    return [
        {
            name: "village_theme_crops",
            rolls: isAgricultural ? [1, 2] : [1, 1],
            entries: themeCropEntries,
        },
    ]
}
