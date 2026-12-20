function registerCDOtherworldNote(e) {
    // 异界笔记
    e.create("createdelight:otherworld_note")
        .translationKey("item.createdelight.otherworld_note")
        .rarity("rare")
}

function registerCDDebugTools(e) {
    // DEBUG工具
    e.create("createdelight:debug_reload_tool")
        .rarity("epic")
        .texture("minecraft:item/stick")
        .translationKey("item.createdelight.debug_reload_tool")
    e.create("createdelight:debug_info_tool")
        .rarity("epic")
        .texture("minecraft:item/stick")
        .translationKey("item.createdelight.debug_info_tool")
}

function registerCDBloodCollectionTools(e) {
    //采血器
    e.create("createdelight:blood_collection_device")
        .translationKey("item.createdelight.blood_collection_device")
    //针
    e.create("createdelight:needle")
        .translationKey("item.createdelight.needle")
}
