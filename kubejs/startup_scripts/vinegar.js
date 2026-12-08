// priority: 1075
global.CDVinegar = {
    item: "northeast_china_delight:vinegar",
    fluid: "createdelight:vinegar",
    amount: 250,
    container: "minecraft:glass_bottle",
    barrels: [{
        id: "createdelight:tavern_barrel/vinegar",
        base: "minecraft:water",
        ingredients: [
            "#createdelight:vinegar_grains",
            "createdelight:dry_yeast"
        ],
        servings: 16,
        unitTime: 2400
    }, {
        id: "createdelight:tavern_barrel/vinegar_from_mio",
        base: "youkaishomecoming:mio",
        ingredients: ["createdelight:dry_yeast"],
        servings: 16,
        unitTime: 1200
    }],
    // 东北乐事大缸 MAX_ENTRIES = 12，按每瓶 250 mB = 1 份主料 + 1 份干酵母统一为 6 瓶（1500 mB）。
    vat: {
        id: "northeast_china_delight:vat/vinegar",
        waterLayers: 3,
        seconds: 120,
        grainCount: 6,
        yeastCount: 6,
        productMb: 1500
    },
    vatFromMio: {
        id: "createdelight:vat/vinegar_from_mio",
        seconds: 60,
        mioCount: 6,
        yeastCount: 6,
        productMb: 1500
    }
}

if (global.CDStartupJavaClasses.$TavernBarrelRecipes) {
    global.CDVinegar.barrels.forEach(brew => {
        global.CDStartupJavaClasses.$TavernBarrelRecipes.registerFixedBatch(
            brew.id, brew.ingredients.map(() => brew.servings)
        )
    })
}

ItemEvents.modification(event => {
    event.modify(global.CDVinegar.item, item => {
        item.foodProperties = food => {
            food.hunger(0)
            food.saturation(0)
            food.alwaysEdible()
            food.effect("minecraft:blindness", 200, 0, 0.25)
            food.effect("minecraft:slowness", 200, 0, 0.25)
            food.effect("minecraft:mining_fatigue", 200, 0, 0.25)
            food.effect("minecraft:speed", 200, 0, 0.15)
            food.effect("minecraft:jump_boost", 200, 0, 0.15)
        }
    })
})
