// priority: 100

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

/**
 * 250 mB 玻璃瓶配方。只注册显式调用的方向，按调用顺序生成独立的原料或产物数组。
 * @param {Internal.RecipesEventJS} event
 * @param {string} item 成品 ID
 * @param {string} fluid 流体 ID
 * @param {string} [path] 两个方向共用的配方路径，默认取成品路径
 */
function glass_bottle_recipes(event, item, fluid, path) {
    const { create } = event.recipes
    const id = path || item.split(":")[1]

    /** @param {"fluid_first" | "bottle_first"} order */
    function contents(order) {
        const portion = Fluid.of(fluid, 250)
        if (order === "fluid_first") return [portion, "minecraft:glass_bottle"]
        if (order === "bottle_first") return ["minecraft:glass_bottle", portion]
        throw new Error(`Invalid glass bottle ingredient order for ${item}: ${order}`)
    }

    return {
        filling(order) {
            create.filling(item, contents(order)).id(`createdelight:filling/${id}`)
            return this
        },
        emptying(order) {
            create.emptying(contents(order), item).id(`createdelight:emptying/${id}`)
            return this
        }
    }
}
