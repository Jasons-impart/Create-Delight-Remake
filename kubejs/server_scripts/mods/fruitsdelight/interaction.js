;(() => {
    const bubbles = "block.bubble_column.upwards_ambient"
    const honey = "minecraft:block.honey_block.place"
    const slime = "minecraft:block.slime_block.place"

    function swingAndPlay(player, soundEvent) {
        player.swing()
        player.sendData("kubejs_player_playsound", { soundEvent: soundEvent })
    }

    function isHeated(block) {
        return block.getDown().hasTag("farmersdelight:heat_sources")
    }

    BlockEvents.rightClicked("minecraft:water_cauldron", e => {
        const { player } = e
        if (player.getMainHandItem().is("fruitsdelight:lemon_slice")) {
            swingAndPlay(player, bubbles)
        }
    })

    function registerFruit(fruit, name) {
        const base = `fruitsdelight:${name || fruit.split(":")[1]}`
        const jelly = `${base}_jelly`

        BlockEvents.rightClicked("minecraft:water_cauldron", e => {
            const { player } = e
            if (player.getMainHandItem().is(jelly)) {
                swingAndPlay(player, honey)
            }
        })

        BlockEvents.rightClicked("fruitsdelight:lemonade_cauldron", e => {
            const { player, block } = e
            const heated = isHeated(block)
            if (player.getMainHandItem().is(fruit) && heated) {
                swingAndPlay(player, bubbles)
            }
        })

        BlockEvents.rightClicked(`${base}_cauldron`, e => {
            const { player, block } = e
            const heated = isHeated(block)
            const heldItem = player.getMainHandItem()
            const level = block.properties.get("level")
            if (heated && heldItem.is(fruit) && level < 12) {
                swingAndPlay(player, bubbles)
            }
            if (heated && heldItem.is("minecraft:sugar") && level == 12) {
                swingAndPlay(player, honey)
            }
            if (heldItem.is(jelly) && level < 12) {
                swingAndPlay(player, honey)
            }
        })

        BlockEvents.rightClicked(`${base}_jelly_cauldron`, e => {
            const { player, block } = e
            const heated = isHeated(block)
            const heldItem = player.getMainHandItem()
            if (heated && heldItem.is("minecraft:slime_ball")) {
                swingAndPlay(player, slime)
            }
            if (heldItem.is("minecraft:glass_bottle")) {
                swingAndPlay(player, honey)
            }
        })

        BlockEvents.rightClicked(`${base}_jello_cauldron`, e => {
            const { player } = e
            if (player.getMainHandItem().is("minecraft:bowl")) {
                swingAndPlay(player, slime)
            }
        })
    }

    registerFruit("minecraft:chorus_fruit", "chorus")
    registerFruit("minecraft:melon_slice", "melon")
    registerFruit("fruitsdelight:durian_flesh", "durian")
    registerFruit("fruitsdelight:pineapple_slice", "pineapple")
    registerFruit("fruitsdelight:hamimelon_slice", "hamimelon")
    registerFruit("minecraft:apple")
    registerFruit("fruitsdelight:lemon")
    registerFruit("fruitsdelight:pear")
    registerFruit("fruitsdelight:hawberry")
    registerFruit("fruitsdelight:lychee")
    registerFruit("fruitsdelight:mango")
    registerFruit("fruitsdelight:persimmon")
    registerFruit("fruitsdelight:peach")
    registerFruit("fruitsdelight:orange")
    registerFruit("fruitsdelight:mangosteen")
    registerFruit("fruitsdelight:bayberry")
    registerFruit("fruitsdelight:kiwi")
    registerFruit("fruitsdelight:fig")
    registerFruit("fruitsdelight:blueberry")
    registerFruit("fruitsdelight:cranberry")
    registerFruit("minecraft:glow_berries", "glowberry")
    registerFruit("minecraft:sweet_berries", "sweetberry")
})()
