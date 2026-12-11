ItemEvents.tooltip(e => {
    clearAddShiftTooltip(e, [
        "dreadsteel:kit_default",
        "dreadsteel:kit_white",
        "dreadsteel:kit_black",
        "dreadsteel:kit_bronze",
        "createaddition:capacitor"
    ])
    addShiftTooltip(e, [
        "ratatouille:frozen_block",
        "ratatouille:chocolate_mold_solid",
        "createdelightcore:black_chocolate_mold_solid",
        "createdelightcore:white_chocolate_mold_solid",
        "createdelightcore:ruby_chocolate_mold_solid",
        "ratatouille:melon_popsicle_mold_solid",
        "createdelight:empty_popsicle_mold_solid",
        "createdelight:chorus_fruit_popsicle_mold_solid",
        "createdelight:berry_popsicle_mold_solid",
        "createdelight:milk_popsicle_mold_solid",
        "createdelight:hamimelon_popsicle_mold_solid",
        "createdelight:lime_popsicle_mold_solid",
        "createdelight:kiwi_popsicle_mold_solid",
        "createdelight:green_tongue_mold_solid",
        "createdelight:tear_popsicle_mold_solid",
        "createdelight:big_popsicle_mold_solid",
        "createdelight:corn_popsicle_mold_solid",
        "ratatouille:mechanical_demolder",
        "create_enchantment_industry:printer",
        "createdieselgenerators:distillation_controller",
        "createmetallurgy:wolframite_ore",
        "alexscaves:pure_darkness",
        "minecraft:echo_shard",
        "alexsmobs:void_worm_eye",
        "minecraft:fire_charge",
        "alexscaves:pure_darkness",
        "alexscaves:immortal_embryo",
        "createdelight:dread_heart",
        "minecraft:soul_lantern",
        "alexscaves:enigmatic_engine",
        "createdelight:dread_heart",
        "createdelight:prospector",
        "vintagedelight:cheese_curds",
        "bakeries:cream_cake",
        "bakeries:tiramisu",
        "bakeries:cake_roll",
        "createdelight:unactivated_crystalline_flower",
        "createdelight:fission_reactor",
        "eclipticseasons:growth_detector",
        "iceandfire:fire_lily",
        "iceandfire:frost_lily",
        "iceandfire:lightning_lily",
        "createdelightcore:fire_lily_cluster",
        "createdelightcore:frost_lily_cluster",
        "createdelightcore:lightning_lily_cluster",
        "createdelight:quality_absorber",
        "createdelight:life_matter_extractor",
        "createdelight:life_matter",
        "createdelight:quality_harvest_calibrator_tier_1",
        "createdelight:quality_harvest_calibrator_tier_2",
        "createdelight:quality_harvest_calibrator_tier_3",
        "createdelightcore:quality_harvest_controller",
        "createdelightcore:life_matter_injector"
    ])
    clearAddCtrlTooltip(e, [])
    addCtrlTooltip(e, [
        "createdelight:order_deliverer_item",
        "createdelight:contract_executor",
        "createdelight:mechanical_craft_encoder",
        "vintagedelight:cheese_mold",
        "createdelight:fuel_hotcream",
        "createdelight:blood_collection_device",
        "luncheonmeatsdelight:luncheon_meat_can",
        "luncheonmeatsdelight:can_shell_small_toast",
        "bakeries:mould_toast",
        "bakeries:mould_cheese_cocoa_toast",
        "bakeries:mould_pound_cake"
    ])
    clearAddShiftCtrlTooltip(e, ["brewinandchewin:keg"])
    addAir(e, [
        "create:netherite_backtank",
        "create:copper_backtank",
        "create_jetpack:jetpack",
        "create_jetpack:netherite_jetpack"
    ])
})

ItemEvents.tooltip(e => {
    e.addAdvancedToAll((item, advanced, text) => {
        if (!item.hasTag("createdelightcore:life_matter_sources")) return
        text.add(Text.translatable("tooltip.createdelight.life_matter_source"))
    })
})

