ServerEvents.recipes(e => {
    const { create, iceandfire, minecraft, kubejs, vintageimprovements, createmetallurgy } = e.recipes
    remove_recipes_id(e, [
        "iceandfire:armor_copper_metal_helmet",
        "iceandfire:armor_copper_metal_chestplate",
        "iceandfire:armor_copper_metal_leggings",
        "iceandfire:armor_copper_metal_boots",
        "iceandfire:copper_sword",
        "iceandfire:copper_shovel",
        "iceandfire:copper_pickaxe",
        "iceandfire:copper_axe",
        "iceandfire:copper_hoe",
        "iceandfire:copper_nuggets_to_ingot",
        "iceandfire:copper_ingot_to_nuggets"
    ])
    remove_recipes_output(e, [
        "iceandfire:dragonsteel_fire_sword",
        "iceandfire:dragonsteel_fire_pickaxe",
        "iceandfire:dragonsteel_fire_axe",
        "iceandfire:dragonsteel_fire_shovel",
        "iceandfire:dragonsteel_fire_hoe",
        "iceandfire:dragonsteel_ice_pickaxe",
        "iceandfire:dragonsteel_ice_sword",
        "iceandfire:dragonsteel_ice_axe",
        "iceandfire:dragonsteel_ice_shovel",
        "iceandfire:dragonsteel_ice_hoe",
        "iceandfire:dragonsteel_lightning_sword",
        "iceandfire:dragonsteel_lightning_pickaxe",
        "iceandfire:dragonsteel_lightning_axe",
        "iceandfire:dragonsteel_lightning_shovel",
        "iceandfire:dragonsteel_lightning_hoe",
        "dreadsteel:dreadsteel_ingot",
        "dreadsteel:dreadsteel_helmet",
        "dreadsteel:dreadsteel_chestplate",
        "dreadsteel:dreadsteel_leggings",
        "dreadsteel:dreadsteel_boots",
        "iceandfire:dragonsteel_fire_helmet",
        "iceandfire:dragonsteel_fire_leggings",
        "iceandfire:dragonsteel_fire_chestplate",
        "iceandfire:dragonsteel_fire_boots",
        "iceandfire:dragonsteel_ice_helmet",
        "iceandfire:dragonsteel_ice_chestplate",
        "iceandfire:dragonsteel_ice_leggings",
        "iceandfire:dragonsteel_ice_boots",
        "iceandfire:dragonsteel_lightning_helmet",
        "iceandfire:dragonsteel_lightning_chestplate",
        "iceandfire:dragonsteel_lightning_leggings",
        "iceandfire:dragonsteel_lightning_boots",
        "iceandfire:copper_pile"
    ])
    create.filling("ends_delight:raw_dragon_meat", [
        "#createdelight:dragon_flesh",
        Fluid.of("create_dragons_plus:dragon_breath", 250)
    ])
    e.replaceInput({ id: "iceandfire:dragon_meal" }, "#iceandfire:dragon_food_meat", "#forge:meat/raw")
    create
        .haunting(Item.of("iceandfire:rotten_egg").withChance(0.25), "minecraft:egg")
        .id("createdelight:haunting/rotten_egg")
    iceandfire
        .dragonforge(
            "minecraft:dragon_breath",
            "ends_delight:dried_chorus_flower",
            "minecraft:glass_bottle",
            "fire",
            400
        )
        .id("createdelight:dragonforge/dragon_breath_fire")
    iceandfire
        .dragonforge(
            "minecraft:dragon_breath",
            "ends_delight:dried_chorus_flower",
            "minecraft:glass_bottle",
            "ice",
            400
        )
        .id("createdelight:dragonforge/dragon_breath_ice")
    iceandfire
        .dragonforge(
            "minecraft:dragon_breath",
            "ends_delight:dried_chorus_flower",
            "minecraft:glass_bottle",
            "lightning",
            400
        )
        .id("createdelight:dragonforge/dragon_breath_lightning")
    let armor = [
        "iceandfire:dragonsteel_fire_helmet",
        "iceandfire:dragonsteel_fire_leggings",
        "iceandfire:dragonsteel_fire_chestplate",
        "iceandfire:dragonsteel_fire_boots",
        "iceandfire:dragonsteel_ice_helmet",
        "iceandfire:dragonsteel_ice_chestplate",
        "iceandfire:dragonsteel_ice_leggings",
        "iceandfire:dragonsteel_ice_boots",
        "iceandfire:dragonsteel_lightning_helmet",
        "iceandfire:dragonsteel_lightning_chestplate",
        "iceandfire:dragonsteel_lightning_leggings",
        "iceandfire:dragonsteel_lightning_boots"
    ]
    let ifl = ["ice", "fire", "lightning"]
    armor.forEach(item => {
        let res
        if (item.endsWith("helmet")) res = "dreadsteel:dreadsteel_helmet"
        else if (item.endsWith("chestplate")) res = "dreadsteel:dreadsteel_chestplate"
        else if (item.endsWith("leggings")) res = "dreadsteel:dreadsteel_leggings"
        else res = "dreadsteel:dreadsteel_boots"
        minecraft
            .smithing_transform(
                res,
                "createdelight:dread_upgrade_smithing_template",
                item,
                "dreadsteel:dreadsteel_ingot"
            )
            .id(`createdelight:smithing_transform/${res.split(":")[1]}_from_${item.split(":")[1]}`)
    })
    ifl.forEach(text => {
        let ingot = `iceandfire:dragonsteel_${text}_ingot`
        kubejs
            .shaped(`iceandfire:dragonsteel_${text}_helmet`, ["AAA", "B B"], {
                A: ingot,
                B: `#iceandfire:scales/dragon/${text}`
            })
            .id(`createdelight:dragonsteel_${text}_helmet`)
        kubejs
            .shaped(`iceandfire:dragonsteel_${text}_chestplate`, ["B B", "AAA", "AAA"], {
                A: ingot,
                B: `#iceandfire:scales/dragon/${text}`
            })
            .id(`createdelight:dragonsteel_${text}_chestplate`)
        kubejs
            .shaped(`iceandfire:dragonsteel_${text}_leggings`, ["AAA", "A A", "B B"], {
                A: ingot,
                B: `#iceandfire:scales/dragon/${text}`
            })
            .id(`createdelight:dragonsteel_${text}_leggings`)
        kubejs
            .shaped(`iceandfire:dragonsteel_${text}_boots`, ["   ", "A A", "BAB"], {
                A: ingot,
                B: `#iceandfire:scales/dragon/${text}`
            })
            .id(`createdelight:dragonsteel_${text}_boots`)
    })
    kubejs
        .shaped("2x createdelight:dread_upgrade_smithing_template", ["ABA", "ACA", "AAA"], {
            A: [
                "iceandfire:dragonsteel_fire_ingot",
                "iceandfire:dragonsteel_ice_ingot",
                "iceandfire:dragonsteel_lightning_ingot"
            ],
            B: "createdelight:dread_heart",
            C: "createdelight:dread_upgrade_smithing_template"
        })
        .id("createdelight:dread_upgrade_smithing_template")
    {
        let iner = "createdelight:forged_steel_ingot"
        create
            .sequenced_assembly("dreadsteel:dreadsteel_ingot", "createdelight:forged_steel_ingot", [
                create.deploying(iner, [iner, "iceandfire:dread_shard"]),
                create.deploying(iner, [iner, "createdelight:dread_heart"]),
                create.filling(iner, [iner, Fluid.of("createdelightcore:molten_fire_steel", 90)]),
                create.filling(iner, [iner, Fluid.of("createdelightcore:molten_ice_steel", 90)]),
                create.filling(iner, [iner, Fluid.of("createdelightcore:molten_lightning_steel", 90)])
            ])
            .loops(1)
            .transitionalItem(iner)
            .id("dreadsteel:sequenced_assembly/dreadsteel_ingot")
    }
    vintageimprovements.vacuumizing(
        ["butchercraft:chicken_skull_head_item", "iceandfire:cockatrice_eye"],
        ["iceandfire:cockatrice_skull", "butchercraft:eyeball"]
    )
    {
        let iner = "supplementaries:key"
        create
            .sequenced_assembly("iceandfire:dread_key", iner, [
                create.filling(iner, [iner, Fluid.of("createdelightcore:molten_ice_steel", 90)]),
                create.deploying(iner, [iner, "iceandfire:dread_shard"]),
                vintageimprovements.hammering(iner, iner)
            ])
            .loops(1)
            .transitionalItem(iner)
            .id("createdelight:sequenced_assembly/dread_key")
    }
    kubejs
        .shapeless("iceandfire:copper_pile", ["2x create:copper_nugget"])
        .id("createdelight:shapeless/copper_pile_manual_only")
})
