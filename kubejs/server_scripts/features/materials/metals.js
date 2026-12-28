ServerEvents.recipes(e => {
    const { kubejs, minecraft } = e.recipes
    // 安山合金
    kubejs
        .shapeless("9x createdelight:andesite_alloy_nugget", "create:andesite_alloy")
        .id("createdelight:andesite_alloy_nugget_from_andesite_alloy")
    kubejs
        .shapeless("create:andesite_alloy", "9x createdelight:andesite_alloy_nugget")
        .id("createdelight:andesite_alloy_from_andesite_alloy_nugget")

    // 青铜
    kubejs
        .shapeless("createdelightcore:bronze_block", "9x createdelightcore:bronze_ingot")
        .id("createdelightcore:bronze_block_from_bronze_ingot")
    kubejs
        .shapeless("9x createdelightcore:bronze_ingot", "createdelightcore:bronze_block")
        .id("createdelightcore:bronze_ingot_from_bronze_block")
    kubejs
        .shapeless("9x createdelightcore:bronze_nugget", "createdelightcore:bronze_ingot")
        .id("createdelightcore:bronze_nugget_from_bronze_ingot")
    kubejs
        .shapeless("createdelightcore:bronze_ingot", "9x createdelightcore:bronze_nugget")
        .id("createdelightcore:bronze_ingot_from_bronze_nugget")

    // 锡和粗锡
    kubejs
        .shapeless("createdelightcore:tin_block", "9x createdelightcore:tin_ingot")
        .id("createdelightcore:tin_block_from_tin_ingot")
    kubejs
        .shapeless("9x createdelightcore:tin_ingot", "createdelightcore:tin_block")
        .id("createdelightcore:tin_ingot_from_tin_block")
    kubejs
        .shapeless("9x createdelightcore:tin_nugget", "createdelightcore:tin_ingot")
        .id("createdelightcore:tin_nugget_from_tin_ingot")
    kubejs
        .shapeless("createdelightcore:tin_ingot", "9x createdelightcore:tin_nugget")
        .id("createdelightcore:tin_ingot_from_tin_nugget")
    kubejs
        .shapeless("createdelightcore:raw_tin_block", "9x createdelightcore:raw_tin")
        .id("createdelightcore:raw_tin_block_from_raw_tin")
    kubejs
        .shapeless("9x createdelightcore:raw_tin", "createdelightcore:raw_tin_block")
        .id("createdelightcore:raw_tin_from_raw_tin_block")
    minecraft.blasting("createdelightcore:tin_ingot", "createdelightcore:raw_tin")
    minecraft.smelting("createdelightcore:tin_ingot", "createdelightcore:raw_tin")
    minecraft.blasting("createdelightcore:tin_block", "createdelightcore:raw_tin_block")
    minecraft.smelting("createdelightcore:tin_block", "createdelightcore:raw_tin_block")
})
