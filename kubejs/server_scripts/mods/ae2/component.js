ServerEvents.recipes(event => {
    // 杀部分元件(说真的用啥循环手写直接硬写多好的（)
    let cel1s_v = ["_256m", "_64m", "_16m", "_4m", "_1m", "_256k", "_64k", "_16k", "_4k", "_1k"]
    let cel1s_type = ["item_", "fluid_"]
    let cel1s_spname = ["ae2:", "megacells:"]

    cel1s_spname.forEach(spname => {
        cel1s_type.forEach(type1 => {
            cel1s_v.forEach(v => {
                event.remove({
                    output: `${spname + type1}storage_cell${v}`,
                    type: "minecraft:crafting_shaped"
                })
            })
        })
    })

    event.replaceInput({ mod: "ae2omnicells" }, "ae2:quartz_glass", "#createdelight:quartz_glass")
    let create = event.recipes.create
    let vintageimprovements = event.recipes.vintageimprovements
    let kubejs = event.recipes.kubejs

    let i1k = "ae2:cell_component_1k"
    let i4k = "ae2:cell_component_4k"
    let i16k = "ae2:cell_component_16k"
    let i64k = "ae2:cell_component_64k"
    let i256k = "ae2:cell_component_256k"
    let i1m = "megacells:cell_component_1m"
    let i4m = "megacells:cell_component_4m"
    let i16m = "megacells:cell_component_16m"
    let i64m = "megacells:cell_component_64m"
    let i256m = "megacells:cell_component_256m"

    function assemble_cell_component(input, output, paste, component, processor, glass, material) {
        let incomplete = "createdelight:incomplete_" + output.split(":")[1]

        function assemble(suffix, firstSteps) {
            let steps = firstSteps.concat([
                create.deploying(incomplete, [incomplete, component]),
                create.deploying(incomplete, [incomplete, processor]),
                create.deploying(incomplete, [incomplete, glass]),
                vintageimprovements.curving(incomplete, incomplete).head("createdelight:cell_housing_curving_head")
            ])
            create
                .sequenced_assembly(output, input, steps)
                .loops(1)
                .transitionalItem(incomplete)
                .id(`${output}_sequenced_assembly_${suffix}`)
        }

        // 1k 到 1m 的膏料配方占用 _a，4m 起双部署和真空处理分别沿用 _a、_b。
        if (paste) {
            assemble("a", [create.deploying(incomplete, [incomplete, paste])])
        }
        assemble(paste ? "b" : "a", [
            create.deploying(incomplete, [incomplete, material]),
            create.deploying(incomplete, [incomplete, material])
        ])
        assemble(paste ? "c" : "b", [vintageimprovements.vacuumizing(incomplete, [incomplete, material])])
    }

    /**
     * @param {OutputItem_} result
     * @param {InputItem_} ingr1
     * @param {InputItem_} ingr2
     * @param {InputItem_} ingr3
     * @param {InputItem_} ingr4
     */
    function craft_shaped(result, ingr1, ingr2, ingr3, ingr4) {
        kubejs
            .shaped(result, ["ADA", "CBC", "ACA"], {
                A: ingr1,
                B: ingr2,
                C: ingr3,
                D: ingr4
            })
            .id(`${result}_shaped`)
    }

    let cellTiers = [
        {
            tier: "1k",
            output: i1k,
            prev: "ae2:certus_quartz_crystal",
            paste: "createdelight:redstone_paste",
            processor: "ae2:logic_processor",
            glassTag: "#createdelight:quartz_glass",
            mechanicalGlass: null,
            material: "#forge:dusts/redstone",
            removeId: "ae2:network/cells/item_storage_components_cell_1k_part"
        },
        {
            tier: "4k",
            output: i4k,
            prev: i1k,
            paste: "createdelight:redstone_paste",
            processor: "ae2:calculation_processor",
            glassTag: "#createdelight:quartz_glass",
            mechanicalGlass: "ae2:quartz_glass",
            material: "#forge:dusts/redstone",
            removeId: "ae2:network/cells/item_storage_components_cell_4k_part"
        },
        {
            tier: "16k",
            output: i16k,
            prev: i4k,
            paste: "createdelight:glowstone_paste",
            processor: "ae2:calculation_processor",
            glassTag: "#createdelight:quartz_glass",
            mechanicalGlass: "ae2:quartz_glass",
            material: "#forge:dusts/glowstone",
            removeId: "ae2:network/cells/item_storage_components_cell_16k_part"
        },
        {
            tier: "64k",
            output: i64k,
            prev: i16k,
            paste: "createdelight:glowstone_paste",
            processor: "ae2:calculation_processor",
            glassTag: "#createdelight:quartz_glass",
            mechanicalGlass: "ae2:quartz_glass",
            material: "#forge:dusts/glowstone",
            removeId: "ae2:network/cells/item_storage_components_cell_64k_part"
        },
        {
            tier: "256k",
            output: i256k,
            prev: i64k,
            paste: "createdelight:sky_stone_paste",
            processor: "ae2:calculation_processor",
            glassTag: "#createdelight:quartz_glass",
            mechanicalGlass: "ae2:quartz_glass",
            material: "ae2:sky_dust",
            removeId: "ae2:network/cells/item_storage_components_cell_256k_part"
        },
        {
            tier: "1m",
            output: i1m,
            prev: i256k,
            paste: "createdelight:sky_stone_paste",
            processor: "megacells:accumulation_processor",
            glassTag: "#createdelight:quartz_vibrant_glass",
            mechanicalGlass: "ae2:quartz_vibrant_glass",
            material: "ae2:sky_dust",
            removeId: "megacells:cells/cell_component_1m"
        },
        {
            tier: "4m",
            output: i4m,
            prev: i1m,
            paste: null,
            processor: "megacells:accumulation_processor",
            glassTag: "#createdelight:quartz_vibrant_glass",
            mechanicalGlass: "ae2:quartz_vibrant_glass",
            material: "#forge:dusts/ender_pearl",
            removeId: "megacells:cells/cell_component_4m"
        },
        {
            tier: "16m",
            output: i16m,
            prev: i4m,
            paste: null,
            processor: "megacells:accumulation_processor",
            glassTag: "#createdelight:quartz_vibrant_glass",
            mechanicalGlass: "ae2:quartz_vibrant_glass",
            material: "#forge:dusts/ender_pearl",
            removeId: "megacells:cells/cell_component_16m"
        },
        {
            tier: "64m",
            output: i64m,
            prev: i16m,
            paste: null,
            processor: "megacells:accumulation_processor",
            glassTag: "#createdelight:quartz_vibrant_glass",
            mechanicalGlass: "ae2:quartz_vibrant_glass",
            material: "ae2:matter_ball",
            removeId: "megacells:cells/cell_component_64m"
        },
        {
            tier: "256m",
            output: i256m,
            prev: i64m,
            paste: null,
            processor: "megacells:accumulation_processor",
            glassTag: "#createdelight:quartz_vibrant_glass",
            mechanicalGlass: "ae2:quartz_vibrant_glass",
            material: "ae2:matter_ball",
            removeId: "megacells:cells/cell_component_256m"
        }
    ]

    // 有序合成
    cellTiers.forEach(t => {
        craft_shaped(t.output, t.prev, t.glassTag, t.material, t.processor)
    })

    // 序列组装
    cellTiers.forEach(t => {
        assemble_cell_component(t.prev, t.output, t.paste, t.prev, t.processor, t.glassTag, t.material)
    })

    // 存储组件动力合成
    cellTiers.forEach(t => {
        if (t.tier === "1k") {
            create
                .mechanical_crafting(t.output, ["ABA", "BCB", "ABA"], {
                    A: t.material,
                    B: "#forge:gems/certus_quartz",
                    C: t.processor
                })
                .id("createdelight:mechanical_crafting_1k")
            return
        }
        create
            .mechanical_crafting(t.output, ["ABA", "CDC", "ACA"], {
                A: t.material,
                B: t.processor,
                C: t.prev,
                D: t.mechanicalGlass
            })
            .id("createdelight:mechanical_crafting_" + t.tier)
    })

    remove_recipes_id(
        event,
        cellTiers.map(t => t.removeId)
    )
})
