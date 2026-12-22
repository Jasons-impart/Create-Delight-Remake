ServerEvents.tags("fluid", event => {
    global.CDAlcoholWorts.forEach(wort => {
        add_quality_fluid_family(event, wort.fluid)
    })
})

ServerEvents.tags("item", event => {
    event.add("createdelight:tavern_fermented_drinks", global.CDTavernFermentedDrinks)
    event.add("createdelight:vinegar_grains", [
        "#forge:crops/rice",
        "#forge:seeds/corn",
        "#forge:crops/buckwheat",
        "ratatouille:wheat_kernels"
    ])
})
