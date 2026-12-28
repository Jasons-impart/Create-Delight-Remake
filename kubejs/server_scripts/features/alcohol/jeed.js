ServerEvents.recipes(event => {
    if (!Platform.isLoaded("jeed")) return
    jeed_effect_provider(event, "youkaishomecoming:drunk", {
        providers: ["#createdelight:order/wine"],
        fluid_providers: global.CDAlcoholDrinks.filter(drink => drink.drunk !== false && Item.exists(drink.item)).map(
            drink => drink.fluid
        )
    }).id("createdelight:jeed/alcohol/drunk")
    // 与仅客户端安装 JEED 时的 CDC 补载共用来源及配方 ID。
    global.CDServerJavaClasses.$AlcoholDrinks
        .tooltipEffectSources()
        .entrySet()
        .forEach(entry => {
            const effect = String(entry.getKey())
            const providers = []
            entry.getValue().forEach(item => providers.push(String(item)))
            jeed_effect_provider(event, effect, { providers: providers }).id(
                "createdelight:jeed/alcohol/native/" + effect.replace(":", "/")
            )
        })
})
