function registerCreateLogistics(e) {
    e.shaped("create:stock_link",
        [
            "A",
            "B",
            "C"
        ], {
            A: "create:transmitter",
            B: "create:item_vault",
            C: "create:brass_casing",
        }
    )
    .id("createdelight:crafting/logistics/stock_link")
    e.shaped("create:transmitter",
        [
            "A",
            "B"
        ], {
            A: "minecraft:redstone_torch",
            B: "createaddition:copper_spool"
        }
    )
    .id("createdelight:crafting/materials/transmitter")
    e.shaped("create:package_frogport",
        [
            "A",
            "B",
            "C"
        ], {
            A: "iceandfire:chain_sticky",
            B: "create:item_vault",
            C: "create:andesite_casing",
        }
    )
    .id("createdelight:crafting/logistics/package_frogport")
    e.shaped("minecraft:chain",
        [
            "B",
            "A",
            "B"
        ], {
            A: "createaddition:iron_rod",
            B: "minecraft:iron_nugget"
        }
    )
    .id("minecraft:chain")
    e.shaped("minecraft:chain",
        [
            "B",
            "A",
            "B"
        ], {
            A: "vintageimprovements:zinc_rod",
            B: "create:zinc_nugget"
        }
    )
    .id("createdelight:crafting/appliances/chain_from_zinc")
    e.shaped("create:mechanical_harvester",
        [
            "ABA",
            "ABA",
            " C "
        ], {
            A: "create:iron_sheet",
            B: "createaddition:iron_rod",
            C: "create:andesite_casing",
        }
    )
    .id("createdelight:crafting/kinetics/mechanical_harvester")
    e.shaped("create:packager",
        [
            " A ",
            "ABA",
            "CAC",
        ], {
            A: "create:iron_sheet",
            B: "create:cardboard_block",
            C: "minecraft:redstone",
        }
    ).id("createdelight:crafting/logistics/packager")
    e.shaped("create:andesite_tunnel",
        [
            "AA",
            "BB"
        ], {
            A: "createdeco:andesite_sheet",
            B: "minecraft:dried_kelp",
        }
    ).id("createdelight:crafting/logistics/andesite_tunnel")
    e.shaped("create:andesite_funnel",
        [
            "A",
            "B"
        ], {
            A: "createdeco:andesite_sheet",
            B: "minecraft:dried_kelp",
        }
    ).id("createdelight:crafting/logistics/andesite_funnel")
}
