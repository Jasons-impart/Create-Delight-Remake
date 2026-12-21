// priority: 100

/**
 * 注册 AE2 压印配方，空槽传 null。
 * @param {Internal.RecipesEventJS} event
 * @param {Internal.ItemStack_} result
 * @param {Internal.Ingredient_ | null} [top]
 * @param {Internal.Ingredient_ | null} [middle]
 * @param {Internal.Ingredient_ | null} [bottom]
 * @param {"press" | "inscribe"} [mode="press"]
 * @returns {Internal.RecipeJS} 可继续调用 .id() 指定配方 ID。
 */
function custom_inscribe(event, result, top, middle, bottom, mode) {
    return event.custom({
        type: "ae2:inscriber",
        ingredients: {
            top: Ingredient.of(top || "minecraft:air"),
            middle: Ingredient.of(middle || "minecraft:air"),
            bottom: Ingredient.of(bottom || "minecraft:air")
        },
        mode: mode || "press",
        result: Item.of(result || "minecraft:air")
    })
}

/**
 * @param {Internal.RecipesEventJS} event
 * @param {Internal.ItemStack_} result
 * @param {Internal.Ingredient_ | Internal.Ingredient_[]} inputs
 * @returns {Internal.RecipeJS}
 */
function transform_explosion(event, result, inputs) {
    return ae2_transform(event, result, inputs, { type: "explosion" })
}

/**
 * @param {Internal.RecipesEventJS} event
 * @param {Internal.ItemStack_} result
 * @param {Special.FluidTag} fluid
 * @param {Internal.Ingredient_ | Internal.Ingredient_[]} inputs
 * @returns {Internal.RecipeJS}
 */
function transform_fluid(event, result, fluid, inputs) {
    return ae2_transform(event, result, inputs, { type: "fluid", tag: fluid })
}

function ae2_transform(event, result, inputs, circumstance) {
    const output = Item.of(result || "minecraft:air")
    // 只拆最外层数组，内层数组表示同一原料槽的多个可选项。
    const slots = inputs instanceof Array ? inputs : [inputs]
    return event.custom({
        type: "ae2:transform",
        circumstance: circumstance,
        ingredients: slots.map(input => Ingredient.of(input)),
        result: output
    })
}
