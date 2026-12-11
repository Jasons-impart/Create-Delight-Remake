ServerEvents.recipes(e => {
    const { kubejs, minecraft } = e.recipes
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
