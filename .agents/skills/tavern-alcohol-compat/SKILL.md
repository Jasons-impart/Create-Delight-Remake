---
name: tavern-alcohol-compat
description: 适配 Create-Delight Remake 酒类到森罗酒馆雪克杯、酒桶酿造与陈酿，或接入酒瓶装排液、管道和龙头。用于核对成品来源与品质、复用 CGT 已有酒液，以及验证实际投料和出料。
---

# 森罗酒馆酒类适配

先按玩家要做的操作选择下列入口，可以组合。核对成品物品 ID、整合包实际生效的来源和配方条件。批量适配时先确定纳入范围，再逐款核对。

## 接入雪克杯

1. 成品能从正常来源获得铁品质且已有返容器方式时，在[森罗标签脚本](../../../kubejs/server_scripts/mods/kaleidoscope_tavern/tags.js)加入对应的 `kaleidoscope_tavern:cocktail_ingredient_<颜色>`，确认该组由 `cocktail_ingredient` 总标签引用。Core 读取实际投入的基酒物品栈，要求 QF 铁品质及以上。原版药水沿用森罗规则。
2. 铁品质不可达时，检查物品能否承载 QF 品质及生产设备是否传递品质，再补实际缺口。黄油啤酒和迷人血玛丽在原锅具直接出成品，品质在该工序结算。
3. 成功投料缺少预期余物时，按优先级查森罗原生容器处理、物品的 crafting remainder、`ItemFluidContainers` 已有映射。需要补血玛丽一类锅具产物时，也核对原配方的装瓶容器字段。实现细节见 [Core 品质机制](../../../CDC-mod-src/docs/dev-knowledge/quality-food.md)。
4. `e.recipes.kaleidoscope_tavern.shaker` 的三份原料按 Forge `Ingredient` 无序匹配。指定基酒用物品 ID，允许同色替换用颜色标签，重复份数各写一项。按实际标签成员核对相同三份投入是否能匹配不同成品。可用普通品质的非酒精辅料加入 `createdelight:tavern_shaker_mixers`，由总标签引用并核对瓶器返还。四款经典特调见[世界名酒配方](../../../kubejs/server_scripts/mods/kaleidoscope_world_liquor/recipes.js)。

## 迁入酒桶生产

- 复用 `e.recipes.kaleidoscope_tavern.barrel` 和 `createdelight:tavern_fermented_drinks`，保留外部成品 ID 和饮用效果。确定原料、基液、酵母、产量和瓶器。替换旧生产时按实际配方 ID 处理旧途径。
- 原料可直接入桶时沿用直接酿造方式。需要保留原设备工序时，用酒醪承接该工序并核对品质传递。直接入桶和酒醪两种实例见[酒桶生产方案](../../../docs/plan/kaleidoscope-tavern-alcohol-integration-plan.md)。

## 接入瓶液与出料

1. **新增流体前，先按成品物品查当前版本的 Create Gears and Tavern（CGT）饮品目录。** CGT 动态注册酒液。用 `CGTDrinkCatalog.byItem` 查 `drinkId`，再从 `CGTFluids` 条目的 `source()` 取实际 Forge 注册 ID。命中时复用该酒液和已有的转换、装排液能力。[森罗果酿接入脚本](../../../kubejs/startup_scripts/features/alcohol/04_alcohol_fluid_containers.js)演示了注册完成后按物品查询，也覆盖重名时的流体路径。
2. CGT 没有对应酒液时，再查原模组及整合包已有的成品酒液。已有酒液可在[酒类统一清单](../../../kubejs/startup_scripts/features/alcohol/01_alcohol_drinks.js)复用流体 ID，按需登记物品、单瓶容量和空容器。确实缺少成品酒液时才按现有方式在 `createdelight:` 下注册。固定酒瓶能力和[装排液 helper](../../../kubejs/server_scripts/features/alcohol/recipes.js)补齐现有能力或配方的缺口。
3. 接入管道或龙头时，沿用酒桶成品罐的现有出料方式，核对单瓶容量、空容器及品质传递。见[酒桶出料方案](../../../docs/plan/kaleidoscope-tavern-external-fluid-output-plan.md)。

## 验证与交付

- 批量适配逐款核对物品 ID、来源和颜色组。雪克杯用正常生产得到的酒覆盖低品质拒收、铁品质投料、成功返容器和对应特调匹配。涉及新旧基酒混投时一并验证。
- 按实际改动核对酿造、陈酿和出料。涉及瓶液时测装瓶、排液和品质往返，覆盖改到的龙头整瓶取酒或管道按毫升排液。涉及注册或启动脚本时完整重启，涉及 JEI 显示时在客户端核对。
- 涉及 Core 改动时，先核对测试实例实际加载的 JAR 与本次构建一致，交付按 [cdc-bump](../cdc-bump/SKILL.md) 同步子模块和 Packwiz 产物。
