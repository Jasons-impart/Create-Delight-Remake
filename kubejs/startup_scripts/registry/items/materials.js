function registerCDBasicMaterials(e) {
    // 注册碳粉
    e.create("createdelight:carbon_dust")
        .translationKey("item.createdelight.carbon_dust")
        .tag("forge:dusts")
        .tag("forge:dusts/carbon")
    // 碳板
    e.create("createdelight:carbon_plate")
        .translationKey("item.createdelight.carbon_plate")
        .tag("forge:plates")
        .tag("forge:plates/carbon")
    // 安山合金粒
    e.create("createdelight:andesite_alloy_nugget")
        .translationKey("item.createdelight.andesite_alloy_nugget")
        .tag("forge:nuggets/andesite_alloy")
}

function registerCDHotCreamFuel(e) {
    e.create("createdelight:fuel_hotcream")
        .tag("create:blaze_burner_fuel/special")
        .translationKey("item.createdelight.fuel_hotcream")
}

function registerCDMinerals(e) {
    // 矿石注册
    let clusters = [
        ["overworld_metal", "common"],
        ["overworld_noble_metal", "rare"],
        ["nether", "rare"],
        ["moon", "epic"],
        ["mars", "epic"],
        ["mercury", "common"],
        ["venus", "epic"],
        ["glacio", "epic"],
    ]
    clusters.forEach(cluster => {
        e.create(`createdelight:${cluster[0]}_ore_cluster`)
            .rarity(cluster[1])
            .translationKey(`item.createdelight.${cluster[0]}_ore_cluster`)
    });
    // 特例矿石
    e.create("createdelight:mars_gemstone_cluster")
        .rarity("uncommon")
        .translationKey("item.createdelight.mars_gemstone_cluster")
    // 探矿仪
    e.create("createdelight:prospector")
        .unstackable()
        .translationKey("item.createdelight.prospector")
    e.create("createdelight:prospector_core")
        .translationKey("item.createdelight.prospector_core")
    // β-正交晶系六方铁
    e.create("createdelight:phase_transition_iron")
        .translationKey("item.createdelight.phase_transition_iron")
    // 人造钻石
    e.create("createdelight:mmd_diamond")
        .translationKey("item.createdelight.mmd_diamond")
        .tag("forge:gems/diamond")
}

function registerCDProcessingMaterials(e) {
    //未完成的纸
    e.create("createdelight:incomplete_paper")
        .translationKey("item.createdelight.incomplete_paper")
    //废纸
    e.create("createdelight:waste_paper")
        .translationKey("item.createdelight.waste_paper")

    //未完成的皮革
    e.create("createdelight:unfinished_leather")
        .translationKey("item.createdelight.unfinished_leather")

    //干酵母
    e.create("createdelight:dry_yeast")
        .translationKey("item.createdelight.dry_yeast")
}

function registerCDSteelSheet(e) {
    e.create("createdelight:steel_sheet")
        .tag("forge:plates")
        .tag("forge:plates/steel")
        .translationKey("item.createdelight.steel_sheet")
}
