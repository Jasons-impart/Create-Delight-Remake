// priority: -900
ServerEvents.recipes(event => {
    global.CDKaleidoscopeFruitBrewDrinks.forEach(drink => {
        const path = drink.item.split(":")[1]
        event.recipes.kaleidoscope_tavern.barrel(drink.item, drink.container,
            ["createdelight:dry_yeast"], drink.juice, 2400
        ).id("kaleidoscope_tavern:barrel/" + path)
    })
})
