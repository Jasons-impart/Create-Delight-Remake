// priority: -900
ServerEvents.recipes(event => {
    if (!Platform.isLoaded("kaleidoscope_tavern")) return

    const pressingTub = event.recipes.kaleidoscope_tavern.pressing_tub
    const cgtLoaded = Platform.isLoaded("creategearsandtavern")
    const fruitBrewCompacting = cgtLoaded && Platform.isLoaded("fruitsdelight") && Platform.isLoaded("farmersdelight")

    // 按果汁名称、原料、每桶用量和可选的 CGT 原料后缀排列。
    function registerJuices(namespace, juices, registerCompacting) {
        juices.forEach(juice => {
            const [name, ingredient, count, compactingSource] = juice
            const fluid = `${namespace}:${name}_juice`

            pressingTub(fluid, ingredient, 1000 / count).id(`kaleidoscope_tavern:pressing_tub/${name}_bucket`)

            if (!registerCompacting) return

            const ingredients = []
            for (let i = 0; i < count; i++) {
                ingredients.push(ingredient)
            }
            event.recipes.create
                .compacting(Fluid.of(fluid, 1000), ingredients)
                .id(`creategearsandtavern:compacting/${name}_juice_from_${compactingSource || name}`)
        })
    }

    registerJuices(
        "kaleidoscope_tavern",
        [
            ["glow_berries", "minecraft:glow_berries", 20],
            ["gold_grape", "kaleidoscope_tavern:gold_grape", 10],
            ["grape", "#forge:fruits/grapes", 10, "grapes"],
            ["green_grape", "kaleidoscope_tavern:green_grape", 5],
            ["ice_grape", "kaleidoscope_tavern:ice_grape", 10],
            ["sweet_berries", "minecraft:sweet_berries", 25]
        ],
        cgtLoaded
    )

    if (Platform.isLoaded("kaleidoscope_fruit_brew")) {
        registerJuices(
            "kaleidoscope_fruit_brew",
            [
                ["apple", "minecraft:apple", 4],
                ["bayberry", "#forge:fruits/bayberry", 10],
                ["blueberry", "#forge:fruits/blueberry", 20],
                ["cactus", "minecraft:cactus", 5],
                ["cranberry", "#forge:fruits/cranberry", 20],
                ["hamimelon", "#forge:fruits/cantaloupe", 5, "cantaloupe"],
                ["hawberry", "#forge:fruits/hawberry", 20],
                ["lychee", "#forge:fruits/lychee", 10],
                ["mango", "#forge:fruits/mango", 4],
                ["mangosteen", "#forge:fruits/mangosteen", 10],
                ["orange", "#forge:fruits/orange", 5],
                ["peach", "#forge:fruits/peach", 5],
                ["pear", "#forge:fruits/pear", 5],
                ["persimmon", "#forge:fruits/persimmon", 5]
            ],
            fruitBrewCompacting
        )
    }
})
