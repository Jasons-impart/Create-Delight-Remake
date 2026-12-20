function registerBakeriesBreadAssembly(e) {
    const { create, vintageimprovements, kubejs, createaddition } = e.recipes
    //面胚
    {
        let iner = "bakeries:sweet_dough"
        create.sequenced_assembly("4x bakeries:round_bread_dough", iner, [
            vintageimprovements.curving(iner, iner).mode(2),
            create.cutting(iner, iner)
        ])
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:sequenced_assembly/round_bread_dough")
    }
    vintageimprovements.curving("2x bakeries:bagel_dough", "bakeries:sweet_dough").mode(1).id("createdelight:curving/bagel_dough")
    vintageimprovements.curving("2x bakeries:whole_wheat_bagel_dough", "bakeries:whole_wheat_dough").mode(1).id("createdelight:curving/whole_wheat_bagel_dough")
    {
        let iner = "ratatouille:salty_dough"
        create.sequenced_assembly("2x bakeries:ciabatta_dough", iner,
            [
                vintageimprovements.curving(iner, iner).mode(1),
                create.cutting(iner, iner)
            ]
        )
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:sequenced_assembly/ciabatta_dough")
    }
    vintageimprovements.curving("bakeries:country_bread_dough", "ratatouille:salty_dough").mode(2).id("createdelight:curving/country_bread_dough")
    createaddition.rolling("createdelight:puff_pastry", "bakeries:croissant_dough").id("createdelight:rolling/croissant_dough")
    createaddition.rolling("ratatouille:salty_dough", "bakeries:baguette_dough").id("createdelight:rolling/baguette_dough")
    kubejs.shapeless(
        "bakeries:berry_bread_dough",
        [
            "bakeries:round_bread_dough",
            "minecraft:sweet_berries"
        ]
    ).id("createdelight:berry_bread_dough_manual_only")
    create.deploying(
        "bakeries:berry_bread_dough",
        [
            "bakeries:round_bread_dough",
            "minecraft:sweet_berries"
        ]
    ).id("createdelight:deploying/berry_bread_dough")
    kubejs.shapeless(
        'bakeries:salt_croissant_dough',
        [
            'bakeries:croissant_dough',
            'vintagedelight:salt_dust'
        ]
    ).id("createdelight:salt_croissant_dough_manual_only")
    create.deploying(
        "bakeries:salt_croissant_dough",
        [
            "bakeries:croissant_dough",
            "vintagedelight:salt_dust"
        ]
    ).id("createdelight:deploying/salt_croissant_dough")
    kubejs.shapeless(
        "bakeries:meat_floss_bread_roll",
        [
            "bakeries:sliced_toast",
            "bakeries:meat_floss"
        ]
    ).id("createdelight:meat_floss_bread_roll_manual_only")
    create.deploying(
        "bakeries:meat_floss_bread_roll",
        [
            "bakeries:sliced_toast",
            "bakeries:meat_floss"
        ]
    ).id("createdelight:deploying/meat_floss_bread_roll")
    kubejs.shapeless(
        'bakeries:pineapple_bun_dough',
        [
            'bakeries:round_bread_dough',
            'createdelight:butter',
            "minecraft:sugar"
        ]
    ).id("createdelight:pineapple_bun_dough_manual_only")
    {
        let iner = "bakeries:round_bread_dough"
        create.sequenced_assembly('bakeries:pineapple_bun_dough', 'bakeries:round_bread_dough',
            [
                create.deploying(iner, [iner, "minecraft:sugar"]),
                create.deploying(iner, [iner, 'createdelight:butter'])
            ]
        )
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:sequenced_assembly/pineapple_bun_dough")
    }
    kubejs.shapeless(
        'bakeries:brown_sugar_roll_dough',
        [
            'bakeries:round_bread_dough',
            'createdelight:butter',
            'bakeries:brown_sugar_cube'
        ]
    ).id("createdelight:brown_sugar_roll_dough_manual_only")
    {
        let iner = "bakeries:round_bread_dough"
        create.sequenced_assembly('bakeries:brown_sugar_roll_dough', iner,
            [
                create.deploying(iner, [iner, "bakeries:brown_sugar_cube"]),
                create.deploying(iner, [iner, 'createdelight:butter'])
            ]
        )
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:sequenced_assembly/brown_sugar_roll_dough")
    }
    kubejs.shapeless(
        "bakeries:mould_toast_dough",
        [
            "3x bakeries:round_bread_dough",
            "bakeries:mould"
        ]
    ).id("createdelight:mould_toast_dough_manual_only")
    kubejs.shapeless(
        "bakeries:mould_cheese_cocoa_toast_dough",
        [
            "bakeries:mould_toast_dough",
            "3x trailandtales_delight:cheese_slice",
            "3x ratatouille:cocoa_powder"
        ]
    ).id("createdelight:cheese_cocoa_toast_dough_manual_only")
    {
        let iner = "bakeries:mould"
        create.sequenced_assembly("bakeries:mould_cheese_cocoa_toast_dough", iner,
            [
                create.deploying(iner, [iner, "bakeries:round_bread_dough"]),
                create.deploying(iner, [iner, "trailandtales_delight:cheese_slice"]),
                create.deploying(iner, [iner, "ratatouille:cocoa_powder"])
            ]
        )
            .loops(3)
            .transitionalItem(iner)
            .id("createdelight:sequenced_assembly/mould_cheese_cocoa_toast_dough")
    }
    {
        let iner = "bakeries:mould_toast_dough"
        create.sequenced_assembly("bakeries:mould_cheese_cocoa_toast_dough", iner,
            [
                create.deploying(iner, [iner, "trailandtales_delight:cheese_slice"]),
                create.deploying(iner, [iner, "ratatouille:cocoa_powder"])
            ]
        )
            .loops(3)
            .transitionalItem(iner)
            .id("createdelight:sequenced_assembly/mould_cheese_cocoa_toast_dough_2")

    }
    {
        let iner = "bakeries:baguette"
        create.sequenced_assembly("2x bakeries:baguette_with_filling", iner,
            [
                create.cutting(iner, iner),
                create.deploying(iner, [iner, "#forge:vegetables/tomato"]),
                create.deploying(iner, [iner, "#forge:cooked_pork"]),
                create.cutting(iner, iner)
            ]
        )
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:sequenced_assembly/baguette_with_filling")
    }
    {
        let iner = 'bakeries:croissant'
        create.sequenced_assembly('2x bakeries:tomato_cheese_croissant_sandwich', iner,
            [
                create.cutting(iner, iner),
                create.deploying(iner, [iner, '#forge:vegetables/tomato']),
                create.deploying(iner, [iner, '#forge:cheese']),
            ]
        )
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:sequenced_assembly/tomato_cheese_croissant_sandwich")
    }
}

