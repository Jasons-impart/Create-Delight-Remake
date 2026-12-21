/**
 * 
 * @param { Internal.ItemTooltipEventJS } event 
 * @param { Internal.ItemStack_[] } items 
 * @param { boolean } clear
 * @param { ("shift" | "ctrl")[] } modifiers
 */
function registerModifierTooltip(event, items, clear, modifiers) {
    items.forEach(item => {
        event.addAdvanced(item, (item, advanced, text) => {
            if (clear) {
                let parts = item.getId().split(":")
                text.clear()
                text.add(Text.translate(`item.${parts[0]}.${parts[1]}`))
            }
            modifiers.forEach(key => {
                if (!event[key]) {
                    text.add(1, Text.translatable(`tooltip.createdelight.hold_${key}_to_see_more_info`))
                } else {
                    text.add(1, Text.translatable(`tooltip.createdelight.hold_${key}`))
                    text.add(2, Text.translatable(`tooltip.createdelight.${key}_${item.getId().split(":")[1]}`))
                }
            })
        })
    })
}
/**
 * 
 * @param { Internal.ItemTooltipEventJS } event 
 * @param { Internal.ItemStack_[] } items 
 */
function clearAddShiftTooltip(event, items) {
    registerModifierTooltip(event, items, true, ["shift"])
}
/**
 * 
 * @param { Internal.ItemTooltipEventJS } event 
 * @param { Internal.ItemStack_[] } items 
 */
function addShiftTooltip(event, items) {
    registerModifierTooltip(event, items, false, ["shift"])
}
/**
 * 
 * @param { Internal.ItemTooltipEventJS } event 
 * @param { Internal.ItemStack_[] } items 
 */
function clearAddCtrlTooltip(event, items) {
    registerModifierTooltip(event, items, true, ["ctrl"])
}
/**
 * 
 * @param { Internal.ItemTooltipEventJS } event 
 * @param { Internal.ItemStack_[] } items 
 */
function addCtrlTooltip(event, items) {
    registerModifierTooltip(event, items, false, ["ctrl"])
}
function clearAddShiftCtrlTooltip(event, items) {
    registerModifierTooltip(event, items, true, ["ctrl", "shift"])
}
/**
 * 
 * @param { Internal.ItemTooltipEventJS } event 
 * @param { Internal.ItemStack_[] } items 
 */
function addAir(event, items) {
    items.forEach(item => {
        event.addAdvanced(item, (item, advanced, text) => {
            let Air = item.nbt.Air
            let air = parseInt(Air)
            if(isNaN(air)){
                air = 0
            }
            text.add(Text.translate("tooltip.createdelight.air", air))
        })
    });
}
