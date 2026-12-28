ItemEvents.tooltip(event => {
    event.addAdvancedToAll((item, advanced, text) => {
        if (!item.hasTag("kaleidoscope_tavern:cocktail_ingredient")) return

        const itemId = item.getId()
        if (
            itemId.startsWith("kaleidoscope_tavern:") ||
            itemId.startsWith("kaleidoscope_fruit_brew:") ||
            itemId.startsWith("kaleidoscope_world_liquor:") ||
            itemId === "smc:friends_drink" ||
            itemId === "smc:ice_tea" ||
            itemId === "minecraft:potion"
        )
            return

        // 每次悬浮读取客户端标签，专服重载后的颜色随标签同步。
        const colorTagPrefix = "kaleidoscope_tavern:cocktail_ingredient_"
        const colorTag = item
            .getTags()
            .filter(tag => tag.location().toString().startsWith(colorTagPrefix))
            .findFirst()
        if (!colorTag.isPresent()) return

        const color = colorTag.get().location().toString().substring(colorTagPrefix.length)
        text.add(
            1,
            Text.translate("color.kaleidoscope_tavern.prefix")
                .gray()
                .append(Text.translate("color.kaleidoscope_tavern." + color).color(color))
        )

        const quality = global.CDClientJavaClasses.$QualityUtils.getQuality(item)
        text.add(2, Text.translate("tooltip.createdelightcore.tavern.quality", quality.getTranslation()).gray())
    })
})
