// priority: -1000
// 统一按启动端声明的功能开关生成 Create 装排液、FR/B&C 倾倒配方与 QFF 流体标签。

/** 通过注册表解析源流体及其流动变体 ID（不猜测 flowing_ 命名）。 */
function resolve_fluid_family_ids(fluidId) {
    if (!fluidId) return []
    let parsed = global.CDServerJavaClasses.$ResourceLocation.tryParse(fluidId)
    if (parsed == null) return []
    let fluid = global.CDServerJavaClasses.$ForgeRegistries.FLUIDS.getValue(parsed)
    if (fluid == null) return []
    let baseKey = global.CDServerJavaClasses.$ForgeRegistries.FLUIDS.getKey(fluid)
    if (baseKey == null || baseKey.toString() === "minecraft:empty") return []

    let ids = []
    function pushKey(candidate) {
        if (candidate == null) return
        let key = global.CDServerJavaClasses.$ForgeRegistries.FLUIDS.getKey(candidate)
        if (key == null) return
        let text = key.toString()
        if (text === "minecraft:empty" || ids.includes(text)) return
        ids.push(text)
    }

    if (fluid instanceof global.CDServerJavaClasses.$FlowingFluid) {
        pushKey(fluid.getSource())
        pushKey(fluid.getFlowing())
    } else {
        pushKey(fluid)
    }
    return ids
}

function add_quality_fluid_family(event, fluidId) {
    resolve_fluid_family_ids(fluidId).forEach(id => {
        event.add("quality_food_fluids:quality_fluids", id)
    })
}

function _fluid_container_contents(fluid, amount, container, order) {
    let fluidStack = Fluid.of(fluid, amount)
    return order === "fluid_first" ? [fluidStack, container] : [container, fluidStack]
}

function _apply_fluid_container_filling(event, entry, fluid, itemPath) {
    let cfg = entry.filling === true ? {} : entry.filling
    let hasFilling = false
    if (cfg.missingOnly) {
        event.forEachRecipe({ type: "create:filling", output: entry.item }, () => {
            hasFilling = true
        })
    }
    if (!hasFilling) {
        let contents = _fluid_container_contents(fluid, entry.amount, entry.container, cfg.order || "container_first")
        event.recipes.create.filling(entry.item, contents).id(cfg.id || "createdelight:filling/" + itemPath)
    }
}

function _apply_fluid_container_emptying(event, entry, fluid, itemPath) {
    let cfg = entry.emptying === true ? {} : entry.emptying
    let hasEmptying = false
    if (cfg.missingOnly) {
        event.forEachRecipe({ type: "create:emptying", input: entry.item }, () => {
            hasEmptying = true
        })
    }
    if (!hasEmptying) {
        let contents = _fluid_container_contents(fluid, entry.amount, entry.container, cfg.order || "container_first")
        event.recipes.create.emptying(contents, entry.item).id(cfg.id || "createdelight:emptying/" + itemPath)
    }
}

function _apply_fluid_container_pouring(event, entry, fluid, itemPath) {
    let cfg = entry.pouring === true ? {} : entry.pouring
    let enableKettle = cfg.kettle !== false
    let enableKeg = cfg.keg !== false
    let recipePath = cfg.path || itemPath
    let hasKettle = false
    let hasKeg = false
    if (cfg.missingOnly) {
        if (enableKettle) {
            event.forEachRecipe({ type: "farmersrespite:kettle_pouring", output: entry.item }, () => {
                hasKettle = true
            })
        }
        if (enableKeg) {
            event.forEachRecipe({ type: "brewinandchewin:keg_pouring", output: entry.item }, () => {
                hasKeg = true
            })
        }
    }
    if (enableKettle && !hasKettle) {
        event.recipes.farmersrespite
            .kettle_pouring(fluid, entry.item, entry.container, entry.amount)
            .id("createdelight:pouring/" + recipePath)
    }
    if (enableKeg && !hasKeg) {
        event.recipes.brewinandchewin
            .keg_pouring(fluid, entry.item, entry.amount, true, entry.container, false)
            .id("createdelight:keg_pouring/" + recipePath)
    }
}

ServerEvents.recipes(event => {
    global.CDFixedFluidContainers.entries.forEach(entry => {
        if (!Item.exists(entry.item)) return
        let fluid = global.CDFixedFluidContainers.resolveFluid(entry)
        if (!fluid) return
        let itemPath = entry.item.replace(":", "/")

        if (entry.filling) _apply_fluid_container_filling(event, entry, fluid, itemPath)
        if (entry.emptying) _apply_fluid_container_emptying(event, entry, fluid, itemPath)
        if (entry.pouring) _apply_fluid_container_pouring(event, entry, fluid, itemPath)
    })
})

ServerEvents.tags("fluid", event => {
    global.CDFixedFluidContainers.entries.forEach(entry => {
        if (!entry.qff || !Item.exists(entry.item)) return
        let fluid = global.CDFixedFluidContainers.resolveFluid(entry)
        if (!fluid) return
        add_quality_fluid_family(event, fluid)
    })
})
