ServerEvents.recipes(e => {
    const { createmetallurgy, create, minecraft, vintageimprovements, kubejs } = e.recipes

    remove_recipes_type(e, [
        "fluidlogistics:bulk_cooling",
        "fluidlogistics:inactive_bulk_cooling",
        "fluidlogistics:cooling_mixing",
        "fluidlogistics:cooling_compacting"
    ])

    remove_recipes_id(e, [
        "fluidlogistics:multi_fluid_tank",
        "fluidlogistics:horizontal_multi_fluid_tank",
        "fluidlogistics:mechanical_fluid_gun",
        "fluidlogistics:faucet",
        "fluidlogistics:fluid_transporter",
        "fluidlogistics:multi_fluid_access_port_h",
        "fluidlogistics:multi_fluid_access_port",
        "fluidlogistics:fluid_packager",
        "fluidlogistics:cooling/snow_block_to_powder_snow",
        "fluidlogistics:cooling/frost_cake",
        "fluidlogistics:compat/farmersdelight/copper_basket",
        "fluidlogistics:oscillating_steam_engine"
    ])

    create
        .filling("fluidlogistics:multi_fluid_tank", [
            "create:fluid_tank",
            Fluid.of("createmetallurgy:molten_brass", 270)
        ])
        .id("createdelight:multi_fluid_tank")

    create
        .filling("fluidlogistics:horizontal_multi_fluid_tank", [
            "create_connected:fluid_vessel",
            Fluid.of("createmetallurgy:molten_brass", 270)
        ])
        .id("createdelight:horizontal_multi_fluid_tank")

    e.replaceInput({ id: "fluidlogistics:copper_basin" }, "minecraft:copper_ingot", "create:copper_sheet")
    e.replaceInput({ id: "fluidlogistics:fluid_pump" }, "create:cogwheel", "create:fluid_pipe")
    e.replaceInput(
        { id: "fluidlogistics:mechanical_crafting/infinite_fluid_tank" },
        "minecraft:netherite_ingot",
        "northstar:martian_steel_sheet"
    )
    e.replaceInput(
        { id: "fluidlogistics:mechanical_crafting/infinite_fluid_tank" },
        "create:railway_casing",
        "ae2:spatial_io_port"
    )
    e.replaceInput(
        { id: "fluidlogistics:mechanical_crafting/infinite_fluid_tank" },
        "create:sturdy_sheet",
        "createdelight:space_casing"
    )
    e.replaceInput({ id: "fluidlogistics:smart_faucet" }, "minecraft:copper_ingot", "fluidlogistics:faucet")

    e.forEachRecipe({ id: "fluidlogistics:fluid_inventory_access_port" }, recipe => {
        recipe.set("result", Item.of("fluidlogistics:fluid_inventory_access_port", 2))
    })

    kubejs
        .shaped("fluidlogistics:mechanical_fluid_gun", ["AAB", "AC ", "DE "], {
            A: "create:copper_sheet",
            B: "create:spout",
            C: "#forge:spring/between_500_2_1000",
            D: "create_sa:hydraulic_engine",
            E: "create:copper_casing"
        })
        .id("createdelight:mechanical_fluid_gun")

    kubejs
        .shaped("2x fluidlogistics:faucet", [" A ", "BCB", " D "], {
            A: "create:copper_valve_handle",
            B: "create:copper_sheet",
            C: "#forge:spring/below_500",
            D: "minecraft:dried_kelp"
        })
        .id("createdelight:faucet")

    kubejs
        .shaped("fluidlogistics:fluid_transporter", [" A ", "BCB", " A "], {
            A: "create:brass_funnel",
            B: "fluidlogistics:smart_faucet",
            C: "create_sa:hydraulic_engine"
        })
        .id("createdelight:fluid_transporter")

    kubejs
        .shaped("fluidlogistics:multi_fluid_access_port", [" A ", "BCB", " B "], {
            A: "create:copper_sheet",
            B: "create:smart_fluid_pipe",
            C: "fluidlogistics:fluid_transporter"
        })
        .id("createdelight:multi_fluid_access_port")

    kubejs
        .shaped("fluidlogistics:copper_schematicannon", ["AAA", "ABA", "AAA"], {
            A: "create:copper_sheet",
            B: "create:schematicannon"
        })
        .id("createdelight:copper_schematicannon")

    let basket = Ingredient.of(["farmersdelight:wooden_basket", "farmersdelight:bamboo_basket"])

    kubejs.shapeless("fluidlogistics:copper_basket", [basket, "create:fluid_tank"]).id("createdelight:copper_basket")

    kubejs
        .shapeless("fluidlogistics:oscillating_steam_engine", [
            "create:steam_engine",
            "createdieselgenerators:pumpjack_head"
        ])
        .id("createdelight:oscillating_steam_engine")
})