function registerBakeriesBakingAndFocaccia(e) {
    const { create, kubejs } = e.recipes
    //烤面包
    let breads = [
        ['bakeries:bagel_dough', "bakeries:bagel", 200],
        ['bakeries:whole_wheat_bagel_dough', 'bakeries:whole_wheat_bagel', 300],
        ['bakeries:round_bread_dough', 'bakeries:round_bread', 100],
        ['bakeries:berry_bread_dough', 'bakeries:berry_bread', 100],
        ['bakeries:baguette_dough', 'bakeries:baguette', 200],
        ['bakeries:croissant_dough', 'bakeries:croissant', 200],
        ['bakeries:salt_croissant_dough', 'bakeries:salt_croissant', 220],
        ['bakeries:brown_sugar_roll_dough', 'bakeries:brown_sugar_roll', 200],
        ['bakeries:pineapple_bun_dough', 'bakeries:pineapple_bun', 200],
        ['bakeries:country_bread_dough', 'bakeries:country_bread', 300],
        ['bakeries:ciabatta_dough', 'bakeries:ciabatta', 160],
        ['bakeries:mould_toast_dough', 'bakeries:mould_toast', 400],
        ['bakeries:mould_cheese_cocoa_toast_dough', 'bakeries:mould_cheese_cocoa_toast', 400],
        ['bakeries:focaccia_dough', 'bakeries:focaccia', 200]
    ]
    breads.forEach(([dough, bread, time]) => {
        baking(e, dough, bread, 1, "food", time)
    })
    //吐司脱模(存在诡异的bug现象)
    // e.custom({
    //     "type": "ratatouille:demolding",
    //     "ingredients": [
    //         {
    //             "item": "bakeries:mould_toast"
    //         }
    //     ],
    //     "results": [
    //         {
    //             "item": "bakeries:toast"
    //         },
    //         {
    //             "item": "bakeries:mould"
    //         }
    //     ]
    // }).id("createdelight:demolding/mould_toast")
    // e.custom({
    //     "type": "ratatouille:demolding",
    //     "ingredients": [
    //         {
    //             "item": "bakeries:mould_cheese_cocoa_toast"
    //         }
    //     ],
    //     "results": [
    //         {
    //             "item": "bakeries:cheese_cocoa_toast"
    //         },
    //         {
    //             "item": "bakeries:mould"
    //         }
    //     ]
    // }).id("createdelight:demolding/mould_cheese_cocoa_toast")

    kubejs.shaped("bakeries:focaccia_dough", [
        "ABC",
        " D "
    ], {
        A: "#forge:vegetables/onion",
        B: "#forge:vegetables/tomato",
        C: "northeast_china_delight:cooking_oil",
        D: "ratatouille:salty_dough"
    })
        .id("createdelight:focaccia")
    create.mixing("bakeries:focaccia_dough", [
        Fluid.of("createdieselgenerators:plant_oil", 250),
        "#forge:vegetables/onion",
        "#forge:vegetables/tomato",
        "ratatouille:salty_dough"
    ])
        .id("createdelight:mixing/focaccia")
}

