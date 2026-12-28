// priority: 100

function add_tavern_barrel_batch(event, item, container, brew) {
    event.recipes.kaleidoscope_tavern
        .barrel(
            Item.of(item, brew.servings),
            container,
            brew.ingredients.map(input => Ingredient.of(input)),
            brew.base,
            brew.unitTime
        )
        .id(brew.id)
}

/**
 * @param { Internal.RecipesEventJS } event
 * @param { InputItem_ } input
 * @param { OutputItem_|OutputItem_[] } outputs 单个输出或输出数组，支持字符串、Item.of(...)、withChance(...)
 */
function cutting(event, input, outputs) {
    const { farmersdelight } = event.recipes
    event.remove({ type: "farmersdelight:cutting", input: input })
    if (!(outputs instanceof Array)) {
        outputs = [outputs]
    }

    let recipe = {
        type: "farmersdelight:cutting",
        ingredients: [{ item: input }],
        result: [],
        tool: { type: "farmersdelight:tool_action", action: "blade_cut" }
    }
    let result = []
    outputs.forEach(output => {
        let stack = null
        let chance = 1

        if (typeof output.getStack == "function") {
            stack = output.getStack()
        } else if (output.stack) {
            stack = output.stack
        } else if (typeof output.getItem == "function") {
            stack = output
        } else {
            stack = Item.of(output)
        }

        if (typeof output.getChance == "function") {
            chance = output.getChance()
        } else if (typeof output.chance == "number") {
            chance = output.chance
        }

        let id = String(stack.getItem().getId())
        let count = stack.getCount()
        recipe.result.push({
            item: id,
            count: count,
            chance: chance
        })
        result.push(output)
    })
    let inputId = String(input)
    let inputNamespace = inputId.split(":")[0]
    let inputPath = inputId.split(":")[1]
    farmersdelight
        .cutting(input, "#forge:tools/knives", result)
        .id(`createdelight:knives_cutting/${inputNamespace}/${inputPath}`)
    event.custom(recipe).id(`createdelight:knives_cutting/${inputNamespace}/${inputPath}_2`)
}

/**
 *
 * @param { Internal.RecipesEventJS } e
 * @param { InputItem_ } input
 * @param { OutputItem_ } output
 */
function make_cake(e, input, output) {
    const { create } = e.recipes
    create.deploying(output, ["minecraft:cake", input]).id(`neapolitan:deploying/${output.split(":")[1]}`)
}

/**
 * 附魔金食物每轮灌注一次经验、放置两份金料，再充能。共循环四轮。
 * @param {Internal.RecipesEventJS} e
 * @param {Internal.ItemStack_} output
 * @param {Internal.ItemStack_} input
 * @param {{gold: string, experience: number, energy: number}} cost 每轮的金料种类、经验量（mB）和能量
 * @param {Internal.ItemStack_} [transitionalItem] 默认使用原食材
 * @returns {Internal.RecipeJS}
 */
function enchanted_golden_food(e, output, input, cost, transitionalItem) {
    const { create, create_new_age } = e.recipes
    const item = transitionalItem || input
    return create
        .sequenced_assembly(output, input, [
            create.filling(item, [item, Fluid.of("create_enchantment_industry:experience", cost.experience)]),
            create.deploying(item, [item, cost.gold]),
            create.deploying(item, [item, cost.gold]),
            create_new_age.energising(item, item, cost.energy)
        ])
        .loops(4)
        .transitionalItem(item)
}
