// priority: 1060
// 领域中立的固定流体容器基础映射与功能开关入口；各项能力默认关闭，须按物品显式启用。
global.CDFixedFluidContainers = {
    entries: [],
    registerIfPresent(item, fluid, amount, emptyContainer) {
        if (!global.CDStartupJavaClasses.$ItemFluidContainers) return false
        global.CDStartupJavaClasses.$ItemFluidContainers.registerIfPresent(
            item, fluid, amount, emptyContainer
        )
        return true
    },
    resolveFluid(entry) {
        if (!entry) return null
        return typeof entry.fluid === "function" ? entry.fluid(entry) : entry.fluid
    },
    define(spec) {
        const entry = {
            item: spec.item,
            fluid: spec.fluid,
            amount: spec.amount,
            container: spec.container,
            fixedCapability: spec.fixedCapability === true,
            filling: spec.filling || false,
            emptying: spec.emptying || false,
            pouring: spec.pouring || false,
            qff: spec.qff === true,
            clientDisplay: spec.clientDisplay === true
        }
        this.entries.push(entry)
        if (entry.fixedCapability) {
            let fluidId = this.resolveFluid(entry)
            this.registerIfPresent(entry.item, fluidId, entry.amount, entry.container)
        }
        return entry
    }
}

if (global.CDVinegar) {
    // 醋瓶保留原生按剩余量排液与单向 Create 灌装（在 northeast_china_delight/recipes.js），此处不启用通用装排液与倾倒。
    global.CDFixedFluidContainers.define({
        item: global.CDVinegar.item,
        fluid: global.CDVinegar.fluid,
        amount: global.CDVinegar.amount,
        container: global.CDVinegar.container,
        fixedCapability: true,
        filling: false,
        emptying: false,
        pouring: false,
        qff: true,
        clientDisplay: true
    })
}

[
    { id: "cola", item: "kaleidoscope_world_liquor:cola", fluid: "createdelight:cola" },
    { id: "tonic_water", item: "kaleidoscope_world_liquor:tonic_water", fluid: "createdelight:tonic_water" }
].forEach(softDrink => {
    const recipePath = "world_liquor_" + softDrink.id
    global.CDFixedFluidContainers.define({
        item: softDrink.item,
        fluid: softDrink.fluid,
        amount: 250,
        container: "minecraft:glass_bottle",
        fixedCapability: true,
        filling: { id: "createdelight:filling/" + recipePath, order: "fluid_first" },
        emptying: { id: "createdelight:emptying/" + recipePath, order: "fluid_first" },
        pouring: { kettle: true, keg: true, path: recipePath, missingOnly: true },
        qff: true,
        clientDisplay: true
    })
})

global.CDFixedFluidContainers.define({
    item: "farmersdelight:milk_bottle",
    fluid: "minecraft:milk",
    amount: 250,
    container: "minecraft:glass_bottle",
    fixedCapability: true,
    filling: false,
    emptying: false,
    pouring: false,
    qff: false,
    clientDisplay: false
})
