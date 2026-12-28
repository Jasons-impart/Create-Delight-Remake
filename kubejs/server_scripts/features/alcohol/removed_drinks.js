// priority: -1100
const retiredDrinkItems = global.CDRetiredDrinkItems

function retiredDrinkFluidIds() {
    const sources = [
        "farmersrespite:apple_cider",
        "farmersrespite:strong_apple_cider",
        "farmersrespite:long_apple_cider",
        "create_central_kitchen:apple_cider",
        "youkaishomecoming:dassai",
        "youkaishomecoming:mead",
        "brewinandchewin:mead",
        "brewinandchewin:vodka",
        "brewinandchewin:bloody_mary",
        "brewinandchewin:rice_wine",
        "northeast_china_delight:kvass"
    ].concat(global.CDRemovedWineCups)
    const fluids = sources.slice()
    const registry = global.CDServerJavaClasses.$ForgeRegistries.FLUIDS
    sources.forEach(id => {
        const fluid = registry.getValue(global.CDServerJavaClasses.$ResourceLocation.tryParse(id))
        if (fluid instanceof global.CDServerJavaClasses.$FlowingFluid) {
            const flowingId = registry.getKey(fluid.getFlowing())
            if (flowingId) fluids.push(flowingId.toString())
        }
    })
    return fluids
}

// 统一清单不生成这些旧酒的物流配方，这里清理上游数据中的输入和输出。
ServerEvents.recipes(event => {
    const removed = retiredDrinkItems.concat(retiredDrinkFluidIds()).map(id => '"' + id + '"')
    const ids = []
    event.forEachRecipe({}, recipe => {
        const json = recipe.json.toString()
        if (removed.some(id => json.indexOf(id) !== -1)) ids.push(recipe.getId())
    })
    remove_recipes_id(event, ids)
})

ServerEvents.tags("item", event => {
    event.removeAllTagsFrom(retiredDrinkItems.filter(id => Item.exists(id)))
})

ServerEvents.tags("fluid", event => {
    const fluids = retiredDrinkFluidIds()
    event.removeAllTagsFrom(fluids)
    event.add("c:hidden_from_recipe_viewers", fluids)
})

ServerEvents.tags("block", event => {
    event.removeAllTagsFrom(global.CDRemovedWineCups.map(id => id + "_bottle"))
})

const retiredDrinkReplacements = {
    "northeast_china_delight:kvass": "kaleidoscope_world_liquor:kwas_chlebowy",
    "farmersdelight:apple_cider": "kaleidoscope_fruit_brew:apple_cider",
    "farmersrespite:strong_apple_cider": "kaleidoscope_fruit_brew:apple_cider",
    "farmersrespite:long_apple_cider": "kaleidoscope_fruit_brew:apple_cider",
    "youkaishomecoming:dassai": "kaleidoscope_world_liquor:dassai",
    "youkaishomecoming:mead": "kaleidoscope_tavern:honey_wine",
    "brewinandchewin:mead": "kaleidoscope_tavern:honey_wine",
    "brewinandchewin:vodka": "kaleidoscope_tavern:vodka",
    "brewinandchewin:bloody_mary": "kaleidoscope_tavern:bloody_mary",
    "brewinandchewin:rice_wine": "youkaishomecoming:hakutsuru",
    "dungeonsdelight:liveroot_beer": "cosmopolitan:root_beer",
    "youkaishomecoming:red_wine": "kaleidoscope_tavern:wine",
    "youkaishomecoming:red_wine_bottle": "kaleidoscope_tavern:wine",
    "youkaishomecoming:white_wine": "kaleidoscope_tavern:riesling_dry_white",
    "youkaishomecoming:white_wine_bottle": "kaleidoscope_tavern:riesling_dry_white",
    "youkaishomecoming:burgundy": "kaleidoscope_tavern:carignan",
    "youkaishomecoming:burgundy_bottle": "kaleidoscope_tavern:carignan",
    "youkaishomecoming:champagne": "kaleidoscope_tavern:champagne",
    "youkaishomecoming:champagne_bottle": "kaleidoscope_tavern:champagne",
    "youkaishomecoming:van_allen": "kaleidoscope_tavern:luminous_bride",
    "youkaishomecoming:van_allen_bottle": "kaleidoscope_tavern:luminous_bride"
}

LootJS.modifiers(event => {
    const modifier = event.addLootTableModifier(/.*/)
    Object.keys(retiredDrinkReplacements).forEach(oldItem => {
        const replacement = retiredDrinkReplacements[oldItem]
        if (Item.exists(oldItem) && Item.exists(replacement)) {
            modifier.replaceLoot(oldItem, replacement, true)
        }
    })
})

MoreJSEvents.villagerTrades(event => {
    TradeUtil.removeVillagerTradesByItems(event, retiredDrinkItems)

    if (Item.exists("kaleidoscope_world_liquor:kwas_chlebowy")) {
        event
            .addTrade(
                "northeast_china_delight:side_dish_merchant",
                5,
                ["8x createdelightcore:copper_coin"],
                "kaleidoscope_world_liquor:kwas_chlebowy"
            )
            .maxUses(12)
            .villagerExperience(30)
    }
    if (Item.exists("kaleidoscope_fruit_brew:apple_cider")) {
        event
            .addTrade(
                "chefsdelight:delightcook",
                3,
                ["2x createdelightcore:copper_coin"],
                "kaleidoscope_fruit_brew:apple_cider"
            )
            .maxUses(12)
            .villagerExperience(10)
    }
})
