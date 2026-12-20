function registerBakeriesDough(e) {
    const { create, vintageimprovements, kubejs, minecraft } = e.recipes
    //面粉
    create.milling(
        Item.of("bakeries:flour").withChance(0.85),
        "create:wheat_flour"
    ).id("createdelight:integration/create/milling/whole_wheat_flour")
    //酵母
    fermenting(e,
        Fluid.of("createdelight:yeast", 250),
        [
            '#forge:mushrooms',
            'create:wheat_flour',
            'minecraft:sugar',
            Fluid.water(250)
        ], 300
    )
    fermenting(e,
        Fluid.of("createdelight:yeast", 500),
        [
            Fluid.of("createdelight:yeast", 250),
            'create:wheat_flour',
        ], 300
    )
    fermenting(e,
        Fluid.of("createdelight:yeast", 500),
        [
            "createdelight:dry_yeast",
            'create:wheat_flour',
            Fluid.water(500)
        ], 300
    )
    vintageimprovements.vacuumizing(
        [
            Fluid.water(200),
            "createdelight:dry_yeast"
        ],
        Fluid.of("createdelight:yeast", 250)
    )
        .secondaryFluidOutput(0)
        .id("createdelight:vacuumizing/dry_yeast")
    create.mixing(
        Fluid.of("createdelight:yeast", 250),
        [
            Fluid.water(200),
            "createdelight:dry_yeast"
        ]
    ).id("createdelight:mixing/yeast_fluid")
    create.filling(
        "bakeries:bottle_yeast",
        [
            "minecraft:glass_bottle",
            Fluid.of("createdelight:yeast", 250)
        ]
    ).id("createdelight:filling/bottle_yeast")
    create.emptying(
        [
            "minecraft:glass_bottle",
            Fluid.of("createdelight:yeast", 250)
        ],
        "bakeries:bottle_yeast"
    ).id("createdelight:emptying/bottle_yeast")


    //面团
    create.mixing("bakeries:whole_wheat_dough",
        [
            Fluid.of("minecraft:water", 50),
            "create:wheat_flour"
        ]
    ).id("createdelight:mixing/whole_wheat_dough")
    create.splashing("bakeries:whole_wheat_dough", "create:wheat_flour").id("createdelight:splashing/whole_wheat_dough")
    fermenting(e,
        "5x create:dough",
        ["createdelight:dry_yeast"]
            .concat(multi_item("bakeries:flour", 5))
            .concat(Fluid.water(250)),
        400
    )
    fermenting(e,
        "5x farmersdelight:wheat_dough",
        ["createdelight:dry_yeast"]
            .concat(multi_item("bakeries:flour", 5))
            .concat(Fluid.of("createdelight:egg_yolk", 250)),
        400
    )
    fermenting(e,
        "5x farmersdelight:wheat_dough",
        ["createdelight:dry_yeast"]
            .concat(multi_item("bakeries:flour", 5))
            .concat(Fluid.of("createdelight:artificial_egg_yolk", 250)),
        400
    )
    fermenting(e,
        "5x bakeries:sweet_dough",
        [
            "createdelight:dry_yeast",
            "minecraft:sugar"
        ]
            .concat(multi_item("bakeries:flour", 5))
            .concat(Fluid.of("createdelight:egg_yolk", 250)),
        400
    )
    fermenting(e,
        "5x bakeries:sweet_dough",
        [
            "createdelight:dry_yeast",
            "minecraft:sugar"
        ]
            .concat(multi_item("bakeries:flour", 5))
            .concat(Fluid.of("createdelight:artificial_egg_yolk", 250)),
        400
    )
    create.mixing(
        "bakeries:sweet_dough",
        [
            "farmersdelight:wheat_dough",
            "minecraft:sugar"
        ]
    ).id("createdelight:mixing/sweet_dough")
    create.mixing(
        "4x bakeries:meat_floss",
        [
            "minecraft:cooked_porkchop",
            "minecraft:sugar"
        ]
    )
        .processingTime(200)
        .id("createdelight:mixing/meat_floss")
    minecraft.smoking("minecraft:bread", "bakeries:whole_wheat_dough", 0.7, 100)
        .id("createdelight:bread_from_whole_wheat_dough")

    kubejs.shaped(
        'minecraft:bread',
        [
            "AAA"
        ], {
        A: "minecraft:wheat"
    }
    ).id("minecraft:shapeless/bread")
    //酥皮
    kubejs.shapeless(
        "createdelight:puff_pastry",
        [
            "#forge:animal_oil",
            "createdelight:oil_dough"
        ]
    ).id("createdelight:puff_pastry")
}

function registerBakeriesDoughTable(e) {
    const { bakeries } = e.recipes
    // 面团台配方（原为 kubejs/data/bakeries/recipes/dough_crafting_table/ 下的数据包配方）
    bakeries.dough_crafting_table("bakeries:bagel_dough", "bakeries:sweet_dough", 2).id("bakeries:dough_crafting_table/bagel_dough")
    bakeries.dough_crafting_table("bakeries:baguette_dough", "ratatouille:salty_dough", 1).id("bakeries:dough_crafting_table/baguette_dough")
    bakeries.dough_crafting_table("bakeries:ciabatta_dough", "ratatouille:salty_dough", 2).id("bakeries:dough_crafting_table/ciabatta_dough")
    bakeries.dough_crafting_table("bakeries:country_bread_dough", "ratatouille:salty_dough", 1).id("bakeries:dough_crafting_table/country_bread_dough")
    bakeries.dough_crafting_table("bakeries:croissant_dough", "createdelight:puff_pastry", 1).id("bakeries:dough_crafting_table/croissant_dough")
    bakeries.dough_crafting_table("bakeries:round_bread_dough", "bakeries:sweet_dough", 4).id("bakeries:dough_crafting_table/round_bread_dough")
    bakeries.dough_crafting_table("bakeries:whole_wheat_bagel_dough", "bakeries:whole_wheat_dough", 2).id("bakeries:dough_crafting_table/whole_wheat_bagel_dough")
}
