ClientEvents.highPriorityAssets(event => {
    if (!Platform.isLoaded("brewinandchewin")) return

    // B&C 按流体 ID 覆盖映射。避开各模组随包提供的图标，尤其是药水和糖浆的动态 NBT。
    const upstream = {
        minecraft: ["water", "milk"],
        create: ["potion", "tea"],
        brewinandchewin: [
            "honey",
            "beer",
            "vodka",
            "mead",
            "egg_grog",
            "strongroot_ale",
            "rice_wine",
            "glittering_grenadine",
            "steel_toe_stout",
            "dread_nog",
            "kombucha",
            "saccharine_rum",
            "pale_jane",
            "salty_folly",
            "bloody_mary",
            "red_rum",
            "withering_dross",
            "flaxen_cheese",
            "scarlet_cheese"
        ],
        farmersrespite: [
            "apple_cider",
            "strong_apple_cider",
            "hot_cocoa",
            "strong_hot_cocoa",
            "melon_juice",
            "strong_melon_juice"
        ],
        collectorsreap: [
            "lime_juice",
            "strong_lime_juice",
            "berry_limeade",
            "pink_limeade",
            "mint_limeade",
            "lime_green_tea",
            "pomegranate_black_tea",
            "vernal_purge",
            "strong_vernal_purge",
            "limbo_brew",
            "long_limbo_brew",
            "strong_limbo_brew",
            "sweet_recovery",
            "long_sweet_recovery",
            "strong_sweet_recovery",
            "deific_blood",
            "hermits_sour",
            "rose_moon",
            "reanimators_garden",
            "heavens_cream",
            "cream_cheese"
        ],
        cosmopolitan: [
            "berry_syrup",
            "berry_syrup_sour",
            "berry_syrup_bitter",
            "berry_syrup_spicy",
            "berry_syrup_strange",
            "cream",
            "birch_sap",
            "steeleaf_nectar",
            "twilight_chartreuse",
            "smoggy_aperol",
            "wildberry_punch",
            "root_beer",
            "green_beer",
            "cachaca",
            "molasses",
            "generic_romance",
            "exotic_mirage",
            "neverending_night",
            "morning_fog"
        ]
    }
    const teas = [
        "green_tea",
        "yellow_tea",
        "black_tea",
        "rose_hip_tea",
        "dandelion_tea",
        "purulent_tea",
        "gamblers_tea",
        "coffee"
    ]
    teas.forEach(tea => upstream.farmersrespite.push(tea, "long_" + tea, "strong_" + tea))

    const displays = {}
    function addDisplay(fluid, item) {
        if (!fluid || !Fluid.exists(fluid) || !Item.exists(item) || displays[fluid]) return
        const parts = fluid.split(":")
        if (upstream[parts[0]] && upstream[parts[0]].includes(parts[1])) return
        displays[fluid] = { id: item, optional: true }
    }

    global.CDFixedFluidContainers.entries.forEach(entry => {
        if (!entry.clientDisplay || !Item.exists(entry.item)) return
        addDisplay(global.CDFixedFluidContainers.resolveFluid(entry), entry.item)
    })
    addDisplay("creategearsandtavern:rum", "kaleidoscope_tavern:rum")
    addDisplay("creategearsandtavern:vodka", "kaleidoscope_tavern:vodka")
    addDisplay("create:honey", "minecraft:honey_bottle")
    addDisplay("cosmopolitan:condensed_milk", "cosmopolitan:condensed_milk_bucket")
    addDisplay("northeast_china_delight:soy_sauce", "northeast_china_delight:soy_sauce")
    event.add("createdelight:brewinandchewin/fluid_item_displays/drinks", displays)
})
