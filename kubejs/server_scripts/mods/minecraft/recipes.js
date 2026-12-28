ServerEvents.recipes(e => {
    const { vintageimprovements } = e.recipes
    remove_recipes_id(e, [
        "minecraft:dispenser",
        "minecraft:beetroot_soup",
        "minecraft:mushroom_stew",
        "minecraft:rabbit_stew_from_brown_mushroom",
        "minecraft:rabbit_stew_from_red_mushroom"
    ])

    vintageimprovements
        .pressurizing("minecraft:glowstone_dust", "minecraft:glow_berries")
        .heated()
        .id("createdelight:pressurizing/glowstone_dust")

    vintageimprovements
        .pressurizing(["minecraft:deepslate"], [Fluid.lava(50), "#forge:cobblestone"])
        .heated()
        .id("createdelight:pressurizing/deepslate")

    vintageimprovements
        .vacuumizing("minecraft:blaze_rod", [
            "minecraft:blaze_powder",
            "minecraft:blaze_powder",
            "minecraft:blaze_powder",
            "minecraft:blaze_powder",
            "minecraft:stick"
        ])
        .id("createdelight:vacuumizing/blaze_rod")

    e.replaceInput({ id: "minecraft:sticky_piston" }, "minecraft:slime_ball", "#forge:slimeballs")
})
