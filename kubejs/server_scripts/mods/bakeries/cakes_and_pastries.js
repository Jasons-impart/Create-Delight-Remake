function registerBakeriesPastries(e) {
    const { create, vintageimprovements, kubejs, bakeries } = e.recipes
    create
        .filling("bakeries:paper_cup_cake_paste", ["bakeries:paper_cup", Fluid.of("createdelight:cake_batter", 250)])
        .id("createdelight:filling/paper_cup_cake_paste")

    baking(e, "bakeries:paper_cup_cake_paste", "bakeries:cup_cake", 1, "food", 100)

    cutting(e, "ratatouille:cake_base", "2x bakeries:cut_cake_base")
    create
        .filling("bakeries:soak_coffee_cut_cake_base", [
            "bakeries:cut_cake_base",
            Fluid.of("createdelight:espresso_fluid", 250)
        ])
        .id("createdelight:filling/soak_coffee_cut_cake_base")
    create
        .compacting("bakeries:foamed_cream", [Fluid.of("cosmopolitan:cream", 250)])
        .heated()
        .id("createdelight:compacting/foamed_cream")
    create
        .mixing(Fluid.of("collectorsreap:cream_cheese", 500), [
            Fluid.of("cosmopolitan:cream", 250),
            Fluid.of("brewinandchewin:flaxen_cheese", 250)
        ])
        .id("createdelight:mixing/cheese_cream")
    create
        .compacting("bakeries:cheese_cream", Fluid.of("collectorsreap:cream_cheese", 250))
        .id("createdelight:compacting/cheese_cream")
    // create.filling("bakeries:crispy_dough", ["createdelight:oil_dough", FluidIngredients("forge:milk", 250)])
    //     .id("createdelight:filling/crispy_dough")
    create.cutting("8x bakeries:scone_dough", "createdelight:puff_pastry").id("createdelight:cutting/scone_dough")
    cutting(e, "bakeries:pound_cake", "4x bakeries:sliced_pound_cake")
    bakeries
        .dough_crafting_table("bakeries:scone_dough", "createdelight:puff_pastry", 8)
        .id("createdelight:dough_crafting_table/scone_dough")
    bakeries
        .dough_crafting_table("bakeries:pizza_flatbread", "ratatouille:salty_dough", 1)
        .id("createdelight:dough_crafting_table/pizza_flatbread")
    create
        .pressing("2x bakeries:pizza_flatbread", "ratatouille:salty_dough")
        .id("createdelight:pressing/pizza_flatbread")
    {
        let iner = "bakeries:mould"
        create
            .sequenced_assembly("bakeries:mould_pound_cake_paste", "bakeries:mould", [
                create.filling(iner, [iner, Fluid.of("createdelight:cake_batter", 500)]),
                create.deploying(iner, [iner, "#forge:animal_oil"])
            ])
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:sequence_assembly/mould_pound_cake_paste")
    }

    baking(e, "bakeries:mould_pound_cake_paste", "bakeries:mould_pound_cake", 1, "food", 100)
    {
        let iner = "bakeries:cut_cake_base"
        create
            .sequenced_assembly("bakeries:cream_cake", iner, [
                create.filling(iner, [iner, Fluid.of("cosmopolitan:cream", 250)]),
                create.deploying(iner, [iner, "bakeries:cut_cake_base"]),
                create.filling(iner, [iner, Fluid.of("cosmopolitan:cream", 250)]),
                create.deploying(iner, [iner, "#alexscaves:sweet_berries"])
            ])
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:sequence_assembly/cream_cake")
    }
    {
        let iner = "bakeries:soak_coffee_cut_cake_base"
        create
            .sequenced_assembly("bakeries:tiramisu", iner, [
                create.deploying(iner, [iner, "bakeries:cheese_cream"]),
                create.deploying(iner, [iner, "bakeries:soak_coffee_cut_cake_base"]),
                create.deploying(iner, [iner, "bakeries:cheese_cream"]),
                create.deploying(iner, [iner, "ratatouille:cocoa_powder"])
            ])
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:sequence_assembly/tiramisu")
    }
    // {
    //     let iner = "bakeries:mould_two"
    //     create.sequenced_assembly("bakeries:mould_carrot_cake_paste", "bakeries:mould_two", [
    //         create.filling(iner, [iner, Fluid.of("createdelight:cake_batter", 500)]),
    //         create.deploying(iner, [iner, "bakeries:brown_sugar_cube"]),
    //         create.deploying(iner, [iner, "minecraft:carrots"])
    //     ])
    //     .loops(1)
    //     .transitionalItem(iner)
    //     .id("createdelight:sequence_assembly/mould_carrot_cake_paste")
    // }

    // baking(e, "bakeries:mould_carrot_cake_paste", "bakeries:mould_carrot_cake", 1, "food", 100)
    vintageimprovements
        .curving(["bakeries:mould", "bakeries:toast"], "bakeries:mould_toast")
        .mode(2)
        .id("createdelight:curving/mould_toast")
    vintageimprovements
        .curving(["bakeries:mould", "bakeries:cheese_cocoa_toast"], "bakeries:mould_cheese_cocoa_toast")
        .mode(2)
        .id("createdelight:curving/mould_cheese_cocoa_toast")
    vintageimprovements
        .curving(["bakeries:mould", "bakeries:pound_cake"], "bakeries:mould_pound_cake")
        .mode(2)
        .id("createdelight:curving/mould_pound_cake")
    kubejs
        .shaped("4x bakeries:paper_cup", ["   ", "A A", " A "], {
            A: "bakeries:silicone_paper"
        })
        .id("createdelight:paper_cup")
}

