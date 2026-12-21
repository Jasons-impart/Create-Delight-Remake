// priority: 100

/**
 *
 * @param {Special.FluidTag} fluidTag
 * @param {?number} amount
 * @param {?Internal.CompoundTag_} tag
 * @returns {Internal.CompoundTag_}
 */
function FluidIngredients(fluidTag, amount, tag) {
    amount = amount || 1000
    tag = tag || {}
    return { fluidTag: fluidTag, amount: amount, tag: tag }
}

/**
 *
 * @param {InputItem_} item
 * @param {number} count
 * @returns
 */
function multi_item(item, count) {
    let list = []
    for (let i = 0; i < count; i++) {
        list.push(Ingredient.of(item))
    }
    return list
}
