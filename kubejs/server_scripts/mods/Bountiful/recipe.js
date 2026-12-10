ServerEvents.recipes(e => {
    e.replaceInput(
        { mod: "bountiful", input: "minecraft:diamond" },
        "minecraft:diamond",
        "lightmanscurrency:trading_core"
    )
    e.replaceInput(
        { mod: "bountiful", input: "minecraft:gold_ingot" },
        "minecraft:gold_ingot",
        "lightmanscurrency:trading_core"
    )
})
