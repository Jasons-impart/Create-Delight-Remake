ServerEvents.recipes(e => {
    const { create, vintageimprovements, kubejs } = e.recipes
    remove_recipes_type(e, [
        "bakeries:oven",
        "bakeries:bread_knife",
        "bakeries:coffee",
        "bakeries:flour_sieve",
        "bakeries:blender"
    ])
    remove_recipes_id(e, [
        "farmersdelight:wheat_dough_from_eggs",
        "create:crafting/appliances/dough",
        "create:splashing/wheat_flour",
        "create:mixing/dough_by_mixing",
        "bakeries:blender/bottle_cream",
        "bakeries:blender/butter_cube",
        "bakeries:bottle_milk",
        "bakeries:butter_cube",
        "bakeries:fermentation_tank",
        "bakeries:black_white_concrete",
        "bakeries:flour_sieve",
        "bakeries:blender/meat_floss",
        "bakeries:blender",
        "bakeries:oven",
        "bakeries:salt",
        "bakeries:pineapple_bun_dough",
        "bakeries:salt_croissant_dough",
        "bakeries:berry_bread_dough",
        "bakeries:mould_toast_dough",
        "bakeries:cheese_cocoa_toast_dough",
        "bakeries:brown_sugar_roll_dough",
        "bakeries:meat_floss_bread_roll",
        "bakeries:focaccia",
        "bakeries:drink_cup",
        "bakeries:soak_coffee_cut_cake_base",
        "bakeries:coffee_table",
        "bakeries:sofa",
        "bakeries:sofa_light_gray",
        "bakeries:sofa_red",
        "bakeries:integration/create/mixing/cheese_cream",
        "bakeries:bagel_filled_sauce",
        "bakeries:mould_cake_paste",
        "bakeries:cream_pumpkin_pie_dough",
        "bakeries:integration/create/mixing/crispy_dough",
        "bakeries:integration/create/mixing/foamed_cream",
        "bakeries:integration/create/mixing/butter_cube",
        "bakeries:paper_cup",
        "bakeries:integration/create/milling/flour",
        "bakeries:dirty_choco_croissant",
        "bakeries:stone_kiln/ciabatta",
        "bakeries:stone_kiln/country_bread",
        "bakeries:stone_kiln/baguette",
        "bakeries:stone_kiln/focaccia",
        "bakeries:honey_butter_spread_toast",
        "bakeries:integration/farmersdelight/luncheon_meat_sandwich",
        "bakeries:bake_sliced_toast",
        "bakeries:integration/create/mixing/butter_flour_sand",
        "bakeries:integration/create/mixing/honey_butter",
        "bakeries:pineapple_oil",
        "bakeries:dough_crafting_table/scone_dough",
        "bakeries:tray_yuntui_mooncake",
        "bakeries:compat/raw_yuntui_mooncake",
        "bakeries:yuntui_mooncake",
        "bakeries:dough_crafting_table/pizza_flatbread",
        "bakeries:integration/create/sequenced_assembly/toast_dough"
    ])
    remove_recipes_output(e, [
        "vintagedelight:oat_dough",
        "bakeries:sweet_dough",
        "bakeries:whole_wheat_dough",
        "bakeries:whole_wheat_flour",
        "bakeries:whole_wheat_flour_bag",
        "bakeries:salted_dough",
        "bakeries:pastry",
        "bakeries:cocoa_dough",
        "bakeries:cocoa_powder",
        "bakeries:olive_oil",
        "bakeries:ground_coffee",
        "bakeries:coffee_bean"
    ])


    //展示框
    e.replaceInput({ id: "bakeries:menu_blcok" }, "minecraft:gray_wool", "minecraft:item_frame")

    e.replaceInput({}, "bakeries:bottle_cream", "bakeries:foamed_cream")
    e.replaceInput({}, "bakeries:cake_paste_bucket", "createdelight:cake_batter_bucket")
    e.replaceInput({id: "bakeries:compat/raw_yuntui_mooncake"}, "bakeries:crispy_dough", "createdelight:oil_dough")
    create.mixing("4x bakeries:honey_butter", [FluidIngredients("forge:honey", 250), "2x createdelight:butter"])
        .id("createdelight:mixing/honey_butter")
    // 模具
    vintageimprovements.curving(
        'bakeries:mould',
        'createdeco:industrial_iron_sheet'
    ).mode(4).id("createdelight:mould")
    // 粗盐块
    kubejs.shapeless(
        "vintagedelight:salt_dust",
        "bakeries:raw_salt_block"
    ).id("createdelight:shapeless/salt_dust")
    registerBakeriesDough(e)
    registerBakeriesBreadAssembly(e)
    registerBakeriesBakingAndFocaccia(e)
    //其他
    vintageimprovements.vacuumizing(
        [
            Fluid.water(25),
            "bakeries:brown_sugar_cube"
        ],
        Fluid.of("cosmopolitan:molasses", 50)
    )
        .secondaryFluidOutput(0)
        .heated()
        .id("createdelight:vacuumizing/brown_sugar_cube")
    registerBakeriesBreadSlices(e)
    registerBakeriesPastries(e)
    registerBakeriesBreadFillings(e)
    registerBakeriesCakes(e)
    registerBakeriesDoughTable(e)
})
