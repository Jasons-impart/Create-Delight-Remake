ItemEvents.tooltip(event => {
    const tooltips = {
        "smc:ice_tea": "ice_tea",
        "kaleidoscope_world_liquor:cool_tea": "cool_tea",
        "kaleidoscope_world_liquor:sour_plum": "sour_plum"
    }
    Object.keys(tooltips).forEach(itemId => {
        if (!Item.exists(itemId)) return
        event.add(
            itemId,
            Text.translate("tooltip.createdelight.world_liquor." + tooltips[itemId])
                .gray()
                .italic()
        )
    })
})
