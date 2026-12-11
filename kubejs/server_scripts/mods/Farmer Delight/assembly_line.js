ServerEvents.recipes(e => {
    // 序列合成：填馅土豆
    const { create } = e.recipes
    {
        let iner = "createdelight:potato_stew_beef"
        create
            .sequenced_assembly("farmersdelight:stuffed_potato", "minecraft:potato", [
                create.deploying(iner, [iner, "#forge:beef/cooked"]),
                create.filling(iner, [iner, FluidIngredients("forge:milk", 50)])
            ])
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:stuffed_potato")
    }
})
