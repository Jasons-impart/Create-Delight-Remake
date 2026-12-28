MBDMachineEvents.onTick("createdelight:mechanic_grinding_wheel", e => {
    let event = e.event
    const { machine } = event
    const { level, holder } = machine
    /**@type {Internal.KineticBlockEntity} */
    let be = holder
    let interval = Math.max(5, Math.floor((40 - (35 * Math.abs(be.speed)) / 256) / 5) * 5)
    if (level.time % interval != 0 || Math.abs(be.speed) == 0) return
    let inputTrait = machine.getTraitByName("item_input_slot")
    let outputTrait = machine.getTraitByName("item_output_slot")
    if (inputTrait == null || outputTrait == null) return
    /**@type {ItemStackTransfer} */
    let input = inputTrait.storage
    /**@type {ItemStackTransfer} */
    let output = outputTrait.storage
    let transfer = global.CDServerJavaClasses.$CDItemTransfer
    let qualityFoodUtil = global.CDServerJavaClasses.$QualityFoodUtil
    for (let index = 0; index < input.slots; index++) {
        let item = input.getStackInSlot(index)
        if (item == null || item.empty || item.count <= 0) continue
        let result = transfer.moveSlot(
            input,
            index,
            item.count,
            output,
            stack => qualityFoodUtil.stripQualityCopy(stack),
            true
        )
        if (result.hasUnreturnedRemainder()) {
            transfer.dropRemainder(level, machine.pos, result.unreturnedRemainder())
        }
    }
})
//打磨武器
MBDMachineEvents.onRightClick("createdelight:mechanic_grinding_wheel", e => {
    let event = e.event
    const { heldItem, player, hand, machine } = event
    const { holder, level } = machine
    if (heldItem.damageableItem) {
        let damage = Math.floor(Math.sqrt(Math.abs(holder.speed)) / 4 + 0.5)
        player.playSound("minecraft:block.grindstone.use")
        player.swing()
        let itemClass = TetraUtil.getItem(heldItem)
        if (itemClass != null) {
            if (!itemClass.isBroken(heldItem)) {
                let multipler =
                    Math.max(0, itemClass.getHoningProgress(heldItem) / itemClass.getHoningLimit(heldItem) - 0.2) / 0.8
                itemClass.tickHoningProgression(player, heldItem, Math.ceil(damage * multipler))
            }
        }
        heldItem.hurtAndBreak(damage, player, player => player.broadcastBreakEvent(hand))
    }
})
