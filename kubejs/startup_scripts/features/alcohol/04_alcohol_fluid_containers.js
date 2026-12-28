// priority: 1050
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

global.CDAlcoholDrinks.forEach(drink => {
    const itemPath = drink.item.replace(":", "/")
    global.CDFixedFluidContainers.define({
        item: drink.item,
        fluid: () => global.CDAlcoholFluidId(drink),
        amount: drink.amount,
        container: drink.container,
        fixedCapability: !drink.cgt,
        filling: !drink.cgt
            ? {
                  id: drink.fillingId || "createdelight:alcohol/filling/" + itemPath,
                  missingOnly: true,
                  order: "container_first"
              }
            : false,
        emptying: !drink.cgt
            ? {
                  id: drink.emptyingId || "createdelight:alcohol/emptying/" + itemPath,
                  missingOnly: true,
                  order: "container_first"
              }
            : false,
        pouring: { kettle: true, keg: true, path: "alcohol/" + itemPath, missingOnly: true },
        qff: true,
        clientDisplay: true
    })
})

StartupEvents.postInit(() => {
    global.CDAlcoholDrinks.filter(drink => drink.cgt).forEach(drink => {
        drink.fluid = global.CDAlcoholFluidId(drink)
        if (!drink.fluid) throw new Error("CGT drink fluid is missing for " + drink.item)
        if (drink.drunk !== false) global.CDStartupJavaClasses.$AlcoholDrinks.registerFluid(drink.fluid)
    })
})
