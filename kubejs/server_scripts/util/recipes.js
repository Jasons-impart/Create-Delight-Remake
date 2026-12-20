// priority: 100

/**
 * @param { Internal.RecipesEventJS } event 
 * @param { Internal.ItemStack_[] } items
 */
function remove_recipes_output(event, items) {
    event.remove({ output: items })
}
/**
 * @param { Internal.RecipesEventJS } event 
 * @param { Internal.ItemStack_[] } items
 */
function remove_recipes_input(event, items) {
    event.remove({ input: items })
}
/**
 * @param { Internal.RecipesEventJS } event 
 * @param { Special.RecipeId[] } ids
 */
function remove_recipes_id(event, ids) {
    ids.forEach(id => {
        event.remove({ id: id })
    })
}
/**
 * @param { Internal.RecipesEventJS } event 
 * @param { Special.RecipeType[] } types
 */
function remove_recipes_type(event, types) {
    types.forEach(type => {
        event.remove({ type: type })
    })
}
/**
 * @param { Internal.RecipesEventJS } event 
 * @param { Special.Mod[] } mods
 */
function remove_recipes_mod(event, mods) {
    mods.forEach(mod => {
        event.remove({ mod: mod })
    })
}

function add_tavern_barrel_batch(event, item, container, brew) {
    event.recipes.kaleidoscope_tavern.barrel(
        Item.of(item, brew.servings), container,
        brew.ingredients.map(input => Ingredient.of(input)), brew.base, brew.unitTime
    ).id(brew.id)
}

/**
 * @param { Internal.RecipesEventJS } event 
 * @param { InputItem_ } input 
 * @param { number } number 
 * @param { OutputItem_ } output 
 * @param { OutputItem_ } stone 
 */
function crushing_ore(event, input, output, number, stone) {
    const { create } = event.recipes
    create.crushing([
        Item.of(`${number}x ${output}`),
        Item.of(output).withChance(0.75),
        Item.of("create:experience_nugget").withChance(0.75),
        Item.of(stone).withChance(0.12)
    ], input).id(`createdelight:crushing_${input.split(":")[1]}`)
}

/**
 * @param { Internal.RecipesEventJS } event 
 * @param { Item_ } item 
 * @param { Item_ } storage_block 
 * @param { number } package_item_number 
 */
function package_item(event, item, storage_block, package_item_number) {
    const { kubejs } = event.recipes
    kubejs.shapeless(storage_block, `${package_item_number}x ${item}`).id(`createdelight:${item.split(":")[1]}_2_${storage_block.split(":")[1]}`)
    kubejs.shapeless(`${package_item_number}x ${item}`, storage_block).id(`createdelight:${storage_block.split(":")[1]}_2_${item.split(":")[1]}`)
}



/**
 * @param { Internal.RecipesEventJS } event 
 * @param { InputItem_ } input
 * @param { OutputItem_ } output 
 * @param { number } xp // default 0.7
 * @param { number } time // default 100 ticks
 */
function blast_and_smelting(event, input, output, xp, time) {
    const { minecraft } = event.recipes
    minecraft.blasting(output, input, xp, time).id(`createdelight:blasting/${output.split(":")[1]}_from_blasting_${input.split(":")[1]}`)
    minecraft.smelting(output, input, xp, 2 * time).id(`createdelight:smelting/${output.split(":")[1]}_from_melting_${input.split(":")[1]}`)
}
/**
 * @param { Internal.RecipesEventJS } event 
 * @param { InputItem_ } input 
 * @param { OutputItem_|OutputItem_[] } outputs 单个输出或输出数组，支持字符串、Item.of(...)、withChance(...)
 */
