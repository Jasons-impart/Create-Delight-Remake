/**
 *
 * @param { Internal.RecipesEventJS } event
 * @param { InputItem_[] } inputs
 * @param { OutputItem_ } output
 * @param { number } count
 */
function combination(event, inputs, output, count) {
    const { create } = event.recipes
    let recipe = {
        type: "refurbished_furniture:cutting_board_combining",
        count: count,
        ingredients: [],
        result: output
    }
    inputs.forEach(input => {
        recipe.ingredients.push(Ingredient.of(input))
    })
    event.custom(recipe).id(`refurbished_furniture:combining/${output.split(":")[1]}`)
    //增加机动兼容
    if (inputs.length == 2) create.deploying(output, inputs).id(`createdelight:deploying/${output.split(":")[1]}`)
    else if (inputs.length > 2) {
        let deploy_list = []
        for (let index = 1; index < inputs.length; index++) {
            let ingr = inputs[index]
            deploy_list.push(create.deploying(inputs[0], [inputs[0], ingr]))
        }
        let trans = Item.of(`createdelight:incomplete_${output.split(":")[1]}`)
        if (trans.isEmpty()) trans = inputs[0]
        create
            .sequenced_assembly(output, inputs[0], deploy_list)
            .loops(1)
            .transitionalItem(trans)
            .id(`createdelight:sequenced_assembly/${output.split(":")[1]}`)
    }
}

/**
 * @param { Internal.RecipesEventJS } event
 * @param { InputItem_ } input
 * @param { OutputItem_ } output
 * @param { number } count  
 * @param { String } category // "misc", "food"
 * @param { number } time // defult 1200 ticks
 */
function baking(event, input, output, count, category, time) {
    const { ratatouille } = event.recipes
    event
        .custom({
            type: "refurbished_furniture:oven_baking",
            category: category,
            ingredient: { item: input },
            result: { count: count, item: output },
            time: time
        })
        .id(`createdelight:baking/${output.split(":")[1]}_from_${input.split(":")[1]}`)
    ratatouille
        .baking(Item.of(output, count), input)
        .processingTime(time || 200)
        .id(`createdelight:baking/${output.split(":")[1]}`)
}

/**
 * @param { Internal.RecipesEventJS } event
 * @param { InputItem_ } input
 * @param { OutputItem_ } output
 * @param { String } category // "misc", "food"
 * @param { number } time
 */
function toasting(event, input, output, category, time) {
    event
        .custom({
            type: "refurbished_furniture:toaster_heating",
            category: category,
            ingredient: { item: input },
            result: output,
            time: time
        })
        .id(`createdelight:toasting/${input.split(":")[1]}_2_${output.split(":")[1]}`)
}
