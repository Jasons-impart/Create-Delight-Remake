ServerEvents.recipes(e => {
    const { create, createaddition, createmetallurgy } = e.recipes
    // 采血器
    createmetallurgy.grinding("createdelight:needle", "#forge:rods/iron").id("createdelight:polishing/needle")

    const plate = "alexscaves:polymer_plate"
    create
        .sequenced_assembly("createdelight:blood_collection_device", plate, [
            createaddition.rolling(plate, plate),
            create.deploying(plate, [plate, "createdelight:needle"])
        ])
        .loops(1)
        .transitionalItem(plate)
        .id("createdelight:sequenced_assembly/blood_collection_device")

    // 火龙
    create
        .mixing(Fluid.of("createdelight:fire_dragon_blood", 30), "iceandfire:fire_dragon_flesh")
        .id("createdelight:mixing/fire_dragon_blood_1")
    create
        .mixing(Fluid.of("createdelight:fire_dragon_blood", 90), "iceandfire:fire_dragon_heart")
        .id("createdelight:mixing/fire_dragon_blood_2")
    create
        .filling("iceandfire:dragonbone_sword_fire", [
            "iceandfire:dragonbone_sword",
            Fluid.of("createdelight:fire_dragon_blood", 250)
        ])
        .id("createdelight:dragonbone_sword_fire")
    create
        .filling("iceandfire:fire_dragon_blood", [
            "minecraft:glass_bottle",
            Fluid.of("createdelight:fire_dragon_blood", 250)
        ])
        .id("createdelight:fire_dragon_blood")
    // 冰龙
    create
        .emptying(
            [Fluid.of("createdelight:fire_dragon_blood", 250), "minecraft:glass_bottle"],
            "iceandfire:fire_dragon_blood"
        )
        .id("createdelight:empting/fire_dragon_blood")
    create
        .mixing(Fluid.of("createdelight:ice_dragon_blood", 30), "iceandfire:ice_dragon_flesh")
        .id("createdelight:mixing/ice_dragon_blood_1")
    create
        .mixing(Fluid.of("createdelight:ice_dragon_blood", 90), "iceandfire:ice_dragon_heart")
        .id("createdelight:mixing/ice_dragon_blood_2")
    create
        .filling("iceandfire:dragonbone_sword_ice", [
            "iceandfire:dragonbone_sword",
            Fluid.of("createdelight:ice_dragon_blood", 250)
        ])
        .id("createdelight:dragonbone_sword_ice")
    create
        .filling("iceandfire:ice_dragon_blood", [
            "minecraft:glass_bottle",
            Fluid.of("createdelight:ice_dragon_blood", 250)
        ])
        .id("createdelight:ice_dragon_blood")
    // 电龙
    create
        .emptying(
            [Fluid.of("createdelight:ice_dragon_blood", 250), "minecraft:glass_bottle"],
            "iceandfire:ice_dragon_blood"
        )
        .id("createdelight:empting/ice_dragon_blood")
    create
        .mixing(Fluid.of("createdelight:lightning_dragon_blood", 30), "iceandfire:lightning_dragon_flesh")
        .id("createdelight:mixing/lightning_dragon_blood_1")
    create
        .mixing(Fluid.of("createdelight:lightning_dragon_blood", 90), "iceandfire:lightning_dragon_heart")
        .id("createdelight:mixing/lightning_dragon_blood_2")
    create
        .emptying(
            [Fluid.of("createdelight:lightning_dragon_blood", 250), "minecraft:glass_bottle"],
            "iceandfire:lightning_dragon_blood"
        )
        .id("createdelight:empting/lightning_dragon_blood")
    create
        .filling("iceandfire:dragonbone_sword_lightning", [
            "iceandfire:dragonbone_sword",
            Fluid.of("createdelight:lightning_dragon_blood", 250)
        ])
        .id("createdelight:dragonbone_sword_lightning")
    create
        .filling("iceandfire:lightning_dragon_blood", [
            "minecraft:glass_bottle",
            Fluid.of("createdelight:lightning_dragon_blood", 250)
        ])
        .id("createdelight:lightning_dragon_blood")
    create
        .mixing(Fluid.of("createdelight:fire_dragon_blood", 500), [
            "iceandfire:fire_lily",
            Fluid.of("createdelightcore:nuclear_waste", 100),
            Fluid.of("createdelight:fire_dragon_blood", 250)
        ])
        .heatRequirement("superheated")
        .id("createdelight:mixing/fire_dragon_blood_from_nuclear_waste")
    create
        .mixing(Fluid.of("createdelight:lightning_dragon_blood", 500), [
            "iceandfire:lightning_lily",
            Fluid.of("createdelightcore:nuclear_waste", 100),
            Fluid.of("createdelight:lightning_dragon_blood", 250)
        ])
        .id("createdelight:mixing/lightning_dragon_blood_from_nuclear_waste")

    create
        .mixing(Fluid.of("createdelight:ice_lubricating_oil", 500), [
            Fluid.of("createdelight:lubricating_oil", 250),
            Fluid.of("createdelight:ice_dragon_blood", 25)
        ])
        .id("createdelight:mixing/ice_lubricating_oil_from_ice_dragon_blood")
})

ItemEvents.entityInteracted("createdelight:blood_collection_device", e => {
    if (e.player.cooldowns.isOnCooldown("createdelight:blood_collection_device")) return
    let entity = e.target
    if (!entity || !entity.living) return
    //限制主手使用
    if (!(
        e.player.mainHandItem == "createdelight:blood_collection_device" &&
        e.player.offHandItem == "minecraft:glass_bottle"
    ))
        return

    if (entity instanceof global.CDServerJavaClasses.$EntityDragonBase) {
        /**
         * @type {Internal.EntityDragonBase}
         */
        let dragon = entity
        if (dragon.isTame() && dragon.isAlive() && !dragon.isDeadOrDying()) {
            let maxhp = dragon.maxHealth
            let damage = Math.max(50, maxhp * 0.1)
            dragon.attack(e.player.damageSources().genericKill(), damage)
            if (dragon.type == "iceandfire:fire_dragon") {
                e.player.give("iceandfire:fire_dragon_blood")
            } else if (dragon.type == "iceandfire:ice_dragon") {
                e.player.give("iceandfire:ice_dragon_blood")
            } else if (dragon.type == "iceandfire:lightning_dragon") {
                e.player.give("iceandfire:lightning_dragon_blood")
            }
            e.player.cooldowns.addCooldown(e.player.mainHandItem.item, 60)
            e.player.mainHandItem.shrink(1)
            e.player.offHandItem.shrink(1)
            e.player.swing()
        }
    }
})
