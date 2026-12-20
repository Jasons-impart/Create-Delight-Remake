// Unified structure chest loot balancing.
// Jar-verified chest tables in this pass:
// - idas_forge-1.12.1+1.20.1.jar -> data/idas/loot_tables/chests (140 tables)
// - integrated_villages-1.3.0+1.20.1-forge.jar -> data/integrated_villages/loot_tables/chests (151 tables)
// - Northstar-0.5.4+1.20.1.jar -> data/northstar/loot_tables/chests (3 tables)
//
// Goals:
// 1) Make IDAS chest loot richer.
// 2) Align integrated village special chests with the same progression.
// 3) Add themed crops to integrated village living/farming chests.
// 4) Add space-tech flavor to Northstar and matching IDAS space loot.

function applyIdasLoot(event) {
    IDAS_CHEST_TABLES.forEach(id => {
        const tier = tierForTable(id)
        addLootPools(event, id, combinePools(
            buildTechPools(id, tier),
            buildCurrencyPools(id, tier)
        ))
    })
}

function applyIntegratedVillageLoot(event) {
    let integratedCropTableCount = 0

    Object.keys(INTEGRATED_VILLAGE_TABLES_BY_THEME).forEach(theme => {
        const crops = INTEGRATED_VILLAGE_THEMES[theme].crops
        INTEGRATED_VILLAGE_TABLES_BY_THEME[theme].forEach(id => {
            const tier = tierForTable(id)
            addLootPools(event, id, combinePools(
                buildVillageCropPools(id, crops),
                buildCurrencyPools(id, tier)
            ))
            integratedCropTableCount += 1
        })
    })

    INTEGRATED_VILLAGE_BONUS_TABLES.forEach(id => {
        addLootPools(event, id, buildTechPools(id, 2))
    })

    // console.info(`[unified_loot] integrated village crop tables updated: ${integratedCropTableCount}`)
}

function applyNorthstarLoot(event) {
    NORTHSTAR_CHEST_TABLES.forEach(id => {
        const tier = Math.max(2, tierForTable(id))
        addLootPools(event, id, combinePools(
            buildTechPools(id, tier),
            buildNorthstarSpacePools(id),
            buildCurrencyPools(id, tier)
        ))
    })

    IDAS_SPACE_TABLES.forEach(id => {
        addLootPools(event, id, buildNorthstarSpacePools(id))
    })
}

function applyLegacyDungeonLoot(event) {
    // Existing extra targets kept to preserve prior unified-loot behavior.
    INTEGRATED_STRONGHOLD_TABLES.forEach(id => {
        const tier = Math.max(2, tierForTable(id))
        addLootPools(event, id, combinePools(
            buildTechPools(id, tier),
            buildCurrencyPools(id, tier)
        ))
    })

    KAISYN_TABLES
        .filter(id => id.indexOf("/outpost/") !== -1)
        .forEach(id => {
            const tier = Math.max(1, tierForTable(id))
            addLootPools(event, id, combinePools(
                [
                {
                    name: "outpost_armament",
                    rolls: [1, 1],
                    entries: [
                        ["minecraft:arrow", 30, 8],
                        ["minecraft:string", 18, 3],
                        ["minecraft:iron_nugget", 12, 4],
                        ["minecraft:crossbow", 2],
                    ],
                },
                ],
                buildCurrencyPools(id, tier)
            ))
        })
}

LootJS.modifiers(event => {
    applyIdasLoot(event)
    applyIntegratedVillageLoot(event)
    applyNorthstarLoot(event)
    applyLegacyDungeonLoot(event)
})
