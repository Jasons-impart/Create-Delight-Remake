ServerEvents.tags("minecraft:block", e => {
    e.add("create_dragons_plus:passive_block_freezers", [
        "create_connected:fan_freezing_catalyst",
        "createdelightcore:snowman_cooler"
    ])
})

ServerEvents.recipes(e => {
    freezing(e, "minecraft:snow_block", "minecraft:ice")
    freezing(e, "create:blaze_cake", [
        "create:powdered_obsidian",
        Item.of("create:cinder_flour").withChance(0.9)
    ])
    freezing(e, "minecraft:crying_obsidian", "minecraft:obsidian")
    freezing(e, "minecraft:snow", "minecraft:snow_block")
    freezing(e, "minecraft:snowball", "minecraft:snow")
    freezing(e, "minecraft:water_bucket", "minecraft:powder_snow_bucket")
})
