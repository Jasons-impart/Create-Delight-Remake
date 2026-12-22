// priority: 1060
// 领域中立的固定流体容器登记入口；仅提供完整单份排液能力，不授予酒桶出料或醉酒资格。
global.CDFixedFluidContainers = {
    registerIfPresent(item, fluid, amount, emptyContainer) {
        if (!global.CDStartupJavaClasses.$ItemFluidContainers) return false
        global.CDStartupJavaClasses.$ItemFluidContainers.registerIfPresent(
            item, fluid, amount, emptyContainer
        )
        return true
    }
}

if (global.CDVinegar) {
    global.CDFixedFluidContainers.registerIfPresent(
        global.CDVinegar.item, global.CDVinegar.fluid, global.CDVinegar.amount, global.CDVinegar.container
    )
}
global.CDFixedFluidContainers.registerIfPresent(
    "kaleidoscope_world_liquor:cola", "createdelight:cola", 250, "minecraft:glass_bottle"
)
global.CDFixedFluidContainers.registerIfPresent(
    "kaleidoscope_world_liquor:tonic_water", "createdelight:tonic_water", 250, "minecraft:glass_bottle"
)
