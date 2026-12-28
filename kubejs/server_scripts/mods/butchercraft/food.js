ServerEvents.recipes(e => {
    //九转大肠
    const { create, farmersdelight } = e.recipes
    let iner = "butchercraft:cooked_tripe"
    create
        .sequenced_assembly("createdelight:braised_intestines_in_brown_sauce", "butchercraft:cooked_tripe", [
            create.cutting(iner, iner),
            create.deploying(iner, [iner, "festival_delicacies:greenonion"]),
            create.deploying(iner, [iner, "butchercraft:lard"]),
            create.filling(iner, [iner, Fluid.of("createdelight:vinegar", 250)]),
            create.deploying(iner, [iner, "minecraft:bowl"])
        ])
        .transitionalItem(iner)
        .loops(1)
        .id("createdelight:braised_intestines_in_brown_sauce")
    farmersdelight
        .cooking(
            [
                "butchercraft:cooked_tripe",
                "festival_delicacies:greenonion",
                "butchercraft:lard",
                "vintagedelight:vinegar_bottle"
            ],
            "createdelight:braised_intestines_in_brown_sauce",
            1.0,
            200,
            "bowl"
        )
        .id("createdelight:cooking/braised_intestines_in_brown_sauce")
    //开水白菜
    create
        .mixing("createdelight:boiling_water_cabbage", [
            "festival_delicacies:chinese_cabbage",
            "minecraft:bowl",
            "vintagedelight:salt_dust",
            Fluid.of("minecraft:water", 500)
        ])
        .heated()
        .id("createdelight:boiling_water_cabbage")
    farmersdelight
        .cooking(
            ["festival_delicacies:chinese_cabbage", "vintagedelight:salt_dust", "minecraft:water_bucket"],
            "createdelight:boiling_water_cabbage",
            1.0,
            200,
            "bowl"
        )
        .id("createdelight:cooking/boiling_water_cabbage")
})
