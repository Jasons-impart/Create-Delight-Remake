function registerCDQualityAndSeedItems(e) {
    e.create("createdelight:quality_absorber")
        .useDuration(item => 20)
        .translationKey("item.createdelight.quality_absorber")
    e.create("createdelight:life_matter")
        .texture("createdelight:item/life_matter")
        .translationKey("item.createdelight.life_matter")
    e.create("createdelight:quality_harvest_calibrator_tier_1")
        .texture("create:item/precision_mechanism")
        .rarity("uncommon")
        .translationKey("item.createdelight.quality_harvest_calibrator_tier_1")
    e.create("createdelight:quality_harvest_calibrator_tier_2")
        .texture("create:item/precision_mechanism")
        .rarity("rare")
        .translationKey("item.createdelight.quality_harvest_calibrator_tier_2")
    e.create("createdelight:quality_harvest_calibrator_tier_3")
        .texture("create:item/precision_mechanism")
        .rarity("epic")
        .translationKey("item.createdelight.quality_harvest_calibrator_tier_3")

    //基因种子
    let seed_quality = ["inferior", "normal", "refined", "pure", "flawless"]
    seed_quality.forEach(q => {
        e.create(`createdelight:${q}_genetic_seed`)
            .translationKey(`item.createdelight.${q}_genetic_seed`)
    })

    e.create("createdelight:unactivated_crystalline_flower")
        .parentModel("the_bumblezone:item/crystalline_flower")
        .color((item, num) => Color.GRAY)
        .translationKey("item.createdelight.unactivated_crystalline_flower")
}