ItemEvents.tooltip(e => {
    e.add("createdelightcore:sponsor_medal", Text.translatable("item.createdelightcore.sponsor_medal.desc"))
})
let tooltips = [
    [
        "alexscaves:cave_map",
        "§l§4该物品已无实际用处，且不可按照显示的配方合成",
        "§l§4This item is no longer useful and cannot be crafted using the displayed recipe"
    ],
    [
        "alexsmobs:shattered_dimensional_carver",
        "§4边界存在崩溃问题， 查看§4边境碎块§rJEI了解如何召唤瞻远者",
        "§4There is a crash issue with the BORDER. Please Check the §4Fragment of Border's§r JEI entry to learn how to summon the Farseer."
    ],
    [
        "createdelight:debug_reload_tool",
        "蹲下右键重载server脚本， 站立右键重载client脚本",
        "Sneak and right-click to reload server scripts; stand and right-click to reload client scripts."
    ],
    [
        "createdelight:debug_info_tool",
        "蹲下右键获取当前结构名称， 站立右键获取指向方块实体信息",
        "Sneak and right-click to get the current structure name; stand and right-click to get information about the targeted BlockEntity."
    ],
    ["cosmopolitan:birch_cookie", "§9清除挖掘疲劳", "§9Clear Mining Fatigue"]
]
tooltips.forEach(([key, zh_cn, en_us]) => {
    // 添加 key
    ItemEvents.tooltip(e => {
        e.add(key, Text.translate(key))
    })

    // 添加简体中文本地化
    ClientEvents.lang("zh_cn", e => {
        e.add(key, zh_cn)
    })

    // 添加英文本地化
    ClientEvents.lang("en_us", e => {
        e.add(key, en_us)
    })
})
ItemEvents.tooltip(e => {
    // 磁铁
    e.add("alexscaves:block_of_azure_neodymium", Text.translate("tooltip.createdelight.magnetic_flux_density"))
    e.add("alexscaves:block_of_scarlet_neodymium", Text.translate("tooltip.createdelight.magnetic_flux_density"))
    e.add("alexscaves:block_of_azure_neodymium", "§b 16")
    e.add("alexscaves:block_of_scarlet_neodymium", "§b 16")
    // ATM卡
    e.addAdvanced("lightmanscurrency:atm_card", (item, advanced, text) => {
        text.remove(1)
    })
    // e.addAdvancedToAll((item, advanced, text) => {
    //     if (item.item instanceof $ModularItem && TetraUtil.itemHasEffect(item, "createdelight:charge")){
    //         let energy = item.nbt.getInt("energy")
    //         let maxEnergy = item.nbt.getInt("maxEnergy")
    //         text.add(`${energy}FE/${maxEnergy}FE`)
    //     }
    // })
})

// ItemEvents.tooltip(e => {
//     allTrades.forEach(trade => {
//         e.addAdvanced(trade[0],(item, advanced, text) => {
//             if (!e.shift) {
//                 text.add(Component.translate("tooltip.createdelight.single_price", trade[1].toString()))
//             } else {
//                 text.add(Component.translate("tooltip.createdelight.total_price", MoneyUtil.convertBaseValueToString(trade[1] * item.count)))
//             }
//         })
//     })
// })
function getDifficultyTierName(tierIndex) {
    return Text.translatable(`difficulty.createdelight.tier.${tierIndex}`)
}
ItemEvents.tooltip(e => {
    e.addAdvancedToAll((itemStack, advanced, text) => {
        if (!global.isAcceptableToSellBin(itemStack)) {
            return
        }

        let value = global.MoneyUtil.calculateFoodValue(itemStack)
        if (value > 0) {
            if (!e.shift) {
                if (value < 1) {
                    text.add(
                        Component.translate(
                            "tooltip.createdelight.single_price",
                            (Math.round(value * 10) / 10).toString()
                        ).append(global.MoneyUtil.convertBaseValueToString(-1))
                    )
                } else {
                    text.add(
                        Component.translate(
                            "tooltip.createdelight.single_price",
                            global.MoneyUtil.convertBaseValueToString(value)
                        )
                    )
                }
            } else {
                if (value * itemStack.count < 1) {
                    text.add(
                        Component.translate(
                            "tooltip.createdelight.total_price",
                            (Math.round(value * itemStack.count * 10) / 10).toString()
                        ).append(global.MoneyUtil.convertBaseValueToString(-1))
                    )
                } else {
                    text.add(
                        Component.translate(
                            "tooltip.createdelight.total_price",
                            global.MoneyUtil.convertBaseValueToString(value * itemStack.count)
                        )
                    )
                }
            }
        }
    })
    e.addAdvanced("createdelight:sell_bin", (item, advanced, text) => {
        if (!e.ctrl) {
            text.add(1, Text.translatable("tooltip.createdelight.hold_ctrl_to_see_more_info"))
        } else {
            text.add(1, Text.translatable("tooltip.createdelight.hold_ctrl"))
            text.add(
                2,
                Text.translatable(
                    `tooltip.createdelight.ctrl_${item.getId().split(":")[1]}`,
                    global.MoneyUtil.convertBaseValueToString(1)
                )
            )
        }
    })
    e.addAdvancedToAll((item, advanced, text) => {
        if (
            item.hasNBT() &&
            item.nbt.contains("SequencedAssembly") &&
            !(item.item instanceof global.CDClientJavaClasses.$SequencedAssemblyItem)
        ) {
            text.add(Text.translatable("tooltip.createdelight.sequenced_assembly_explanation"))
        }
    })
    for (const key in global.difficultyLoots) {
        let element = global.difficultyLoots[key]
        element.forEach(val => {
            let entitys = val.entity.split(":")
            e.addAdvanced(key, (item, advanced, text) => {
                text.add(
                    Text.translatable(
                        "tooltip.createdelight.difficulty_loot",
                        Text.translatable(`entity.${entitys[0]}.${entitys[1]}`),
                        getDifficultyTierName(val.tier)
                    )
                )
            })
        })
    }
})
