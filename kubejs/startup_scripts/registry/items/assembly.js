function registerCDMachineIntermediates(e) {
    // 未完成相关
    // 未成形子弹：序列组装产物，再用动力锯切成不同种类子弹
    //（普通物品类型即可：组装进度靠 NBT 存储且可正常参与序列组装；
    //  不用 create:sequenced_assembly 类型可避免物品栏常驻的黑色进度条）
    e.create("createdelight:incomplete_bullet").translationKey("item.createdelight.incomplete_bullet")
    e.create("createdelight:incomplete_layered_magnet", "create:sequenced_assembly").translationKey(
        "item.createdelight.incomplete_layered_magnet"
    )
    e.create("createdelight:incomplete_alternator", "create:sequenced_assembly").translationKey(
        "item.createdelight.incomplete_alternator"
    )
    e.create("createdelight:incomplete_diesel_engine", "create:sequenced_assembly").translationKey(
        "item.createdelight.incomplete_diesel_engine"
    )
    e.create("createdelight:incomplete_huge_diesel_engine", "create:sequenced_assembly").translationKey(
        "item.createdelight.incomplete_huge_diesel_engine"
    )
    e.create("createdelight:incomplete_large_diesel_engine", "create:sequenced_assembly").translationKey(
        "item.createdelight.incomplete_large_diesel_engine"
    )
    e.create("createdelight:incomplete_basic_motor", "create:sequenced_assembly").translationKey(
        "item.createdelight.incomplete_basic_motor"
    )
    e.create("createdelight:incomplete_advanced_motor", "create:sequenced_assembly").translationKey(
        "item.createdelight.incomplete_advanced_motor"
    )
    e.create("createdelight:incomplete_reinforced_motor", "create:sequenced_assembly").translationKey(
        "item.createdelight.incomplete_reinforced_motor"
    )
    e.create("createdelight:incomplete_carbon_brushes", "create:sequenced_assembly").translationKey(
        "item.createdelight.incomplete_carbon_brushes"
    )
    e.create("createdelight:incomplete_electric_motor", "create:sequenced_assembly").translationKey(
        "item.createdelight.incomplete_electric_motor"
    )
    e.create("createdelight:incompleted_modular_accumulator", "create:sequenced_assembly").translationKey(
        "item.createdelight.incompleted_modular_accumulator"
    )
    e.create("createdelight:incomplete_electron_tube", "create:sequenced_assembly").translationKey(
        "item.createdelight.incomplete_electron_tube"
    )
    e.create("createdelight:bleak_electron_tube").translationKey("item.createdelight.bleak_electron_tube")
    e.create("createdelight:incomplete_fs_upgrade", "create:sequenced_assembly").translationKey(
        "item.createdelight.incomplete_fs_upgrade"
    )
    e.create("createdelight:incomplete_graviton_tube", "create:sequenced_assembly").translationKey(
        "item.createdelight.incomplete_graviton_tube"
    )
    e.create("createdelight:guncotton").translationKey("item.createdelight.guncotton")
}

function registerCDMagneticMechanisms(e) {
    // 磁悬浮构件
    e.create("createdelight:magnetic_mechanism")
        .rarity("uncommon")
        .translationKey("item.createdelight.magnetic_mechanism")
    e.create("createdelight:incomplete_magnetic_mechanism", "create:sequenced_assembly").translationKey(
        "item.createdelight.incomplete_magnetic_mechanism"
    )
}

function registerCDAssemblyItems(e) {
    /**
     * @type {Internal.ItemStack_[]}
     */
    let incomplete_item = [
        "ae2:cell_component_1k",
        "ae2:cell_component_4k",
        "ae2:cell_component_16k",
        "ae2:cell_component_64k",
        "ae2:cell_component_256k",
        "ae2:basic_card",
        "ae2:advanced_card",
        "ae2:formation_core",
        "ae2:annihilation_core",
        "ae2:me_p2p_tunnel",
        "ae2:charged_staff",
        "ae2:entropy_manipulator",
        "ae2:blank_pattern",
        "ae2:wireless_terminal",
        "ae2:wireless_crafting_terminal",
        "ae2wtlib:quantum_bridge_card",
        "ae2wtlib:wireless_pattern_access_terminal",
        "ae2wtlib:wireless_pattern_encoding_terminal",
        "megacells:cell_component_1m",
        "megacells:cell_component_4m",
        "megacells:cell_component_16m",
        "megacells:cell_component_64m",
        "megacells:cell_component_256m",
        "expatternprovider:wireless_ex_pat",
        "expatternprovider:pattern_modifier",
        "expatternprovider:infinity_cell",
        "megacells:mega_energy_cell",
        "megacells:mega_crafting_unit",
        "megacells:decompression_module",
        "ae2:drive",
        "ae2:interface",
        "ae2:energy_cell",
        "ae2:dense_energy_cell",
        "ae2:crafting_unit",
        "ae2:pattern_provider",
        "ae2:molecular_assembler",
        "ae2:controller",
        "expatternprovider:crystal_fixer",
        "createdelight:fire_dragonsteel_armorplate",
        "createdelight:ice_dragonsteel_armorplate",
        "createdelight:lightning_dragonsteel_armorplate"
    ]
    incomplete_item.forEach(item => {
        e.create(`createdelight:incomplete_${item.split(":")[1]}`, "create:sequenced_assembly").translationKey(
            `item.createdelight.incomplete_${item}`
        )
    })
}
