MBDMachineEvents.onStructureFormed("createdelight:alloy_electric_furnace", e => {
    const input = e.event.machine.getTraitByName("forged_steel_import_item_slot").storage
    global.CDServerJavaClasses.$CDItemTransfer.setDistinctItems(input, true)
})
