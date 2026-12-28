function registerCreateComponents(e) {
    const { create, vintageimprovements, kubejs, create_new_age, createmetallurgy } = e.recipes
    create
        .mixing("2x create:brass_nugget", ["#forge:nuggets/copper", "#forge:nuggets/zinc"], 400)
        .heated()
        .id("createdelight:mixing/brass_nugget")

    let iner = "create:incomplete_precision_mechanism"
    create
        .sequenced_assembly("create:precision_mechanism", "create:golden_sheet", [
            create.deploying(iner, [iner, "create:cogwheel"]),
            create.deploying(iner, [iner, "create:large_cogwheel"]),
            create.deploying(iner, [iner, "#forge:spring/between_500_2_1000"])
        ])
        .transitionalItem(iner)
        .loops(3)
        .id("createdelight:sequenced_assembly/precision_mechanism")

    let iner_2 = "createdelight:incomplete_electron_tube"
    create
        .sequenced_assembly("2x create:electron_tube", "create:iron_sheet", [
            create.deploying(iner_2, [iner_2, "#forge:wires/electric"]),
            create.filling(iner_2, [iner_2, Fluid.of("createmetallurgy:molten_tin", 10)]),
            create.deploying(iner_2, [iner_2, "create:polished_rose_quartz"]),
            create.cutting(iner_2, iner_2)
        ])
        .transitionalItem(iner_2)
        .loops(1)
        .id("createdelight:crafting/materials/electron_tube")
    {
        let iner = "createdelight:incomplete_electron_tube"
        create
            .sequenced_assembly(["create:electron_tube", "create:iron_sheet"], "create:iron_sheet", [
                create.deploying(iner, [iner, "create:polished_rose_quartz"])
            ])
            .transitionalItem(iner_2)
            .loops(1)
            .id("createdelight:crafting/materials/electron_tube_2")
    }
    create_new_age
        .energising("create:electron_tube", "createdelight:bleak_electron_tube", 10000)
        .id("createdelight:energising/bleak_electron_tube")
    vintageimprovements
        .turning("8x create:chute", "#forge:storage_blocks/iron")
        .id("createdelight:crafting/kinetics/chute_2")
    vintageimprovements
        .turning("3x create:item_vault", "#forge:storage_blocks/iron")
        .id("createdelight:crafting/kinetics/item_vault_2")
    vintageimprovements
        .turning("3x create:fluid_tank", "minecraft:copper_block")
        .id("createdelight:crafting/kinetics/fluid_tank_2")
    vintageimprovements
        .curving("create:fluid_pipe", "create:copper_sheet", 4)
        .id("createdelight:crafting/kinetics/fluid_pipe_2")

    //青铜制作铜相关物品
    kubejs
        .shaped("12x create:fluid_pipe", [["#forge:plates/bronze", "#forge:ingots/bronze", "#forge:plates/bronze"]])
        .id("createdelight:crafting/kinetics/fluid_pipe_from_bronze")
    kubejs
        .shaped("12x create:fluid_pipe", [["#forge:plates/bronze"], ["#forge:ingots/bronze"], ["#forge:plates/bronze"]])
        .id("createdelight:crafting/kinetics/fluid_pipe_from_bronze_vertical")
    kubejs
        .shaped("3x create_connected:fluid_vessel", [
            ["#forge:plates/bronze", "minecraft:barrel", "#forge:plates/bronze"]
        ])
        .id("createdelight:crafting/kinetics/fluid_vessel_from_bronze")
    kubejs
        .shaped("3x create:fluid_tank", [["#forge:plates/bronze"], ["minecraft:barrel"], ["#forge:plates/bronze"]])
        .id("createdelight:crafting/kinetics/fluid_tank_from_bronze")
    vintageimprovements
        .turning("9x create:fluid_tank", "#forge:storage_blocks/bronze")
        .id("createdelight:crafting/kinetics/fluid_tank_from_bronze_2")
    vintageimprovements
        .curving("3x create:fluid_pipe", "#forge:plates/bronze", 4)
        .id("createdelight:crafting/kinetics/fluid_pipe_from_bronze_2")

    //钨制作铁相关物品
    kubejs
        .shaped("12x create:chute", [
            [["#forge:plates/tungsten"], ["#forge:ingots/tungsten"], ["#forge:plates/tungsten"]]
        ])
        .id("createdelight:crafting/kinetics/chute_from_tungsten")
    kubejs
        .shaped("3x create_connected:item_silo", [
            ["#forge:plates/tungsten", "minecraft:barrel", "#forge:plates/tungsten"]
        ])
        .id("createdelight:crafting/kinetics/item_silo_from_tungsten")
    kubejs
        .shaped("3x create:item_vault", [["#forge:plates/tungsten"], ["minecraft:barrel"], ["#forge:plates/tungsten"]])
        .id("createdelight:crafting/kinetics/fluid_tank_from_tungsten")
    vintageimprovements
        .turning("9x create:item_vault", "#forge:storage_blocks/tungsten")
        .id("createdelight:crafting/kinetics/item_vault_from_tungsten_2")

    //坚固板的另一个配方
    vintageimprovements
        .hammering("create:sturdy_sheet", "#forge:ingots/steel")
        .id("createdelight:hammering/sturdy_sheet_from_steel")
    vintageimprovements
        .hammering("create:sturdy_sheet", "#forge:ingots/tungsten")
        .id("createdelight:hammering/sturdy_sheet_from_tungsten")
    createmetallurgy
        .casting_in_basin(
            "create:railway_casing",
            ["create:brass_casing", Fluid.of("createmetallurgy:molten_steel", 90)],
            70,
            true
        )
        .id("createdelight:casting_in_basin/railway_casing")

    createmetallurgy
        .casting_in_basin(
            "create:andesite_casing",
            ["#forge:stripped_logs", Fluid.of("createdelightcore:molten_andesite", 90)],
            70,
            true
        )
        .id("createdelight:casting_in_basin/andesite_casing")
}
