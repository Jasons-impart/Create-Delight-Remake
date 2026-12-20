ServerEvents.recipes(e => {
    fermenting(e,
        "farmersdelight:rich_soil",
        [
            "farmersdelight:organic_compost",
            Fluid.water(100),
            "#forge:mushrooms"
        ], 600
    )
    fermenting(e,
        "mynethersdelight:resurgent_soil",
        [
            "mynethersdelight:letios_compost",
            Fluid.lava(100),
            ["minecraft:warped_fungus", "minecraft:crimson_fungus"]
        ], 600, "heated"
    )
})
