ServerEvents.tags("item", event => {
    global.CDKaleidoscopeFruitBrewDrinks.forEach(drink => {
        if (!drink.juice.startsWith("kaleidoscope_fruit_brew:")) return
        event.add("quality_food:material_whitelist", drink.juice.replace(/_juice$/, "_bucket"))
    })
})

ServerEvents.tags("fluid", event => {
    global.CDKaleidoscopeFruitBrewDrinks.forEach(drink => {
        if (!drink.juice.startsWith("kaleidoscope_fruit_brew:")) return
        const fluid = global.CDServerJavaClasses.$ForgeRegistries.FLUIDS.getValue(
            global.CDServerJavaClasses.$ResourceLocation.tryParse(drink.juice)
        )
        const flowing = global.CDServerJavaClasses.$ForgeRegistries.FLUIDS.getKey(fluid.getFlowing()).toString()
        const juiceFluids = [drink.juice, flowing]
        event.add("quality_food_fluids:quality_fluids", juiceFluids)
        event.add("quality_food_fluids:world_quality_fluids", juiceFluids)
    })
})
