function registerCDProcessorAndCellParts(e) {
    // 通用压印模板（ae用）
    e.create("createdelight:universal_press")
        .tag("vintageimprovements:curving_heads")
        .translationKey("item.createdelight.universal_press")

    // 终极通用压印模板
    e.create("createdelight:ultimate_universal_press")
        .tag("vintageimprovements:curving_heads")
        .translationKey("item.createdelight.ultimate_universal_press")
    // 红石膏
    e.create("createdelight:redstone_paste")
        .maxDamage(64)
        .translationKey("item.createdelight.redstone_paste")
        .tag("createdelight:redstone")
    // 荧石膏
    e.create("createdelight:glowstone_paste")
        .maxDamage(64)
        .translationKey("item.createdelight.glowstone_paste")
        .tag("createdelight:glowstone")
    // 陨石膏
    e.create("createdelight:sky_stone_paste")
        .maxDamage(64)
        .translationKey("item.createdelight.sky_stone_paste")
        .tag("createdelight:sky_stone")
    let processorNames = [
        "engineering",
        "calculation",
        "logic",
        "accumulation",
        "omni_link",
        "complex_link",
        "multidimensional_expansion"
    ]
    processorNames.forEach(name => {
        // 初加工的电路板
        e.create(`createdelight:initial_processing_of_printed_${name}_processor`).translationKey(
            `item.createdelight.initial_processing_of_printed_${name}_processor`
        )
        // 待压印的处理器
        e.create(`createdelight:${name}_processor_inscribed`).translationKey(
            `item.createdelight.${name}_processor_inscribed`
        )
    })
    let housingTypes = ["item", "fluid", "mega_item", "mega_fluid", "omni", "complex_omni", "quantum_omni"]

    housingTypes.forEach(type => {
        e.create(`createdelight:initial_processing_of_${type}_cell_housing`).translationKey(
            `item.createdelight.initial_processing_of_${type}_cell_housing`
        )
        e.create(`createdelight:${type}_cell_housing_blank`).translationKey(
            `item.createdelight.${type}_cell_housing_blank`
        )
        e.create(`createdelight:unformed_${type}_cell_housing`).translationKey(
            `item.createdelight.unformed_${type}_cell_housing`
        )
    })
    // 石英玻璃部件
    e.create("createdelight:quartz_glass_parts")
        .translationKey("item.createdelight.quartz_glass_parts")
        .tag("createdelight:quartz_glass")
    e.create("createdelight:quartz_vibrant_glass_parts")
        .translationKey("item.createdelight.quartz_vibrant_glass_parts")
        .tag("createdelight:quartz_vibrant_glass")
    // 陨铜锭
    e.create("createdelight:andesite_structure_component").translationKey(
        "item.createdelight.andesite_structure_component"
    )
    e.create("createdelight:copper_fluid_component").translationKey("item.createdelight.copper_fluid_component")
    e.create("createdelight:brass_control_component").translationKey("item.createdelight.brass_control_component")
    e.create("createdelight:kinetic_transmission_component").translationKey(
        "item.createdelight.kinetic_transmission_component"
    )
    e.create("createdelight:sealed_joint_component").translationKey("item.createdelight.sealed_joint_component")
    e.create("createdelight:logic_component").translationKey("item.createdelight.logic_component")
    e.create("createdelight:sky_copper_ingot").translationKey("item.createdelight.sky_copper_ingot").fireResistant()
    // 元件外壳封头
    e.create("createdelight:cell_housing_curving_head")
        .translationKey("item.createdelight.cell_housing_curving_head")
        .tag("vintageimprovements:curving_heads")
}
