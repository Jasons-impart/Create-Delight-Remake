function registerCDSmithingItems(e) {
    //悚怖之心
    e.create("createdelight:dread_heart").rarity("epic").translationKey("item.createdelight.dread_heart")
    //恶魔之眼
    e.create("createdelight:devil_eye").rarity("epic").translationKey("item.createdelight.devil_eye")
    //锻造钢锭
    e.create("createdelight:forged_steel_ingot")
        .tag("forge:ingots")
        .tag("forge:ingots/forged_steel")
        .translationKey("item.createdelight.forged_steel_ingot")
    //锻造钢板
    e.create("createdelight:forged_steel_sheet").translationKey("item.createdelight.forged_steel_sheet")
    //恶魔典籍
    e.create("createdelight:demonic_codex").rarity("epic").translationKey("item.createdelight.demonic_codex")
    //悚怖锻造模板
    let dread_upgrade = e
        .create("createdelight:dread_upgrade_smithing_template", "smithing_template")
        .armorIcons()
        .ingotIcon()
    dread_upgrade.appliesToText = Text.translate("item.createdelight.smithing_template.dread_upgrade.applies_to").blue()
    dread_upgrade.ingredientsText = Text.translate(
        "item.createdelight.smithing_template.dread_upgrade.ingredients"
    ).blue()
    dread_upgrade.appliesToSlotDescriptionText = Text.translate(
        "item.createdelight.smithing_template.dread_upgrade.base_slot_description"
    ).blue()
    dread_upgrade.ingredientSlotDescriptionText = Text.translate(
        "item.createdelight.smithing_template.dread_upgrade.additions_slot_description"
    ).blue()
    dread_upgrade.displayName(Component.translate("item.createdelight.dread_upgrade_smithing_template").blue())

    // 黑骑士装备升级模板（原模组只有模型、贴图和标签引用，未实际注册物品）
    let knight_upgrade = e
        .create("blackknightarmor:knight_upgrade_smithing_template", "smithing_template")
        .armorIcons()
        .ingotIcon()
        .texture("blackknightarmor:item/knight_upgrade_smithing_template")
    knight_upgrade.appliesToText = Text.translate(
        "item.blackknightarmor.smithing_template.knight_upgrade.applies_to"
    ).blue()
    knight_upgrade.ingredientsText = Text.translate(
        "item.blackknightarmor.smithing_template.knight_upgrade.ingredients"
    ).blue()
    knight_upgrade.appliesToSlotDescriptionText = Text.translate(
        "item.blackknightarmor.smithing_template.knight_upgrade.base_slot_description"
    ).blue()
    knight_upgrade.ingredientSlotDescriptionText = Text.translate(
        "item.blackknightarmor.smithing_template.knight_upgrade.additions_slot_description"
    ).blue()
    knight_upgrade.displayName(Component.translate("item.blackknightarmor.knight_upgrade_smithing_template").blue())
}
