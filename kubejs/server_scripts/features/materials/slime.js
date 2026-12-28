ServerEvents.recipes(e => {
    const { create, createmetallurgy, vintageimprovements } = e.recipes
    create
        .compacting("ratatouille:sausage_casing", Fluid.of("createdelightcore:slime", 30))
        .id("createdelight:compacting/sausage_casing")
    create
        .compacting("minecraft:slime_block", Fluid.of("createdelightcore:slime", 810))
        .id("createdelight:compacting/slime_block")
    create
        .compacting("minecraft:slime_ball", Fluid.of("createdelightcore:slime", 90))
        .id("createdelight:compacting/slime_ball")
    create
        .mixing(Fluid.of("createdelightcore:slime", 90), "minecraft:slime_ball")
        .heated()
        .id("createdelight:mixing/slime_fluid_1")
    create
        .mixing(Fluid.of("createdelightcore:slime", 810), "minecraft:slime_block")
        .heated()
        .id("createdelight:mixing/slime_fluid_2")
    create
        .filling("create:super_glue", ["create:iron_sheet", Fluid.of("createdelightcore:slime", 90)])
        .id("createdelight:filling/super_glue")
    vintageimprovements
        .pressurizing(Fluid.of("createdelightcore:slime", 30), "minecraft:kelp")
        .heated()
        .id("createdelight:pressurizing/slime_fluid")
})
