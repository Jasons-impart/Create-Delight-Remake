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

// 客户端首次生成资源时也可能需要按物品解析 CGT 的重名酒液。
global.CDAlcoholFluidId = drink => {
    if (!drink.cgt || drink.fluid) return drink.fluid
    const catalog = Java.loadClass("com.yision.creategearsandtavern.content.fluids.drink.CGTDrinkCatalog")
    const fluids = Java.loadClass("com.yision.creategearsandtavern.registry.CGTFluids")
    const definition = catalog.byItem(Item.of(drink.item).getItem())
    const entry = definition == null ? null : fluids.getEntry(definition.drinkId())
    if (entry == null) return null
    const id = global.CDStartupJavaClasses.ForgeRegistries.FLUIDS.getKey(entry.source())
    return id == null ? null : id.toString()
}

StartupEvents.postInit(() => {
    global.CDAlcoholDrinks.filter(drink => drink.cgt).forEach(drink => {
        drink.fluid = global.CDAlcoholFluidId(drink)
        if (!drink.fluid) throw new Error("CGT drink fluid is missing for " + drink.item)
        if (drink.drunk !== false) global.CDStartupJavaClasses.$AlcoholDrinks.registerFluid(drink.fluid)
    })
})
