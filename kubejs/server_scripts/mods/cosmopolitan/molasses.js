ServerEvents.recipes(e => {
    const { create, vintageimprovements } = e.recipes
    remove_recipes_id(e, ["cosmopolitan:farmersdelight/sugar_from_molasses_bottle"])

    create
        .compacting(Fluid.of("cosmopolitan:molasses", 500), ["minecraft:sugar_cane", Fluid.water(250)])
        .id("createdelight:compacting/molasses_from_sugar_cane")
    create
        .compacting(Fluid.of("cosmopolitan:molasses", 500), ["minecraft:beetroot", Fluid.water(250)])
        .id("createdelight:compacting/molasses_from_beetroot")
    create
        .compacting(Fluid.of("cosmopolitan:molasses", 500), ["3x alexscaves:licoroot_vine", Fluid.water(250)])
        .id("createdelight:compacting/molasses_from_licoroot_vine")
    vintageimprovements
        .pressurizing(
            [Fluid.of("createdelightcore:base_syrup", 500), Fluid.water(500)],
            Fluid.of("cosmopolitan:molasses", 1000)
        )
        .secondaryFluidOutput(1)
        .heated()
        .id("createdelight:pressurizing/melted_sugar")
})
