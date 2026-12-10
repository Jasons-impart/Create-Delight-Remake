ServerEvents.recipes(e => {
    //安山合金
    const { createdelight } = e.recipes
    createdelight
        .alloy_electric_furnace()
        .inputItems("2x #forge:nuggets/iron", "minecraft:andesite")
        .outputItems("3x create:andesite_alloy")
        .inputFE(1000)
        .id("createdelight:alloy_electric_furnace/andesite_alloy_iron")
    createdelight
        .alloy_electric_furnace()
        .inputItems("2x #forge:nuggets/zinc", "minecraft:andesite")
        .outputItems("3x create:andesite_alloy")
        .inputFE(1000)
        .id("createdelight:alloy_electric_furnace/andesite_alloy_zinc")
    //赤钕合金锭
    createdelight
        .alloy_electric_furnace()
        .inputItems("2x #forge:ingots/iron", "2x alexscaves:raw_scarlet_neodymium")
        .outputItems("alexscaves:scarlet_neodymium_ingot")
        .inputFE(2000)
        .id("createdelight:alloy_electric_furnace/scarlet_neodymium")
    //青钕合金锭
    createdelight
        .alloy_electric_furnace()
        .inputItems("2x #forge:ingots/iron", "2x alexscaves:raw_azure_neodymium")
        .outputItems("alexscaves:azure_neodymium_ingot")
        .inputFE(2000)
        .id("createdelight:alloy_electric_furnace/azure_neodymium")
    //琥珀金锭
    createdelight
        .alloy_electric_furnace()
        .inputItems("#forge:ingots/gold", "#forge:ingots/silver")
        .outputItems("2x createaddition:electrum_ingot")
        .inputFE(2500)
        .id("createdelight:alloy_electric_furnace/electrum")
    //青铜锭
    createdelight
        .alloy_electric_furnace()
        .inputItems("3x #forge:ingots/copper", "#forge:ingots/tin")
        .outputItems("4x createdelightcore:bronze_ingot")
        .inputFE(2500)
        .id("createdelight:alloy_electric_furnace/bronze")
    //黄铜锭
    createdelight
        .alloy_electric_furnace()
        .inputItems("#forge:ingots/copper", "#forge:ingots/zinc")
        .outputItems("2x create:brass_ingot")
        .inputFE(2500)
        .id("createdelight:alloy_electric_furnace/brass")
    //钢锭
    createdelight
        .alloy_electric_furnace()
        .inputItems("3x #forge:ingots/iron", "createmetallurgy:coke")
        .outputItems("3x createmetallurgy:steel_ingot")
        .inputFE(3000)
        .id("createdelight:alloy_electric_furnace/steel")
    //下界合金锭
    createdelight
        .alloy_electric_furnace()
        .inputItems("3x #forge:ingots/gold", "3x minecraft:netherite_scrap")
        .outputItems("minecraft:netherite_ingot")
        .inputFE(3000)
        .id("createdelight:alloy_electric_furnace/netherite")
    //坚钢锭
    createdelight
        .alloy_electric_furnace()
        .inputItems("3x create:andesite_alloy", "2x #forge:ingots/tungsten")
        .outputItems("5x #forge:ingots/obdurium")
        .inputFE(4000)
        .id("createdelight:alloy_electric_furnace/obdurium")
    //虚空钢
    createdelight
        .alloy_electric_furnace()
        .inputItems("#forge:ingots/steel", "#forge:dusts/ender_pearl")
        .outputItems("createutilities:void_steel_ingot")
        .inputFE(4000)
        .id("createdelight:alloy_electric_furnace/void_steel")
    //火星
    createdelight
        .alloy_electric_furnace()
        .inputItems("#forge:raw_materials/martian_iron_ore", "#forge:ingots/titanium")
        .outputItems("2x northstar:martian_steel_ingot")
        .inputFE(6000)
        .id("createdelight:alloy_electric_furnace/martian_steel")

    //粉熔炼
    createdelight
        .alloy_electric_furnace()
        .inputItems("#forge:dusts/iron")
        .outputItems("minecraft:iron_ingot")
        .inputFE(1000)
        .id("createdelight:alloy_electric_furnace/iron")
    createdelight
        .alloy_electric_furnace()
        .inputItems("#forge:dusts/gold")
        .outputItems("minecraft:gold_ingot")
        .inputFE(1000)
        .id("createdelight:alloy_electric_furnace/gold")
    createdelight
        .alloy_electric_furnace()
        .inputItems("#forge:dusts/copper")
        .outputItems("minecraft:copper_ingot")
        .inputFE(1000)
        .id("createdelight:alloy_electric_furnace/copper")
    createdelight
        .alloy_electric_furnace()
        .inputItems("#forge:dusts/silver")
        .outputItems("iceandfire:silver_ingot")
        .inputFE(1000)
        .id("createdelight:alloy_electric_furnace/silver")
    createdelight
        .alloy_electric_furnace()
        .inputItems("#forge:dusts/zinc")
        .outputItems("create:zinc_ingot")
        .inputFE(1000)
        .id("createdelight:alloy_electric_furnace/zinc")
    createdelight
        .alloy_electric_furnace()
        .inputItems("#forge:dusts/tin")
        .outputItems("createdelightcore:tin_ingot")
        .inputFE(1000)
        .id("createdelight:alloy_electric_furnace/tin")
    createdelight
        .alloy_electric_furnace()
        .inputItems("#forge:dusts/tungsten")
        .outputItems("createmetallurgy:tungsten_ingot")
        .inputFE(3000)
        .id("createdelight:alloy_electric_furnace/tungsten")
    createdelight
        .alloy_electric_furnace()
        .inputItems("#forge:dusts/titanium")
        .outputItems("northstar:titanium_ingot")
        .inputFE(3000)
        .id("createdelight:alloy_electric_furnace/titanium")
})
