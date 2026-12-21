let RecipeUtil = {}

/**
 *
 * @param {(Internal.InputFluid_|InputItem_)[]} originalInput
 * @returns {[Internal.Itemstack_[], Internal.InputFluid_[]]}
 */
RecipeUtil.convertInput = function(originalInput) {
    let ret = [[], []]
    if (!(originalInput instanceof Array))
        originalInput = [originalInput]
    originalInput.forEach(ingr => {
        if (typeof(ingr) == "string") {
            ret[0].push(Item.of(ingr))
        }
        else if (typeof(ingr) == "object") {
            if (ingr.class != null) {
                if (ingr.class == Ingredient.none.class) {
                    ret[0].push(ingr)
                }
                else if (ingr.class == Fluid.water().class) {
                    let fluidIngr = Fluid.of(ingr)
                    ret[1].push(fluidIngr)
                }
                else if (ingr.class == Item.empty.class) {
                    ret[0].push(ingr)
                }
                else if (ingr instanceof InputItem) {
                    ret[0].push(ingr)
                }
            }
            else {
                if (ingr.fluidTag != null) {
                    ret[1].push(ingr)
                }
            }
        }
    })
    return ret
}

/**
 *
 * @param {(Internal.OutputFluid_|OutputItem_)[]} originalOutput
 * @returns {[OutputItem_[], Internal.OutputFluid_[]]}
 */
RecipeUtil.convertOutput = function(originalOutput) {
    let ret = [[], []]
    if (!(originalOutput instanceof Array))
        originalOutput = [originalOutput]
    originalOutput.forEach(res => {
        if (typeof(res) == "string") {
            ret[0].push(Item.of(res))
        }
        else if (res.class == Item.empty.class) {
            ret[0].push(res)
        }
        else if (res instanceof OutputItem) {
            ret[0].push(res)
        }
        else if (res.class == Fluid.water().class) {
            ret[1].push(Fluid.of(res))
        }
    })
    return ret
}

/**
 * 直接注册 Vintage 和大型离心配方。小型配方由机器目录中的事件单独筛选。
 * @param {Internal.RecipesEventJS} e
 * @param {string} vintageId Vintage 配方的完整 ID，大型离心配方从该 ID 派生。
 * @param {(Internal.OutputFluid_|OutputItem_)[]} results
 * @param {(Internal.InputFluid_|InputItem_)[]} ingredients
 * @param {number|string} [processingTime=100]
 * @param {number} [minimalRPM=100]
 * @returns {Special.Recipes.CentrifugationVintageimprovements}
 */
function centrifugation(e, vintageId, results, ingredients, processingTime, minimalRPM) {
  const { vintageimprovements, createdelight } = e.recipes
  processingTime = processingTime || 100
  minimalRPM = minimalRPM || 100
  let vintageRecipe = vintageimprovements.centrifugation(results, ingredients)
    .processingTime(processingTime)
    .minimalRPM(minimalRPM)
    .id(vintageId)
  let input = RecipeUtil.convertInput(ingredients)
  let output = RecipeUtil.convertOutput(results)
  let mbdRecipe = createdelight.big_centrifugation()
    .id(`createdelight:big_centrifugation/from_vintage/${vintageId.replace(":", "/")}`)
  if (input[0].length != 0)
    mbdRecipe.inputItems([input[0]])
  if (input[1].length != 0)
    mbdRecipe.inputFluids([input[1]])

  output[0].forEach(out => {
    if (out instanceof OutputItem) {
      mbdRecipe.chance(out.chance, builder => builder.outputItems(out))
    }
    else
      mbdRecipe.outputItems(out)
  })
  mbdRecipe.outputFluids(output[1])
  return vintageRecipe
}