function registerBakeriesCakes(e) {
    const { create, vintageimprovements, ratatouille } = e.recipes
    create
        .mixing(Fluid.of("createdelight:red_velvet_cake_batter", 1000), [
            Fluid.of("butchercraft:blood_fluid", 1000),
            "minecraft:sugar",
            "2x bakeries:flour"
        ])
        .id("createdelight:mixing/red_velvet_cake_batter")
    create
        .mixing(Fluid.of("createdelight:red_velvet_cake_batter", 1000), [
            Fluid.of("createdelight:cake_batter", 1000),
            "2x some_assembly_required:chopped_beetroot"
        ])
        .id("createdelight:mixing/red_velvet_cake_batter_2")
    create
        .filling("createdelight:red_velvet_cake_mold_filled", [
            Fluid.of("createdelight:red_velvet_cake_batter", 1000),
            "ratatouille:cake_mold"
        ])
        .id("createdelight:filling/red_velvet_cake_mold_filled")
    baking(e, "createdelight:red_velvet_cake_mold_filled", "createdelight:red_velvet_cake_mold_baked", 1, "food", 600)
    ratatouille
        .demolding(
            ["bakeries:red_velvet_cake_base", "ratatouille:cake_mold"],
            "createdelight:red_velvet_cake_mold_baked"
        )
        .id("createdelight:demolding/red_velvet_cake_mold_baked")
    create
        .sequenced_assembly("bakeries:mould_basque_cake_paste", "bakeries:mould_two", [
            create.filling("bakeries:mould_basque_cake_paste", [
                "bakeries:mould_two",
                Fluid.of("createdelight:cake_batter", 500)
            ]),
            create.deploying("bakeries:mould_basque_cake_paste", ["bakeries:mould_two", "#forge:cheese"])
        ])
        .loops(1)
        .transitionalItem("bakeries:mould_two")
        .id("createdelight:sequence_assembly/mould_basque_cake_paste")
    baking(e, "bakeries:mould_basque_cake_paste", "bakeries:mould_basque_cake", 1, "food", 100)
    baking(e, "bakeries:rice_bread_dough", "bakeries:rice_bread", 1, "food", 100)
    vintageimprovements
        .curving(["bakeries:mould_two", "bakeries:basque_cake"], "bakeries:mould_basque_cake")
        .mode(2)
        .id("createdelight:curving/mould_basque_cake")
}
