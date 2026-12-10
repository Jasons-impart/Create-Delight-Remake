ServerEvents.recipes(e => {
    const { create, kubejs } = e.recipes
    remove_recipes_id(e, [
        "create:crafting/kinetics/encased_chain_drive",
        "create:crafting/kinetics/encased_chain_drive_from_zinc"
    ])
    e.shapeless("3x create:encased_chain_drive", ["create:andesite_casing", "createaddition:iron_rod"]).id(
        "createdelight_connected:crafting/kinetics/encased_chain_drive"
    )
    e.shapeless("3x create:encased_chain_drive", ["create:andesite_casing", "vintageimprovements:zinc_rod"]).id(
        "createdelight_connected:crafting/kinetics/encased_chain_drive_from_zinc"
    )
    create
        .item_application("create_connected:fan_freezing_catalyst", [
            "create_connected:empty_fan_catalyst",
            "minecraft:powder_snow_bucket"
        ])
        .id("createdelight:item_application/kinetics/fan_freezing_catalyst_from_empty")
    kubejs
        .shapeless("create_connected:empty_fan_catalyst", "create_connected:fan_freezing_catalyst")
        .id("createdelight:crafting/kinetics/empty_fan_catalyst_from_fan_freezing")
})
