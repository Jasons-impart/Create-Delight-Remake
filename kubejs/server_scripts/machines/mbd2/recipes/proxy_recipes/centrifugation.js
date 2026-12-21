ServerEvents.recipes(e => {
  const { createdelight } = e.recipes
  e.forEachRecipe(
    [{ type: "vintageimprovements:centrifugation" }], recipe => {
      let source = String(recipe.getId()).replace(":", "/")
      /**
       * @type {Internal.ProcessingRecipe}
       */
      let originalRecipe = recipe.getOriginalRecipe()
      let small
      if (originalRecipe.fluidResults.isEmpty())
        small = createdelight.small_centrifugation()
          .id(`createdelight:small_centrifugation/proxy/${source}`)
          .perTick(builder => builder
            .inputFE(100)
          )
      let big = createdelight.big_centrifugation()
        .id(`createdelight:big_centrifugation/proxy/${source}`)
      originalRecipe.ingredients.forEach(ingr => {
        if (originalRecipe.fluidResults.isEmpty())
          small.inputItems(ingr.asStack())
        big.inputItems(ingr.asStack())
      })
      originalRecipe.fluidIngredients.forEach(ingr => {
        big.inputFluids(ingr.matchingFluidStacks)
      })
      originalRecipe.rollableResults.forEach(res => {
        if (originalRecipe.fluidResults.isEmpty())
          small.chance(res.chance, builder => builder.outputItems(res.stack))
        big.chance(res.chance, builder => builder.outputItems(res.stack))
      })
      originalRecipe.fluidResults.forEach(res => {
        big.outputFluids(Fluid.of(res.fluid, res.amount))
      })
    })
})
