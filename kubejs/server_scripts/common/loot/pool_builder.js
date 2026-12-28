function normalizeRolls(rolls) {
    if (Array.isArray(rolls)) {
        const minRolls = Math.max(0, Math.floor(rolls[0] || 0))
        const rawMaxRolls = rolls[1] == null ? minRolls : Math.floor(rolls[1])
        const maxRolls = Math.max(minRolls, rawMaxRolls)
        return [minRolls, maxRolls]
    }

    const fixedRolls = Math.max(0, Math.floor(rolls || 0))
    return [fixedRolls, fixedRolls]
}

function normalizeCountSpec(countSpec) {
    if (Array.isArray(countSpec)) {
        let minCount = Math.max(1, Math.floor(countSpec[0] || 1))
        let rawMaxCount = countSpec[1] == null ? minCount : Math.floor(countSpec[1])
        let maxCount = Math.max(minCount, rawMaxCount)
        if (minCount === maxCount) return minCount
        return [minCount, maxCount]
    }

    let fixedCount = Math.max(1, Math.floor(countSpec || 1))
    return fixedCount
}

function countSpecsMatch(leftCountSpec, rightCountSpec) {
    if (Array.isArray(leftCountSpec) && Array.isArray(rightCountSpec)) {
        return leftCountSpec[0] === rightCountSpec[0] && leftCountSpec[1] === rightCountSpec[1]
    }

    return leftCountSpec === rightCountSpec
}

function buildWeightedItems(entries) {
    let mergedEntries = []
    let weightedItems = []
    let entryIndex
    let mergedKeyIndex
    let sourceEntry
    let sourceItemId
    let sourceWeightValue
    let sourceCountSpec
    let mergedEntry
    let pooledEntry
    let pooledItemCountSpec
    let entryWasMerged
    let lootEntry
    let countFunctionJson

    for (entryIndex = 0; entryIndex < entries.length; entryIndex++) {
        sourceEntry = entries[entryIndex]
        sourceItemId = sourceEntry[0]
        sourceWeightValue = Math.max(0, Math.round(sourceEntry[1] || 0))
        sourceCountSpec = normalizeCountSpec(sourceEntry[2] || 1)
        if (!sourceItemId || sourceWeightValue <= 0) {
            continue
        }

        entryWasMerged = false
        for (mergedKeyIndex = 0; mergedKeyIndex < mergedEntries.length; mergedKeyIndex++) {
            mergedEntry = mergedEntries[mergedKeyIndex]
            if (mergedEntry.itemId === sourceItemId && countSpecsMatch(mergedEntry.countSpec, sourceCountSpec)) {
                mergedEntry.weight += sourceWeightValue
                entryWasMerged = true
                break
            }
        }

        if (!entryWasMerged) {
            mergedEntries.push({
                itemId: sourceItemId,
                countSpec: sourceCountSpec,
                weight: sourceWeightValue
            })
        }
    }

    for (mergedKeyIndex = 0; mergedKeyIndex < mergedEntries.length; mergedKeyIndex++) {
        pooledEntry = mergedEntries[mergedKeyIndex]
        pooledItemCountSpec = pooledEntry.countSpec

        try {
            if (Array.isArray(pooledItemCountSpec)) {
                lootEntry = LootEntry.of(Item.of(pooledEntry.itemId)).withWeight(pooledEntry.weight)
                countFunctionJson = {
                    "function": "minecraft:set_count",
                    "count": {
                        "type": "minecraft:uniform",
                        "min": pooledItemCountSpec[0],
                        "max": pooledItemCountSpec[1]
                    },
                    "add": false
                }
                lootEntry.customFunction(countFunctionJson)
            } else {
                lootEntry = LootEntry.of(Item.of(pooledEntry.itemId, pooledItemCountSpec)).withWeight(
                    pooledEntry.weight
                )
            }

            weightedItems.push(lootEntry)
        } catch (error) {
            console.warn(`[unified_loot] skipped invalid pooled item '${pooledEntry.itemId}': ${error}`)
        }
    }

    return weightedItems
}

function addLootPools(event, tableId, poolConfigs) {
    if (!poolConfigs || poolConfigs.length === 0) return

    let normalizedTableId = toLootTableId(tableId)
    let modifier = null
    let appliedPoolCount = 0
    let poolIndex
    let currentPoolConfig
    let currentRollRange
    let currentWeightedItems
    let currentPoolName

    for (poolIndex = 0; poolIndex < poolConfigs.length; poolIndex++) {
        currentPoolConfig = poolConfigs[poolIndex]
        if (!currentPoolConfig || !currentPoolConfig.entries || currentPoolConfig.entries.length === 0) {
            continue
        }

        currentRollRange = normalizeRolls(currentPoolConfig.rolls)
        if (currentRollRange[1] <= 0) {
            continue
        }

        currentWeightedItems = buildWeightedItems(currentPoolConfig.entries)
        currentPoolName = currentPoolConfig.name || "unnamed"
        if (currentWeightedItems.length === 0) {
            console.warn(`[unified_loot] skipped empty pool '${currentPoolName}' for ${normalizedTableId}`)
            continue
        }

        if (modifier == null) {
            modifier = event.addLootTableModifier(normalizedTableId)
        }

        modifier.pool(
            (function (rollRangeValue, weightedItemsValue) {
                return function (groupedPool) {
                    groupedPool.rolls(rollRangeValue)
                    groupedPool.addWeightedLoot(weightedItemsValue)
                }
            })(currentRollRange, currentWeightedItems)
        )

        appliedPoolCount += 1
        // console.info(
        //     `[unified_loot] pool applied: ${normalizedTableId}, pool=${currentPoolName}, entries=${currentWeightedItems.length}, rolls=${currentRollRange[0]}-${currentRollRange[1]}`
        // )
    }

    if (appliedPoolCount === 0) {
        console.warn(`[unified_loot] no valid pools for ${normalizedTableId}`)
    }
}
