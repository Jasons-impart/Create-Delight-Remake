function registerCreateStoneAndQuartz(e) {
    const { create, minecraft } = e.recipes
    // 闪长岩合成配方优化
    create.mixing(
        'minecraft:diorite',
        [
            '#forge:cobblestone/normal',
            'minecraft:quartz'
        ]
    ).id("createdelight:mixing/diorite")
    // 方解石压块塑形配方
    create.compacting(
        'minecraft:calcite',
        [
            'minecraft:flint',
            'minecraft:bone_block',
            Fluid.of('minecraft:lava', 100)
        ]
    ).id("createdelight:compacting/calcite")
    // 早期 纸板低效率合成配方
    create.compacting(
        'create:cardboard',
        [
            '3x minecraft:paper',
        ]
    ).id("createdelight:compacting/cardboard")
    // 新增配方：粗锌块烧成锌块
    minecraft.blasting("create:zinc_block", "create:raw_zinc_block")
    minecraft.smelting("create:zinc_block", "create:raw_zinc_block")
    // 黄铜机械手
    e.replaceInput({ id: "create:crafting/kinetics/deployer" }, "create:electron_tube", "#forge:spring/between_500_2_1000")
    // 新增配方：玫瑰石英
    e.shapeless("create:rose_quartz", [
        "4x redstone",
        "quartz"
    ])
    // 玫瑰石英
    create.sandpaper_polishing(
        'create:polished_rose_quartz',
        'create:rose_quartz'
    ).id("createdelight:sandpaper_polishing/rose_quartz")
    // 动力锯切割：平滑玫瑰石英
    create.cutting(
        "create:polished_rose_quartz",
        "create:rose_quartz"
    ).id("createdelight:cutting/polished_rose_quartz")
    // 解决玫瑰石英配方冲突
    e.remove({ type: 'minecraft:stonecutting', output: 'create:rose_quartz_block', input: 'create:rose_quartz' })
    e.remove({ type: 'minecraft:stonecutting', output: 'create:rose_quartz_tiles', input: 'create:polished_rose_quartz' })
    e.remove({ type: 'minecraft:stonecutting', output: 'create:small_rose_quartz_tiles', input: 'create:polished_rose_quartz' })
    // 玫瑰石英块/砖
    e.shaped('8x create:rose_quartz_block', [
        'AA',
        'AA'
    ], {
        A: 'create:rose_quartz'
    }).id('createdelight:crafting/rose_quartz_block')

    e.shaped('8x create:rose_quartz_tiles', [
        'AA',
        'AA'
    ], {
        A: 'create:polished_rose_quartz'
    }).id('createdelight:crafting/rose_quartz_tiles')
    // 动力锯切割：磨制紫水晶
    create.cutting(
        'createutilities:polished_amethyst',
        'minecraft:amethyst_shard'
    ).id("createdelight:cutting/polished_amethyst")
}

function registerCreatePulpStoneAndSponge(e) {
    const { create } = e.recipes
    create.mixing(
        "create:pulp",
        Fluid.of("createdelight:paper_pulp", 50))
        .heated()
        .id("createdelight:mixing/pulp")
    let stone_milling = [
        ['minecraft:cobbled_deepslate', 'minecraft:deepslate'],
        ['minecraft:cobblestone', 'minecraft:stone'],
    ]
    stone_milling.forEach(stone => {
        create.milling(
            stone[0],
            stone[1]
        ).id(`createdelight:milling/${stone[1].split(":")[1]}_to_${stone[0].split(":")[1]}`)
    })
    create.cutting(
        "2x ratatouille:sausage_casing",
        "minecraft:slime_ball"
    ).id("createdelight:cutting/sausage")

    // 海绵压块塑形配方
    create.compacting(
        '2x minecraft:sponge',
        [
            'minecraft:sponge',
            '4x alexscaves:ping_pong_sponge',
            Fluid.of("minecraft:water",50),
        ]
    )
    .heated()
    .id("createdelight:compacting/sponge")
}