function cutting(event, input, outputs) {
    const { farmersdelight } = event.recipes
    event.remove({type: "farmersdelight:cutting", input: input})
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
        }
        else if (output.stack) {
            stack = output.stack
        }
        else if (typeof output.getItem == "function") {
            stack = output
        }
        else {
            stack = Item.of(output)
        }

        if (typeof output.getChance == "function") {
            chance = output.getChance()
        }
        else if (typeof output.chance == "number") {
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
    });
    let inputId = String(input)
    let inputNamespace = inputId.split(":")[0]
    let inputPath = inputId.split(":")[1]
    farmersdelight.cutting(input, "#forge:tools/knives", result).id(`createdelight:knives_cutting/${inputNamespace}/${inputPath}`)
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
    create.deploying(output, [
        "minecraft:cake",
        input
    ])
        .id(`neapolitan:deploying/${output.split(":")[1]}`)
}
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

let fermenting_recipe_ids = {}

function recipe_id_part(value) {
    if (value instanceof Array)
        return value.map(recipe_id_part).join("_and_")
    let id = ""
    if (value && value.id)
        id = String(value.id)
    else if (value && value.stack)
        id = recipe_id_part(value.stack)
    else if (value && typeof value.getStack == "function")
        id = recipe_id_part(value.getStack())
    else if (value && typeof value.getItem == "function")
        id = String(value.getItem().getId())
    else if (value && value.stacks)
        id = recipe_id_part(value.stacks[0])
    else
        id = String(value)
    id = id.replace(/^\d+x\s+/, "")
    if (id.includes(":"))
        id = id.split(":")[1]
    return id.replace("#", "tag_")
        .toLowerCase()
        .replace(/[^a-z0-9_./-]/g, "_")
}

function fermenting_recipe_id(results) {
    let id = recipe_id_part(results)
    fermenting_recipe_ids[id] = (fermenting_recipe_ids[id] || 0) + 1
    if (fermenting_recipe_ids[id] == 1)
        return id
    return `${id}_${fermenting_recipe_ids[id]}`
}

/**
 * 
 * @param {Internal.RecipesEventJS} e 
 * @param {(Internal.OutputFluid_|OutputItem_)[]} results 
 * @param {(Internal.InputFluid_|InputItem_)[]} inputs 
 * @param {number} [processingTime] 
 * @param {number} [heatRequirement]
 */
function fermenting(e, results, inputs, processingTime, heatRequirement){
    const { createdieselgenerators } = e.recipes
    processingTime = processingTime || 100
    let recipeId = fermenting_recipe_id(results)
    let basin_fermenting = createdieselgenerators.basin_fermenting(results, inputs)
        .processingTime(processingTime)
        .id(`createdelight:basin_fermenting/${recipeId}`)
    let bulk_fermenting = createdieselgenerators.bulk_fermenting(results, inputs)
        .processingTime(processingTime*0.5)
        .id(`createdelight:bulk_fermenting/${recipeId}`)
    if (heatRequirement) {
        basin_fermenting.heatRequirement(heatRequirement)
        bulk_fermenting.heatRequirement(heatRequirement)
    }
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

/**
 * @param {Internal.RecipesEventJS} e
 * @param {InputItem_[]} transitionItems
 * @param {Internal.FluidStackJS_} fluid
 * @param {number} amount
 */

function make_growing_cluster(e, transitionItems, fluid, amount) {
  const { create } = e.recipes;
  let fluidIngredient;
  if (typeof fluid === "string") {
    if (fluid.startsWith("#")) {
      fluidIngredient = {
        fluidTag: fluid.substring(1),
        amount: amount,
        tag: {}
      };
    } else {
      fluidIngredient = Fluid.of(fluid, amount);
    }
  } else {
    fluidIngredient = fluid;
  }

  for (let index = 1; index < transitionItems.length; index++) {
    let item = transitionItems[index];
    let lastItem = transitionItems[index - 1];
    create
      .sequenced_assembly(item, lastItem, [
        create.filling(lastItem, [lastItem, fluidIngredient]),
      ])
      .loops(4)
      .transitionalItem(lastItem)
      .id(`createdelight:filling/${item.split(":")[1]}`);
  }
}
