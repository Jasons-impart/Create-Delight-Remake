// priority: -900
// 酒桶和雪克杯均按原生配方 ID 覆写。
ServerEvents.recipes(event => {
    global.CDTavernBarrelBatches.tavern.forEach(drink => {
        add_tavern_barrel_batch(event, drink.item, drink.container, drink.barrel)
    })

    if (global.CDStartupJavaClasses.$TavernBarrelRecipes) {
        global.CDVinegar.barrels.forEach(brew => {
            add_tavern_barrel_batch(event, global.CDVinegar.item, global.CDVinegar.container, brew)
        })
    }

    const tavern = "kaleidoscope_tavern:"
    const shaker = event.recipes.kaleidoscope_tavern.shaker
    const color = name => "#" + tavern + "cocktail_ingredient_" + name
    const mint = "neapolitan:mint_leaves"
    const lime = "collectorsreap:lime_slice"
    const sugar = "minecraft:sugar"

    const cocktails = {
        allium_garden: [color("light_purple"), "minecraft:allium", sugar],
        bloody_mary: [color("red"), "farmersdelight:tomato", "vintagedelight:salt_dust"],
        brass_heart: [color("gold"), "minecraft:honeycomb", "minecraft:glow_berries"],
        depth_charge: [color("blue"), color("light_purple"), "youkaishomecoming:ice_cube"],
        emerald: [color("green"), lime, "minecraft:apple"],
        godfather: [color("red"), color("gold"), "neapolitan:vanilla_pods"],
        grasshopper: [color("green"), mint, "farmersdelight:milk_bottle"],
        mojito: [color("white"), lime, mint],
        nether_special: [color("red"), "mynethersdelight:bullet_pepper", "minecraft:nether_wart"],
        screwdriver: [color("yellow"), "fruitsdelight:orange", sugar],
        sculk_special: [color("blue"), "minecraft:echo_shard", "minecraft:sculk_vein"],
        white_lady: [color("white"), "fruitsdelight:lemon_slice", sugar]
    }
    Object.keys(cocktails).forEach(path => {
        shaker(tavern + path, cocktails[path]).id(tavern + "shaker/" + path)
    })
})
