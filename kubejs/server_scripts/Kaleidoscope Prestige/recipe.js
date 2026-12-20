// priority: -900
ServerEvents.recipes(event => {
    const { kaleidoscope_tavern, create } = event.recipes
    if (!global.CDPrestigeDrinks.length) return

    global.CDTavernBarrelBatches.prestige.forEach(drink => {
        add_tavern_barrel_batch(event, drink.item, drink.container, drink.barrel)
    })

    // 至臻的压榨桶配方使用自己的命名空间。每颗出汁量与金葡萄、冰葡萄一致。
    const namespace = "kaleidoscope_prestige:"
    const grapes = ["sculk_grape", "netherite_grape"]
    grapes.forEach(grape => {
        const item = namespace + grape
        const juice = item + "_juice"
        kaleidoscope_tavern.pressing_tub(juice, item, 100)
            .id(namespace + "pressing_tub/" + grape + "_bucket")
        create.compacting(Fluid.of(juice, 1000), "10x " + item)
            .id("createdelight:compacting/" + grape + "_juice")
    })
})
