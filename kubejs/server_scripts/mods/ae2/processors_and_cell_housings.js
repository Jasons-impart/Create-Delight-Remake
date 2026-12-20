ServerEvents.recipes((event) => {
  const { kubejs, vintageimprovements, create } = event.recipes
  /**
   *
   * @param {OutputItem_} result
   * @param {InputItem_} [top]
   * @param {InputItem_} [middle]
   * @param {InputItem_} [bottom]
   * @param {string} [mode]
   * @returns
   */
  let custom_inscribe = (result, top, middle, bottom, mode) => {
    top = Ingredient.of(top || "minecraft:air")
    middle = Ingredient.of(middle || "minecraft:air")
    bottom = Ingredient.of(bottom || "minecraft:air")
    result = Item.of(result || "minecraft:air")
    mode = mode || "press"
    return event.custom({
      type: "ae2:inscriber",
      ingredients: {
        top: top,
        middle: middle,
        bottom: bottom,
      },
      mode: mode,
      result: result,
    })
  }

  /**
*
* @param {OutputItem_} res
* @param {Internal.Ingredient[]} ingr
* @returns
*/
  let transform_explosion = (res, ingr) => {
    res = Item.of(res || "minecraft:air")
    if (!(ingr instanceof Array))
      ingr = [ingr]
    let ingredients = []
    ingr.forEach(ing => {
      ingredients.push(Ingredient.of(ing))
    })
    return event.custom({
      type: "ae2:transform",
      circumstance: {
        type: "explosion"
      },
      ingredients: ingredients,
      result: res
    })
  }

  /**
 *
 * @param {OutputItem_} res
 * @param {Special.FluidTag} fluid
 * @param {Internal.Ingredient[]} ingr
 * @returns
 */
  let transform_fluid = (res, fluid, ingr) => {
    res = Item.of(res || "minecraft:air")
    if (!(ingr instanceof Array))
      ingr = [ingr]
    let ingredients = []
    ingr.forEach(ing => {
      ingredients.push(Ingredient.of(ing))
    })
    return event.custom({
      type: "ae2:transform",
      circumstance: {
        type: "fluid",
        tag: fluid
      },
      ingredients: ingredients,
      result: res
    })
  }

  remove_recipes_id(event, [
    "create:mixing/compat/ae2/fluix_crystal",
    "expatternprovider:cobblestone_cell",
    "expatternprovider:water_cell",
    "megacells:cells/standard/bulk_item_cell",
    "ae2:network/cells/item_cell_housing",
    "ae2:network/cells/fluid_cell_housing",
    "megacells:cells/mega_item_cell_housing",
    "megacells:cells/mega_fluid_cell_housing",
    "ae2omnicells:cells/housing/omni_cell_housing",
    "ae2omnicells:cells/housing/complex_omni_cell_housing",
    "ae2omnicells:cells/housing/quantum_omni_cell_housing",
    "ae2omnicells:omni_link_print_press",
    "ae2omnicells:complex_link_print_press",
    "ae2omnicells:multidimensional_expansion_print_press"
  ])
  transform_explosion("ae2omnicells:omni_link_print_press", [
    "createdelight:universal_press",
    "createutilities:void_steel_ingot",
    "ae2omnicells:charged_ender_ingot"
  ])
  transform_explosion("ae2omnicells:complex_link_print_press", [
    "createdelight:universal_press",
    "minecraft:netherite_scrap",
    "ae2omnicells:charged_ender_ingot"
  ])
  transform_explosion("ae2omnicells:multidimensional_expansion_print_press", [
    "createdelight:universal_press",
    "ae2:singularity",
    "ae2omnicells:charged_ender_ingot"
  ])

  // 电路板相关配方
  vintageimprovements
    .curving("ae2:printed_silicon", "ae2:silicon")
    .head("createdelight:universal_press")
    .id("createdelight:curving/printed_silicon_from_universal_press");
  vintageimprovements
    .curving("ae2:printed_silicon", "ae2:silicon")
    .head("createdelight:ultimate_universal_press")
    .id("createdelight:curving/printed_silicon_from_ultimate_universal_press");
  custom_inscribe("ae2:printed_silicon", "createdelight:ultimate_universal_press", "ae2:silicon", null, "inscribe")
  custom_inscribe("ae2:printed_silicon", "createdelight:universal_press", "ae2:silicon", null, "inscribe")
  vintageimprovements
    .curving("ae2:printed_silicon", "ae2:silicon")
    .head("ae2:silicon_press")
    .id("createdelight:curving/printed_silicon");
  vintageimprovements
    .curving("createdelight:universal_press", "#forge:storage_blocks/iron")
    .head("createdelight:universal_press")
    .id("createdelight:curving/universal_press_duplicate");
  vintageimprovements
    .curving("createdelight:ultimate_universal_press", "ae2omnicells:singularity_block")
    .head("createdelight:ultimate_universal_press")
    .id("createdelight:curving/ultimate_universal_press_duplicate");
  custom_inscribe("createdelight:universal_press", "createdelight:universal_press", "#forge:storage_blocks/iron", null, "inscribe")
  custom_inscribe("createdelight:ultimate_universal_press", "createdelight:ultimate_universal_press", "ae2omnicells:singularity_block", null, "inscribe")

  // 膏合成
  create
    .mixing("createdelight:redstone_paste", ["32x #forge:dusts/redstone", "#forge:plates/iron"])
    .heated();
  create
    .mixing("createdelight:glowstone_paste", ["32x #forge:dusts/glowstone", "#forge:plates/iron"])
    .heated();
  create
    .mixing("createdelight:sky_stone_paste", ["32x ae2:sky_dust", "#forge:plates/iron"])
    .heated();

  // 通用压印模板的配方
  transform_fluid("5x createdelight:universal_press", "minecraft:water", [
    "ae2:silicon_press",
    "ae2:logic_processor_press",
    "ae2:engineering_processor_press",
    "ae2:calculation_processor_press",
    "megacells:accumulation_processor_press"
  ])
    .id("universal_press_transform_recipe")
  transform_explosion("4x createdelight:ultimate_universal_press", [
    "ae2omnicells:omni_link_print_press",
    "ae2omnicells:complex_link_print_press",
    "ae2omnicells:multidimensional_expansion_print_press",
    ["iceandfire:dragonsteel_fire_block", "iceandfire:dragonsteel_ice_block", "iceandfire:dragonsteel_lightning_block"],
    "createdelight:universal_press"
  ])
    .id("ultimate_universal_press_transform_recipe")
  /**
   *
   * @param {Internal.Ingredient_[]} items [电路板原材料，电路板，未加工处理器，待压印处理器，处理器]
   * @param {Internal.Ingredient_} dust
   * @param {Internal.Ingredient_} [paste]
   * @param {Internal.ItemStack_} press
   * @param {number} [press_level]
   * @param {Internal.Ingredient_} [copy_press]
   */
  function process_processor(items, dust, paste, press, press_level, copy_press) {
    press_level = press_level || 2
    copy_press = copy_press || "#forge:storage_blocks/iron"
    vintageimprovements
      .curving(items[1], items[0])
      .head(press)
      .id(`createdelight:curving/${items[1].split(":")[1]}`)
    vintageimprovements
      .curving(press, copy_press)
      .head(press)
      .id(`createdelight:curving/${press.split(":")[1]}_duplicate`)
    if (press_level > 0) {
      vintageimprovements
        .curving(items[1], items[0])
        .head("createdelight:ultimate_universal_press")
        .id(`createdelight:curving/${items[1].split(":")[1]}_from_ultimate_universal_press`)
      custom_inscribe(items[1], "createdelight:ultimate_universal_press", items[0], null, "inscribe")
      if (press_level > 1) {
        vintageimprovements
          .curving(items[1], items[0])
          .head("createdelight:universal_press")
          .id(`createdelight:curving/${items[1].split(":")[1]}_from_universal_press`)
        custom_inscribe(items[1], "createdelight:universal_press", items[0], null, "inscribe")
      }
    }
    kubejs.shapeless(items[2], [
      items[1],
      Ingredient.of(dust, 2)
    ])
    create
      .sequenced_assembly(
        items[2],
        items[1],
        create.deploying(items[1], [
          items[1],
          dust,
        ])
      )
      .transitionalItem(items[1])
      .loops(2)
      .id(`createdelight:sequenced_assembly/${items[2].split(":")[1]}_from_dust`);

    kubejs.shapeless(items[3], [items[2], "ae2:printed_silicon"])

    create.deploying(items[3], [items[2], "ae2:printed_silicon"])
      .id(`createdelight:deploying/${items[3].split(":")[1]}`);
    vintageimprovements.vacuumizing(items[2], [
      items[1],
      dust
    ])

    vintageimprovements
      .curving(Item.of(items[4], 2), items[3])
      .mode(2)
      .id(`createdelight:curving/${items[4].split(":")[1]}`);
    if (paste != null) {
      create
        .sequenced_assembly(
          items[2],
          items[1],
          create.deploying(items[1], [
            items[1],
            paste,
          ])
        )
        .transitionalItem(items[1])
        .loops(1)
        .id(`createdelight:sequenced_assembly/${items[2].split(":")[1]}_from_paste`);
      kubejs.shapeless(items[2], [
        items[1],
        paste
      ]).damageIngredient(paste)
    }
  }
  registerAE2OmniCellComponents(event)
  // 硅压印板需要单独写复制配方
  vintageimprovements
    .curving("ae2:silicon_press", "#forge:storage_blocks/iron")
    .head("ae2:silicon_press")
    .id(`createdelight:curving/silicon_press_duplicate`)
  process_processor([
    "#forge:gems/diamond",
    "ae2:printed_engineering_processor",
    "createdelight:initial_processing_of_printed_engineering_processor",
    "createdelight:engineering_processor_inscribed",
    "ae2:engineering_processor"
  ], "#forge:dusts/redstone", "createdelight:redstone_paste", "ae2:engineering_processor_press")
  process_processor([
    "ae2:certus_quartz_crystal",
    "ae2:printed_calculation_processor",
    "createdelight:initial_processing_of_printed_calculation_processor",
    "createdelight:calculation_processor_inscribed",
    "ae2:calculation_processor"
  ], "#forge:dusts/redstone", "createdelight:redstone_paste", "ae2:calculation_processor_press")
  process_processor([
    "minecraft:gold_ingot",
    "ae2:printed_logic_processor",
    "createdelight:initial_processing_of_printed_logic_processor",
    "createdelight:logic_processor_inscribed",
    "ae2:logic_processor"
  ], "#forge:dusts/redstone", "createdelight:redstone_paste", "ae2:logic_processor_press")
  process_processor([
    "megacells:sky_steel_ingot",
    "megacells:printed_accumulation_processor",
    "createdelight:initial_processing_of_printed_accumulation_processor",
    "createdelight:accumulation_processor_inscribed",
    "megacells:accumulation_processor"
  ], "#forge:dusts/fluix", null, "megacells:accumulation_processor_press")
  process_processor([
    "createutilities:void_steel_ingot",
    "ae2omnicells:omni_link_circuit_print",
    "createdelight:initial_processing_of_printed_omni_link_processor",
    "createdelight:omni_link_processor_inscribed",
    "ae2omnicells:omni_link_processor"
  ], "#forge:dusts/redstone", "createdelight:redstone_paste", "ae2omnicells:omni_link_print_press", 1, "#forge:storage_blocks/void_steel")
  process_processor([
    "minecraft:netherite_scrap",
    "ae2omnicells:complex_link_circuit_print",
    "createdelight:initial_processing_of_printed_complex_link_processor",
    "createdelight:complex_link_processor_inscribed",
    "ae2omnicells:complex_link_processor"
  ], "#forge:dusts/redstone", "createdelight:redstone_paste", "ae2omnicells:complex_link_print_press", 1, "#forge:storage_blocks/void_steel")
  process_processor([
    "ae2:singularity",
    "ae2omnicells:multidimensional_expansion_circuit_print",
    "createdelight:initial_processing_of_printed_multidimensional_expansion_processor",
    "createdelight:multidimensional_expansion_processor_inscribed",
    "ae2omnicells:multidimensional_expansion_processor"
  ], "#forge:dusts/redstone", "createdelight:redstone_paste", "ae2omnicells:multidimensional_expansion_print_press", 1, "#forge:storage_blocks/void_steel")
  registerAE2SkyStoneRecipes(event)
  registerAE2CellHousingBlanks(event)
  registerAE2CellHousings(event)
  registerAE2CrystalGrowth(event)
});
