ServerEvents.recipes(e => {
    const { create, vintageimprovements } = e.recipes
    remove_recipes_output(e, ["createcafe:oreo_dough"])
    remove_recipes_id(e, [
        "createcafe:mixing/sugar_melting",
        "createcafe:filling/tamarind_tea_filling",
        "createcafe:filling/lavender_tea_filling",
        "createcafe:filling/aloe_tea_filling",
        "createcafe:filling/blackberry_tea_filling",
        "createcafe:filling/guava_tea_filling",
        "createcafe:filling/passionfruit_tea_filling",
        "createcafe:filling/redlove_tea_filling",
        "createcafe:filling/apricot_tea_filling",
        "createcafe:filling/barberry_tea_filling",
        "createcafe:filling/jackfruit_tea_filling",
        "createcafe:filling/gooseberry_tea_filling",
        "createcafe:filling/mandarin_tea_filling",
        "createcafe:filling/starfruit_tea_filling",
        "createcafe:filling/dragonfruit_tea_filling",
        "createcafe:filling/papaya_tea_filling",
        "createcafe:filling/grapefruit_tea_filling",
        "createcafe:filling/mana_tea_filling",
        "createcafe:filling/pomelo_tea_filling",
        "createcafe:filling/citron_tea_filling",
        "createcafe:filling/raspberry_tea_filling",
        "createcafe:filling/yucca_tea_filling",
        "createcafe:filling/plum_tea_filling",
        "createcafe:filling/coffee/banana_iced_coffee_filling",
        "createcafe:filling/coffee/caramel_iced_coffee_filling",
        "createcafe:filling/coffee/mint_iced_coffee_filling",
        "createcafe:filling/coffee/vanilla_iced_coffee_filling",
        "createcafe:filling/coffee/strawberry_iced_coffee_filling",
        "createcafe:filling/coffee/coconut_iced_coffee_filling",
        "createcafe:sequenced_assembly/oreo_assembling",
        "createcafe:milling/oreo_milling",
        "createcafe:crushing/oreo_crushing",
        "createcafe:mixing/raw_boba_to_boba_mixing",
        "createcafe:mixing/coffee/coffee_mixing",
        "createcafe:filling/coffee/iced_coffee_filling",
        "createdelight:milling/coffee_beans"
    ])
    const milkTeaFlavors = [
        "aloe",
        "apple",
        "apricot",
        "avocado",
        "banana",
        "barberry",
        "blackberry",
        "blood",
        "blueberry",
        "cherry",
        "citron",
        "coconut",
        "dragonfruit",
        "durian",
        "fig",
        "gooseberry",
        "grape",
        "grapefruit",
        "guava",
        "jackfruit",
        "kiwi",
        "lavender",
        "lemon",
        "lime",
        "lychee",
        "mana",
        "mandarin",
        "mango",
        "orange",
        "oreo",
        "papaya",
        "passionfruit",
        "peach",
        "persimmon",
        "pineapple",
        "plum",
        "pomegranate",
        "pomelo",
        "pumpkin",
        "raspberry",
        "redlove",
        "starfruit",
        "strawberry",
        "sweetberry",
        "tamarind",
        "vanilla",
        "watermelon",
        "yucca"
    ]
    const milkTeaItemNames = {
        blood: "blood_orange",
        mana: "mana_berry"
    }
    // 逆转原生灌装，保留杯中的珍珠，并交由 QFF 传递奶茶品质。
    milkTeaFlavors.forEach(flavor => {
        create
            .emptying(
                ["createcafe:boba_cup", Fluid.of(`createcafe:${flavor}_tea`, 250)],
                `createcafe:${milkTeaItemNames[flavor] || flavor}_milk_tea`
            )
            .id(`createdelight:emptying/${flavor}_milk_tea`)
    })
    create
        .mixing(Fluid.of("createdelightcore:base_syrup", 50), "minecraft:sugar")
        .heated()
        .id("createdelight:mixing/sugar_melting")
    vintageimprovements
        .vacuumizing("minecraft:sugar", Fluid.of("createdelightcore:base_syrup", 50))
        .id("createdelight:vacuumizing/melted_sugar_vacuumizing")
    create
        .compacting("createdelightcore:base_syrup", Fluid.of("createdelightcore:base_syrup", 1000))
        .id("createdelight:compacting/base_syrup")
    create
        .compacting("createdelightcore:strawberry_syrup", Fluid.of("createdelightcore:strawberry_syrup", 1000))
        .id("createdelight:compacting/strawberry_syrup")
    create
        .compacting("createdelightcore:banana_syrup", Fluid.of("createdelightcore:banana_syrup", 1000))
        .id("createdelight:compacting/banana_syrup")
    create
        .compacting("createdelightcore:vanilla_syrup", Fluid.of("createdelightcore:vanilla_syrup", 1000))
        .id("createdelight:compacting/vanilla_syrup")
    create
        .compacting("createdelightcore:mint_syrup", Fluid.of("createdelightcore:mint_syrup", 1000))
        .id("createdelight:compacting/mint_syrup")
    create
        .compacting("createdelightcore:coconut_syrup", Fluid.of("createdelightcore:coconut_syrup", 1000))
        .id("createdelight:compacting/coconut_syrup")
    create
        .mixing(Fluid.of("createdelightcore:vanilla_syrup", 250), [
            Fluid.of("createdelightcore:base_syrup", 250),
            "#neapolitan:vanilla"
        ])
        .heated()
        .id("createdelight:mixing/syrups/vanilla_syrup_mixing2")
    create
        .mixing(Fluid.of("createdelightcore:banana_syrup", 250), [
            Fluid.of("createdelightcore:base_syrup", 250),
            "#forge:fruits/banana"
        ])
        .heated()
        .id("createdelight:mixing/syrups/banana_syrup_mixing")
    create
        .mixing(Fluid.of("createdelightcore:strawberry_syrup", 250), [
            Fluid.of("createdelightcore:base_syrup", 250),
            "#forge:fruits/strawberry"
        ])
        .heated()
        .id("createdelight:mixing/syrups/strawberry_syrup_mixing")
    create
        .mixing(Fluid.of("createdelightcore:mint_syrup", 250), [
            Fluid.of("createdelightcore:base_syrup", 250),
            "#neapolitan:mint_leaves"
        ])
        .heated()
        .id("createdelight:mixing/syrups/mint_syrup_mixing")
    create
        .mixing(Fluid.of("createdelightcore:coconut_syrup", 250), [
            Fluid.of("createdelightcore:base_syrup", 250),
            "#forge:fruits/coconut"
        ])
        .heated()
        .id("createdelight:mixing/syrups/coconut_syrup_mixing")
    create
        .mixing("createcafe:boba", ["createcafe:raw_boba", Fluid.of("createdelightcore:base_syrup", 250)])
        .heated()
        .id("createdelight:mixing/raw_boba_to_boba_mixing")
    create
        .mixing("createcafe:oreo_dough", ["bakeries:flour", "ratatouille:cocoa_powder", Fluid.water(250)])
        .id("createdelight:mixing/oreo_dough_mixing")
    create
        .mixing(Fluid.of("createdelight:filling", 1000), [
            Fluid.of("createdelightcore:base_syrup", 1000),
            "bakeries:foamed_cream"
        ])
        .heated()
        .id("createdelight:mixing/oreo_filling_mixing")
    create
        .mixing(Fluid.of("createdelight:filling", 1000), [
            Fluid.of("createdelightcore:base_syrup", 1000),
            Fluid.of("cosmopolitan:cream", 250)
        ])
        .heated()
        .id("createdelight:mixing/oreo_filling_mixing_2")
    create
        .filling("createcafe:iced_coffee", [
            "createcafe:iced_coffee_cup_ice",
            Fluid.of("createdelight:americano_fluid", 500)
        ])
        .id("createdelight:filling/iced_coffee")
    create
        .filling("createcafe:vanilla_iced_coffee", [
            "createcafe:iced_coffee",
            Fluid.of("createdelightcore:vanilla_syrup", 250)
        ])
        .id("createdelight:filling/coffee/vanilla_iced_coffee_filling")
    create
        .filling("createcafe:strawberry_iced_coffee", [
            "createcafe:iced_coffee",
            Fluid.of("createdelightcore:strawberry_syrup", 250)
        ])
        .id("createdelight:filling/coffee/strawberry_iced_coffee_filling")
    create
        .filling("createcafe:mint_iced_coffee", [
            "createcafe:iced_coffee",
            Fluid.of("createdelightcore:mint_syrup", 250)
        ])
        .id("createdelight:filling/coffee/mint_iced_coffee_filling")
    create
        .filling("createcafe:banana_iced_coffee", [
            "createcafe:iced_coffee",
            Fluid.of("createdelightcore:banana_syrup", 250)
        ])
        .id("createdelight:filling/coffee/banana_iced_coffee_filling")
    create
        .filling("createcafe:coconut_iced_coffee", [
            "createcafe:iced_coffee",
            Fluid.of("createdelightcore:coconut_syrup", 250)
        ])
        .id("createdelight:filling/coffee/coconut_iced_coffee_filling")
    {
        let iner = "createcafe:oreo_incomplete"
        create
            .sequenced_assembly("createcafe:oreo", "createcafe:oreo_half", [
                create.filling(iner, [iner, Fluid.of("createdelight:filling", 250)]),
                create.deploying(iner, [iner, "createcafe:oreo_half"])
            ])
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:sequenced_assembly/oreo_assembling")
    }
    create
        .milling(["2x createcafe:oreo_crushed", Item.of("createcafe:oreo_crushed").withChance(0.25)], "createcafe:oreo")
        .id("createdelight:milling/oreo_milling")
    create
        .crushing(
            ["2x createcafe:oreo_crushed", Item.of("createcafe:oreo_crushed").withChance(0.25)],
            "createcafe:oreo"
        )
        .id("createdelight:crushing/oreo_crushing")
    create.milling("createcafe:oreo_crushed", "createcafe:oreo_half").id("createdelight:crushing/oreo_half_crushing")
    threshing(e, "createcafe:coffee_fruit", [
        "2x createcafe:coffee_beans",
        Item.of("2x createcafe:coffee_beans").withChance(0.5),
        "createaddition:biomass"
    ])
})
