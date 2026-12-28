ServerEvents.recipes(e => {
    let createdelight = e.recipes.createdelight
    let BUTCHERY_STRESS = 1024

    function registerButcheryRecipe(entry) {
        let recipe = createdelight.butchery()
            .inputItems(entry.input)
            .perTick(builder => builder
                .inputStress(entry.stress != null ? entry.stress : BUTCHERY_STRESS)
            )
            .duration(entry.duration)
        entry.outputs.forEach(item => recipe.outputItems(item))
        if (entry.fluid != null) {
            recipe.outputFluids(entry.fluid)
        }
        recipe.id(entry.id)
    }

    let rabbitCarcassCommonOutputs = [
        "minecraft:rabbit",
        "butchercraft:heart",
        "2x butchercraft:lung",
        "2x butchercraft:kidney",
        "butchercraft:liver",
        "butchercraft:stomach",
        "butchercraft:tripe",
        "6x butchercraft:sinew",
        "5x butchercraft:fat",
        "minecraft:rabbit_foot"
    ]
    let rabbitCarcassColors = ["black", "brown", "splotched", "gold", "salt", "white"]

    let rabbitHeadCommonOutputs = [
        "butchercraft:rabbit_skull_head_item",
        "2x butchercraft:eyeball",
        "butchercraft:brain",
        "3x butchercraft:rabbit_scraps",
        "2x butchercraft:leather_scrap"
    ]
    let rabbitHeadColors = ["brown", "gold", "salt", "splotched", "white", "black"]

    let carcassRecipes = [
        // 屠宰山羊
        {
            input: "butchercraft:goat_carcass",
            duration: 160,
            outputs: [
                "10x butchercraft:goat_chop",
                "butchercraft:heart",
                "2x butchercraft:lung",
                "2x butchercraft:kidney",
                "butchercraft:liver",
                "butchercraft:stomach",
                "8x butchercraft:tripe",
                "7x butchercraft:goat_roast",
                "2x butchercraft:goat_ribs",
                "3x butchercraft:cubed_goat",
                "10x butchercraft:goat_scraps",
                "6x butchercraft:goat_stewmeat",
                "13x minecraft:bone",
                "6x butchercraft:leather_scrap",
                "20x butchercraft:sinew",
                "8x butchercraft:fat",
                "butchercraft:goat_head_item",
                "butchercraft:goat_hide"
            ],
            fluid: "butchercraft:blood_fluid",
            id: "createdelight:butcher/goat"
        },
        // 屠宰羊
        {
            input: "butchercraft:sheep_carcass",
            duration: 160,
            outputs: [
                "10x minecraft:mutton",
                "butchercraft:heart",
                "2x butchercraft:lung",
                "2x butchercraft:kidney",
                "butchercraft:liver",
                "butchercraft:stomach",
                "4x butchercraft:tripe",
                "8x butchercraft:lamb_roast",
                "3x butchercraft:lamb_ribs",
                "3x butchercraft:cubed_lamb",
                "10x butchercraft:lamb_scraps",
                "6x butchercraft:lamb_stewmeat",
                "14x minecraft:bone",
                "10x butchercraft:leather_scrap",
                "18x butchercraft:sinew",
                "8x butchercraft:fat",
                "butchercraft:sheep_head_item",
                "butchercraft:sheep_hide"
            ],
            fluid: "butchercraft:blood_fluid",
            id: "createdelight:butcher/sheep"
        },
        // 屠宰牛
        {
            input: "butchercraft:cow_carcass",
            duration: 240,
            outputs: [
                "64x minecraft:beef",
                "butchercraft:heart",
                "2x butchercraft:lung",
                "2x butchercraft:kidney",
                "butchercraft:liver",
                "4x butchercraft:stomach",
                "8x butchercraft:tripe",
                "21x butchercraft:beef_roast",
                "6x butchercraft:beef_ribs",
                "9x butchercraft:cubed_beef",
                "3x butchercraft:oxtail",
                "30x butchercraft:beef_scraps",
                "24x butchercraft:beef_stewmeat",
                "14x minecraft:bone",
                "18x butchercraft:leather_scrap",
                "8x butchercraft:sinew",
                "8x butchercraft:fat",
                "butchercraft:cow_head_item",
                "butchercraft:cow_hide"
            ],
            fluid: Fluid.of("butchercraft:blood_fluid", 3000),
            id: "createdelight:butcher/cow"
        },
        // 屠宰猪
        {
            input: "butchercraft:pig_carcass",
            duration: 200,
            outputs: [
                "12x minecraft:porkchop",
                "butchercraft:heart",
                "2x butchercraft:lung",
                "2x butchercraft:kidney",
                "northeast_china_delight:pig_liver",
                "butchercraft:stomach",
                "8x northeast_china_delight:pork_intestine",
                "10x butchercraft:pork_roast",
                "3x northeast_china_delight:pork_ribs",
                "3x butchercraft:pork_ribs",
                "4x northeast_china_delight:pork_hock",
                "6x northeast_china_delight:oil_edge",
                "4x butchercraft:cubed_pork",
                "14x butchercraft:pork_scraps",
                "10x butchercraft:pork_stewmeat",
                "16x minecraft:bone",
                "6x butchercraft:leather_scrap",
                "20x butchercraft:sinew",
                "10x northeast_china_delight:pork_fat",
                "butchercraft:pig_head_item",
                "butchercraft:pig_hide",
                "2x farmersdelight:ham"
            ],
            fluid: Fluid.of("butchercraft:blood_fluid", 2000),
            id: "createdelight:butcher/pig"
        },
        // 屠宰鸡
        {
            input: "butchercraft:chicken_carcass",
            duration: 80,
            outputs: [
                "minecraft:chicken",
                "butchercraft:heart",
                "2x butchercraft:lung",
                "2x butchercraft:kidney",
                "butchercraft:liver",
                "butchercraft:stomach",
                "butchercraft:tripe",
                "6x butchercraft:sinew",
                "5x butchercraft:fat",
                "6x minecraft:feather",
                "butchercraft:chicken_head_item"
            ],
            fluid: Fluid.of("butchercraft:blood_fluid", 500),
            id: "createdelight:butcher/chicken"
        }
    ]

    let headRecipes = [
        // 屠宰牛头
        {
            input: "butchercraft:cow_head_item",
            duration: 40,
            outputs: [
                "butchercraft:cow_skull_head_item",
                "2x butchercraft:eyeball",
                "butchercraft:brain",
                "butchercraft:tongue",
                "8x butchercraft:beef_scraps",
                "5x butchercraft:leather_scrap",
                "2x butchercraft:horn"
            ],
            id: "createdelight:butcher/cow_head"
        },
        // 屠宰羊头
        {
            input: "butchercraft:sheep_head_item",
            duration: 40,
            outputs: [
                "butchercraft:sheep_skull_head_item",
                "2x butchercraft:eyeball",
                "butchercraft:brain",
                "butchercraft:tongue",
                "8x butchercraft:lamb_scraps",
                "5x butchercraft:leather_scrap",
                "3x minecraft:string"
            ],
            id: "createdelight:butcher/sheep_head"
        },
        // 屠宰猪头
        {
            input: "butchercraft:pig_head_item",
            duration: 40,
            outputs: [
                "butchercraft:pig_skull_head_item",
                "2x butchercraft:eyeball",
                "butchercraft:brain",
                "butchercraft:tongue",
                "8x butchercraft:pork_scraps",
                "3x butchercraft:leather_scrap"
            ],
            id: "createdelight:butcher/pig_head"
        },
        // 屠宰山羊头
        {
            input: "butchercraft:goat_head_item",
            duration: 40,
            outputs: [
                "butchercraft:goat_skull_head_item",
                "2x butchercraft:eyeball",
                "butchercraft:brain",
                "butchercraft:tongue",
                "8x butchercraft:goat_scraps",
                "4x butchercraft:leather_scrap"
            ],
            id: "createdelight:butcher/goat_head"
        },
        // 屠宰鸡头
        {
            input: "butchercraft:chicken_head_item",
            duration: 40,
            outputs: [
                "butchercraft:chicken_skull_head_item",
                "2x butchercraft:eyeball",
                "butchercraft:brain",
                "butchercraft:wattle",
                "butchercraft:beak",
                "2x butchercraft:leather_scrap",
                "minecraft:feather"
            ],
            id: "createdelight:butcher/chicken_head"
        }
    ]

    carcassRecipes.forEach(registerButcheryRecipe)

    rabbitCarcassColors.forEach(color => {
        registerButcheryRecipe({
            input: "butchercraft:" + color + "_rabbit_carcass",
            duration: 120,
            outputs: rabbitCarcassCommonOutputs.concat([
                "butchercraft:rabbit_" + color + "_head_item",
                "minecraft:rabbit_hide"
            ]),
            fluid: Fluid.of("butchercraft:blood_fluid", 500),
            id: "createdelight:butcher/" + color + "_rabbit"
        })
    })

    headRecipes.forEach(registerButcheryRecipe)

    rabbitHeadColors.forEach(color => {
        registerButcheryRecipe({
            input: "butchercraft:rabbit_" + color + "_head_item",
            duration: 40,
            outputs: rabbitHeadCommonOutputs.concat([
                Item.of("butchercraft:" + color + "_bunny_ears", "{Damage:0}"),
                Item.of("butchercraft:" + color + "_bunny_tail", "{Damage:0}")
            ]),
            id: "createdelight:butcher/rabbit_" + color + "_head"
        })
    })
})