function registerBakeriesBreadSlices(e) {
    const { create } = e.recipes
    //面包切割
    cutting(e, 'bakeries:toast', '4x bakeries:sliced_toast')
    cutting(e, 'bakeries:cheese_cocoa_toast', '4x bakeries:sliced_cheese_cocoa_toast')
    cutting(e, 'bakeries:country_bread', '6x bakeries:country_bread_slice')
    create.cutting(
        '4x bakeries:sliced_toast',
        'bakeries:toast'
    ).id("createdelight:cutting/toast")
    create.cutting(
        '4x bakeries:sliced_cheese_cocoa_toast',
        'bakeries:cheese_cocoa_toast'
    ).id("createdelight:cutting/cheese_cocoa_toast")
    create.cutting(
        '6x bakeries:country_bread_slice',
        'bakeries:country_bread'
    ).id("createdelight:cutting/country_bread")
}

function registerBakeriesBreadFillings(e) {
    const { create, kubejs } = e.recipes
    create.filling("bakeries:bagel_filled_sauce", [
        Fluid.of("create_bic_bit:mayonnaise", 250),
        "bakeries:bagel"
    ]).id("createdelight:filling/bagel_filled_sauce")
    create.pressing("bakeries:flat_croissant", "bakeries:croissant")
        .id("createdelight:pressing/flat_croissant")
    kubejs.shapeless(
        "bakeries:dirty_choco_croissant",
        [
            "bakeries:croissant",
            "#forge:cream",
            "ratatouille:cocoa_powder"
        ]
    ).id("createdelight:shapeless/dirty_choco_croissant_manual_only")
    create.sequenced_assembly("bakeries:dirty_choco_croissant", "bakeries:croissant", [
        create.deploying("bakeries:croissant", ["bakeries:croissant", "#forge:cream"]),
        create.deploying("bakeries:croissant", ["bakeries:croissant", "ratatouille:cocoa_powder"])
    ])
        .loops(1)
        .transitionalItem("bakeries:croissant")
        .id("createdelight:sequence_assembly/dirty_choco_croissant")
    create.sequenced_assembly("bakeries:dirty_choco_croissant", "bakeries:croissant", [
        create.filling("bakeries:croissant", ["bakeries:croissant", Fluid.of("cosmopolitan:cream", 250)]),
        create.deploying("bakeries:croissant", ["bakeries:croissant", "ratatouille:cocoa_powder"])
    ])
        .loops(1)
        .transitionalItem("bakeries:croissant")
        .id("createdelight:sequence_assembly/dirty_choco_croissant_2")
    create.sequenced_assembly("bakeries:pineapple_oil", "bakeries:pineapple_bun", [
        create.cutting("bakeries:pineapple_bun", "bakeries:pineapple_bun"),
        create.deploying("bakeries:pineapple_bun", ["bakeries:pineapple_bun", "createdelight:butter"])
    ])
        .loops(1)
        .transitionalItem("bakeries:pineapple_bun")
        .id("createdelight:sequence_assembly/pineapple_oil")
}
