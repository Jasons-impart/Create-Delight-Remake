ServerEvents.recipes(e => {
    const { farmersdelight, create } = e.recipes
    remove_recipes_id(e, ["festival_delicacies:fd_cooking/meat_zongzi_fd_cooking"])
    farmersdelight
        .cooking(
            [
                "#forge:crops/rice",
                "festival_delicacies:preserved_meat",
                "festival_delicacies:bamboo_leaves",
                "festival_delicacies:bamboo_leaves"
            ],
            "2x festival_delicacies:meat_zongzi",
            1.0,
            200
        )
        .id("festival_delicacies:fd_cooking/meat_zongzi_fd_cooking")

    cutting(e, "festival_delicacies:chinese_cabbage", [
        "2x festival_delicacies:chinese_cabbage_leaf",
        Item.of("festival_delicacies:chinese_cabbage_leaf").withChance(0.3)
    ])
    farmersdelight
        .cooking(
            ["neapolitan:roasted_adzuki_beans", "neapolitan:roasted_adzuki_beans"],
            "festival_delicacies:red_bean_paste",
            1.0,
            200,
            "minecraft:bowl"
        )
        .id("createdelight:red_bean_paste")
    create
        .mixing("festival_delicacies:red_bean_paste", ["2x neapolitan:roasted_adzuki_beans", "minecraft:bowl"])
        .heated()
        .id("createdelight:mixing/red_bean_paste")
    threshing(e, "festival_delicacies:mugwort", [
        "createdelight:artemisia_argyi_seed",
        Item.of("createdelight:artemisia_argyi_seed").withChance(0.5),
        "createaddition:biomass"
    ])
    farmersdelight
        .cooking(
            ["festival_delicacies:mugwort", "festival_delicacies:red_bean_paste", "farmersdelight:rice"],
            "festival_delicacies:qingtuan",
            1.0,
            200
        )
        .id("createdelight:farmersdelight/qingtuan")
})
