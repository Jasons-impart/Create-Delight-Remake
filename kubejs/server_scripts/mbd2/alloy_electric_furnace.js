MBDMachineEvents.onStructureFormed("createdelight:alloy_electric_furnace", e => {
    const input = e.event.machine.getTraitByName("forged_steel_import_item_slot").storage
    // 050x 由 LDLib 的 ItemStackTransfer 补丁提供，保留库存原有过滤器。
    input.cdSetDistinctItems(true)
})
