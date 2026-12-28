function registerAE2CellHousingBlanks(event) {
    let kubejs = event.recipes.kubejs
    let vintageimprovements = event.recipes.vintageimprovements
    let create = event.recipes.create
    let CURVING_HEAD = "createdelight:cell_housing_curving_head"

    let housingBlanks = [
        {
            key: "item",
            ingot: "#forge:ingots/iron",
            shapelessExtras: ["3x #forge:dusts/redstone"],
            pastes: ["createdelight:redstone_paste"],
            assembly: {
                singleStep: true,
                loops: 2,
                steps: [["createdelight:item_cell_housing_blank", "#forge:dusts/redstone"]]
            },
            vacuumExtras: ["#forge:dusts/redstone"]
        },
        {
            key: "fluid",
            ingot: "#forge:ingots/copper",
            shapelessExtras: ["3x #forge:dusts/redstone"],
            pastes: ["createdelight:redstone_paste"],
            assembly: {
                singleStep: true,
                loops: 2,
                steps: [["createdelight:fluid_cell_housing_blank", "#forge:dusts/redstone"]]
            },
            vacuumExtras: ["#forge:dusts/redstone"]
        },
        {
            key: "mega_item",
            ingot: "#forge:ingots/sky_steel",
            shapelessExtras: ["3x #forge:dusts/redstone", "3x ae2:sky_dust"],
            pastes: ["createdelight:redstone_paste", "createdelight:sky_stone_paste"],
            assembly: {
                singleStep: false,
                loops: 2,
                steps: [
                    ["createdelight:mega_item_cell_housing_blank", "#forge:dusts/redstone"],
                    ["createdelight:mega_item_cell_housing_blank", "ae2:sky_dust"]
                ]
            },
            vacuumExtras: ["#forge:dusts/redstone", "ae2:sky_dust"]
        },
        {
            key: "mega_fluid",
            ingot: "createdelight:sky_copper_ingot",
            shapelessExtras: ["3x #forge:dusts/redstone", "3x ae2:sky_dust"],
            pastes: ["createdelight:redstone_paste", "createdelight:sky_stone_paste"],
            assembly: {
                singleStep: false,
                loops: 2,
                // 保留原脚本步骤占位物品 ID（mega_item）以维持调用等价
                steps: [
                    ["createdelight:mega_item_cell_housing_blank", "#forge:dusts/redstone"],
                    ["createdelight:mega_item_cell_housing_blank", "ae2:sky_dust"]
                ]
            },
            vacuumExtras: ["#forge:dusts/redstone", "ae2:sky_dust"]
        },
        {
            key: "omni",
            ingot: "createutilities:void_steel_ingot",
            shapelessExtras: ["3x #forge:dusts/ender_pearl"],
            pastes: null,
            assembly: {
                singleStep: false,
                loops: 2,
                steps: [["createdelight:omni_cell_housing_blank", "#forge:dusts/ender_pearl"]]
            },
            vacuumExtras: ["#forge:dusts/ender_pearl"]
        },
        {
            key: "complex_omni",
            ingot: "createdelight:forged_steel_ingot",
            shapelessExtras: ["3x #forge:dusts/ender_pearl", "ae2omnicells:complex_link_processor"],
            pastes: null,
            assembly: {
                singleStep: false,
                loops: 1,
                // 保留原脚本前两步占位物品 ID（omni）以维持调用等价
                steps: [
                    ["createdelight:omni_cell_housing_blank", "#forge:dusts/ender_pearl"],
                    ["createdelight:omni_cell_housing_blank", "#forge:dusts/ender_pearl"],
                    ["createdelight:complex_omni_cell_housing_blank", "ae2omnicells:complex_link_processor"]
                ]
            },
            vacuumExtras: ["#forge:dusts/ender_pearl", "ae2omnicells:complex_link_processor"]
        },
        {
            key: "quantum_omni",
            ingot: "ae2omnicells:charged_ender_ingot",
            shapelessExtras: ["3x #forge:dusts/ender_pearl", "ae2omnicells:multidimensional_expansion_processor"],
            pastes: null,
            assembly: {
                singleStep: false,
                loops: 1,
                // 保留原脚本步骤占位物品 ID（omni / complex_omni）以维持调用等价
                steps: [
                    ["createdelight:omni_cell_housing_blank", "#forge:dusts/ender_pearl"],
                    ["createdelight:omni_cell_housing_blank", "#forge:dusts/ender_pearl"],
                    [
                        "createdelight:complex_omni_cell_housing_blank",
                        "ae2omnicells:multidimensional_expansion_processor"
                    ]
                ]
            },
            vacuumExtras: ["#forge:dusts/ender_pearl", "ae2omnicells:multidimensional_expansion_processor"]
        }
    ]

    function blankId(key) {
        return "createdelight:" + key + "_cell_housing_blank"
    }

    function initialId(key) {
        return "createdelight:initial_processing_of_" + key + "_cell_housing"
    }

    // ME元件外壳坯件
    housingBlanks.forEach(entry => {
        let blank = blankId(entry.key)
        vintageimprovements
            .curving("4x " + blank, entry.ingot)
            .head(CURVING_HEAD)
            .id(blank + "_curving")
    })

    // 未加工的元件外壳：无序合成
    housingBlanks.forEach(entry => {
        kubejs.shapeless(initialId(entry.key), [blankId(entry.key)].concat(entry.shapelessExtras))
    })

    // 未加工的元件外壳：膏料合成
    housingBlanks.forEach(entry => {
        if (entry.pastes == null) return
        let recipe = kubejs.shapeless(initialId(entry.key), [blankId(entry.key)].concat(entry.pastes))
        entry.pastes.forEach(paste => {
            recipe.damageIngredient(paste)
        })
    })

    // 未加工的元件外壳：序列组装
    housingBlanks.forEach(entry => {
        let blank = blankId(entry.key)
        let initial = initialId(entry.key)
        let builtSteps = entry.assembly.steps.map(step => create.deploying(step[0], [step[0], step[1]]))
        create
            .sequenced_assembly(initial, blank, entry.assembly.singleStep ? builtSteps[0] : builtSteps)
            .loops(entry.assembly.loops)
            .transitionalItem(blank)
            .id(initial + "_sequenced_assembly")
    })

    // 未加工的元件外壳：真空压制
    housingBlanks.forEach(entry => {
        vintageimprovements.vacuumizing(initialId(entry.key), [blankId(entry.key)].concat(entry.vacuumExtras))
    })
}
