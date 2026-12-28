// priority: -900
// 在各模组替换配方之后迁移生产；装排液等物流仍由 recipes.js 统一补齐。
ServerEvents.recipes(event => {
    event.recipes.create
        .mixing(Fluid.of("createdelight:grain_wort", 1000), [
            Fluid.water(1000),
            "2x ratatouille:wheat_kernels",
            "2x createdelight:corn_flour"
        ])
        .heated()
        .id("createdelight:alcohol_preparation/grain_wort")
    if (global.CDYoukaiDrinks.length || global.CDWorldLiquorDrinks.length) {
        event.recipes.create
            .mixing(Fluid.of("createdelight:rice_wort", 1000), [
                Fluid.water(750),
                Fluid.of("createdelight:yeast", 250),
                "4x farmersdelight:rice"
            ])
            .id("createdelight:alcohol_preparation/rice_wort")
    }

    remove_recipes_id(event, [
        "farmersdelight:cooking/apple_cider",
        "farmersrespite:brewing/apple_cider_from_water",
        "ends_delight:food/chorus_fruit_wine",
        "dungeonsdelight:monster_cooking/misc/ghastly_spirits"
    ])

    global.CDTavernBarrelBatches.external.forEach(drink => {
        add_tavern_barrel_batch(event, drink.item, drink.container, drink.barrel)
    })

    const magicDrinks = ["amethyst_tequila", "catacombs_wine", "ice_venom_wine"]
    magicDrinks.forEach(drink => {
        // 保留原生炼药配方结构和条件，只把成品液改为酒醪。
        event.forEachRecipe({ id: "farmers_spell:alchemist_cauldron/" + drink }, recipe => {
            recipe.json
                .getAsJsonArray("results")
                .get(0)
                .getAsJsonObject()
                .addProperty("FluidName", "createdelight:" + drink + "_wort")
            recipe.save()
        })
    })

    // CDC 仅对此配方检查并消耗每个食材槽的四份材料，空桶走独立容器槽。
    event.recipes.dungeonsdelight
        .monster_cooking(
            "createdelight:ghastly_spirits_wort_bucket",
            [
                "#dungeonsdelight:raw_ghast",
                "#dungeonsdelight:raw_ghast",
                "minecraft:ghast_tear",
                "minecraft:glistering_melon_slice",
                "minecraft:sugar",
                "minecraft:soul_sand"
            ],
            80,
            1.0,
            "misc",
            "minecraft:bucket"
        )
        .id("createdelight:alcohol_preparation/ghastly_spirits")
})
