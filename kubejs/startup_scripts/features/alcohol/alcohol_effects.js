// priority: -100
// 森罗瓶酒在酒效入口结算，其他酒由 CDC 通用饮用钩子处理。
ItemEvents.modification(event => {
    event.modify(
        global.CDRetiredDrinkItems.filter(id => Item.exists(id)),
        item => {
            if (item.getFoodProperties() !== null) {
                item.foodProperties = new global.CDStartupJavaClasses.$FoodBuilder()
                    .hunger(item.getFoodProperties().getNutrition())
                    .saturation(item.getFoodProperties().getSaturationModifier())
                    .meat(item.getFoodProperties().isMeat())
                    .alwaysEdible(item.getFoodProperties().canAlwaysEat())
                    .fastToEat(item.getFoodProperties().isFastFood())
                    .build()
            }
        }
    )

    if (!Platform.isLoaded("youkaishomecoming")) return
    global.CDAlcoholDrinks.forEach(drink => {
        if (!Item.exists(drink.item) || drink.cgt) return
        global.CDStartupJavaClasses.$AlcoholDrinks.registerFluid(drink.fluid)
        if (drink.tavernEffects) return
        event.modify(drink.item, item => {
            global.CDStartupJavaClasses.$AlcoholDrinks.registerDrink(
                drink.item,
                global.CDStartupJavaClasses.$AlcoholDrinks.STANDARD_DURATION
            )
            if (drink.qualityBonuses)
                drink.qualityBonuses.forEach(effect => {
                    global.CDStartupJavaClasses.$AlcoholDrinks.registerQualityBonus(
                        drink.item,
                        effect.effect,
                        effect.duration,
                        effect.amplifier,
                        effect.durationOnly
                    )
                })
            if (drink.tooltipEffects)
                drink.tooltipEffects.forEach(effect => {
                    global.CDStartupJavaClasses.$AlcoholDrinks.registerTooltipEffect(
                        drink.item,
                        effect.effect,
                        effect.duration,
                        effect.amplifier
                    )
                })
            if (item.getFoodProperties() !== null) {
                item.foodProperties = new global.CDStartupJavaClasses.$FoodBuilder(item.getFoodProperties())
                    .removeEffect("youkaishomecoming:drunk")
                    .removeEffect("brewinandchewin:tipsy")
                    .removeEffect("brewinandchewin:intoxication")
                    .build()
                if (drink.removeNausea) {
                    item.foodProperties = new global.CDStartupJavaClasses.$FoodBuilder(item.getFoodProperties())
                        .removeEffect("minecraft:nausea")
                        .build()
                }
            }
        })
    })
})

// 肘击事件仅在攻击时复用冰红茶饮用音效；注销该监听器避免攻击时播放喝水声，同时保留击退属性加成。
StartupEvents.postInit(() => {
    if (!Platform.isLoaded("kaleidoscope_world_liquor")) return
    const $MinecraftForge = Java.tryLoadClass("net.minecraftforge.common.MinecraftForge")
    const $ElbowStrikeEvent = Java.tryLoadClass("com.bmt.kaleidoscope_world_liquor.event.effect.ElbowStrikeEvent")
    if ($MinecraftForge && $ElbowStrikeEvent) {
        $MinecraftForge.EVENT_BUS.unregister(new $ElbowStrikeEvent().getClass())
    }
})
