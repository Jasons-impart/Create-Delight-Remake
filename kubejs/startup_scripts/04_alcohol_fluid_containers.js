// priority: 1050
if (global.CDStartupJavaClasses.$ItemFluidContainers) {
    global.CDAlcoholDrinks.concat([global.CDVinegar]).forEach(drink => {
        if (drink.cgt) return
        global.CDStartupJavaClasses.$ItemFluidContainers.registerIfPresent(
            drink.item, drink.fluid, drink.amount, drink.container
        )
    })
    global.CDStartupJavaClasses.$ItemFluidContainers.registerIfPresent(
        "kaleidoscope_world_liquor:cola", "createdelight:cola", 250, "minecraft:glass_bottle"
    )
    global.CDStartupJavaClasses.$ItemFluidContainers.registerIfPresent(
        "kaleidoscope_world_liquor:tonic_water", "createdelight:tonic_water", 250, "minecraft:glass_bottle"
    )
}

StartupEvents.postInit(() => {
    const drinks = global.CDAlcoholDrinks.filter(drink => drink.cgt)
    if (!drinks.length) return

    // CGT 动态注册酒液，注册结束后按物品查询真实 ID，包含重名时使用的路径。
    const catalog = Java.loadClass("com.yision.creategearsandtavern.content.fluids.drink.CGTDrinkCatalog")
    const fluids = Java.loadClass("com.yision.creategearsandtavern.registry.CGTFluids")
    const registry = global.CDStartupJavaClasses.ForgeRegistries.FLUIDS
    drinks.forEach(drink => {
        const definition = catalog.byItem(Item.of(drink.item).getItem())
        const entry = definition == null ? null : fluids.getEntry(definition.drinkId())
        if (entry == null) throw new Error("CGT drink fluid is missing for " + drink.item)
        drink.fluid = registry.getKey(entry.source()).toString()
        if (drink.drunk !== false) global.CDStartupJavaClasses.$AlcoholDrinks.registerFluid(drink.fluid)
    })
})
