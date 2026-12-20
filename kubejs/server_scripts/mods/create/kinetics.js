function registerCreateKinetics(e) {
    const { kubejs } = e.recipes
    kubejs.shapeless(
        "create:weighted_ejector",
        [
            "#forge:spring/between_500_2_1000",
            "create:depot",
            "create:cogwheel"
        ]
    ).id("createdelight:crafting/kinetics/weighted_ejector")
    kubejs.shapeless(
        "3x create:portable_storage_interface",
        [
            "#forge:spring/below_500",
            "create:andesite_casing",
            "create:chute"
        ]
    ).id("createdelight:crafting/kinetics/portable_storage_interface")
    kubejs.shapeless(
        "create:portable_fluid_interface",
        [
            "#forge:spring/below_500",
            "create:copper_casing",
            "create:chute"
        ]
    ).id("createdelight:crafting/kinetics/portable_fluid_interface")
    kubejs.shaped(
        "create:spout", [
        "ABA",
        " C "
    ], {
        A: "create:copper_sheet",
        B: "create:copper_casing",
        C: "minecraft:dried_kelp"
    }
    ).id("createdelight:crafting/kinetics/spout")

    kubejs.shaped( "create:schematicannon",
    [
        "D D",
        "CAC",
        "BBB"
    ], {
        A: "minecraft:dispenser",
        B: "minecraft:smooth_stone",
        C: "#minecraft:logs",
        D: "create:iron_sheet"
    }
    ).id("createdelight:crafting/schematics/schematicannon")
    kubejs.shaped(
        "2x create:steam_engine", [
        " A ",
        " B ",
        " C "
    ], {
        A: "create:shaft",
        B: "#forge:spring/between_500_2_1000",
        C: "minecraft:copper_block"
    }
    ).id("createdelight:crafting/kinetics/steam_engine")
    kubejs.shaped(
        "create:steam_whistle", [
        " A ",
        " B ",
        " C "
    ], {
        A: "create:golden_sheet",
        B: "#forge:spring/below_500",
        C: "minecraft:copper_ingot"
    }
    ).id("createdelight:crafting/kinetics/steam_whistle")
    kubejs.shaped(
        "create:mechanical_arm", [
        "AAB",
        "AC ",
        "DE "
    ], {
        A: "create:brass_sheet",
        B: "create:andesite_alloy",
        C: "#forge:spring/between_500_2_1000",
        D: "create:precision_mechanism",
        E: "create:brass_casing"
    }
    ).id("createdelight:crafting/kinetics/mechanical_arm")
}
