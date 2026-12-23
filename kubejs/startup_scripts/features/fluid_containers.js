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

const worldLiquorSoftDrinks = [
    { id: "cola", item: "kaleidoscope_world_liquor:cola", fluid: "createdelight:cola" },
    { id: "tonic_water", item: "kaleidoscope_world_liquor:tonic_water", fluid: "createdelight:tonic_water" }
]
worldLiquorSoftDrinks.forEach(softDrink => {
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

// 6.2.7 精准扩展：Collectors Reap 4 款 limeade（保留既有 glass_bottle_recipes 与 FR brewingAndPouring，补齐 B&C 发酵桶倾倒与图标显示）。
const collectorsReapLimeades = ["limeade", "berry_limeade", "pink_limeade", "mint_limeade"]
collectorsReapLimeades.forEach(name => {
    global.CDFixedFluidContainers.define({
        item: "collectorsreap:" + name,
        fluid: "create_central_kitchen:" + name,
        amount: 250,
        container: "minecraft:glass_bottle",
        fixedCapability: true,
        filling: false,
        emptying: false,
        pouring: { kettle: false, keg: true, missingOnly: true },
        qff: true,
        clientDisplay: true
    })
})

// 6.2.7 精准扩展：Cosmopolitan 3 款季节饮品（保留既有 glass_bottle_recipes，补齐 FR/B&C 倾倒与 B&C 图标显示；不动 material_whitelist）。
const cosmopolitanSeasonalDrinks = ["spring_soda", "summer_cordial", "autumn_tea"]
cosmopolitanSeasonalDrinks.forEach(name => {
    global.CDFixedFluidContainers.define({
        item: "cosmopolitan:" + name,
        fluid: "createdelight:" + name,
        amount: 250,
        container: "minecraft:glass_bottle",
        fixedCapability: true,
        filling: false,
        emptying: false,
        pouring: { kettle: true, keg: true, missingOnly: true },
        qff: true,
        clientDisplay: true
    })
})

// 6.2.7 精准扩展：雪克杯剩余 2 款瓶装液体辅料（闭环 6.2.5b CGT 雪克杯 250 mB 流体视图与灌排）。
global.CDFixedFluidContainers.define({
    item: "ends_delight:dragon_breath_soda",
    fluid: "create_central_kitchen:dragon_breath_soda",
    amount: 250,
    container: "minecraft:glass_bottle",
    fixedCapability: true,
    filling: false,
    emptying: false,
    pouring: false,
    qff: true,
    clientDisplay: false
})

global.CDFixedFluidContainers.define({
    item: "crabbersdelight:coconut_milk",
    fluid: "createdelight:coconut_milk",
    amount: 250,
    container: "minecraft:glass_bottle",
    fixedCapability: true,
    filling: { id: "createdelight:filling/coconut_milk", order: "fluid_first" },
    emptying: { id: "createdelight:emptying/coconut_milk", order: "fluid_first" },
    pouring: { kettle: true, keg: true, path: "coconut_milk", missingOnly: true },
    qff: true,
    clientDisplay: true
})
