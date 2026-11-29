# hotai badiff 逐文件明细

本文逐个记录 `hotai/**/*.badiff` 的补丁内容。已还原条目基于当前 `mods/*.jar` 中的目标 class、`hotai` 对 class 的 ASM 归一化方式、以及补丁后 class 的反编译 diff；静态 JAR 未找到目标 class 时还需结合启动日志判断 `hotai` 是否动态创建该类。

代码块是“等价改动摘要”，不是完整反编译源码。它们用于表达字段、方法、条件和注册项的变化，避免把第三方模组源码整段复制进仓库。

`HOTAI_STATUS` 区块由 `scripts/update-hotai-docs.ps1` 维护，区分静态 JAR 命中、启动日志确认的动态创建和未确认项；方法级语义、历史提交依据和迁移建议仍写在人工维护区。

## 当前生效性核查（2026-07-29）

核查方法：逐个读取当前 `hotai/**/*.badiff`，扫描当前 `mods/*.jar` 中的同名目标 class，并核对 `logs/latest.log` 的 `Patched class:` 记录。Forge ModLauncher 会为不存在原始字节码、但被转换器声明为目标的类创建空 `ClassNode`；`hotai` 可对其应用 `.badiff` 并动态创建完整类，因此静态 JAR 未命中不是失效结论。

| 对应模组 | 当前 JAR / 状态 | 补丁结果 | 结论 |
|---|---|---|---|
| hotai | `mods/hotai-1.0.jar` 存在 | 补丁加载器存在。 | `hotai` 本体可用。 |
| Create | `create-1.20.1-6.0.8.jar` | 4/4 可应用：`FluidManipulationBehaviour`、`FluidDrainingBehaviour`、`ItemDrainCategory`、`CTSpriteShifter`。 | 当前可生效。 |
| Create Liquid Fuel | `createliquidfuel-2.1.1-1.20.1.jar` | 2/2 可应用：`BurnerStomachHandler`、`MixinBlazeBurnerTileEntity`。 | 当前可生效。 |
| Create Addition | `createaddition-1.20.1-1.3.3.jar` | 11/14 静态命中；`SuperconductingConnectorBlock` 与 `SuperconductingConnectorBlockEntity` 已在当前启动日志确认由 `hotai` 动态创建；`SuperconductingConnectorBlockEntity$1` 尚未在本次启动日志出现。 | 超导连接器实现类不在上游 JAR 中，而由对应 `.badiff` 创建；匿名内部类可能按需加载，需在实际使用超导连接器时继续核对日志。 |
| Vintage Improvements | `vintageimprovements-1.20.1-0.3.7.8.jar` | 2/2 目标 class 命中：`VintagePonderScene`、`VintagePonderTag`。 | 当前 JAR 可匹配。 |
| TACZ | `tacz-1.20.1-1.1.8-hotfix.jar` | 1/1 可应用：`ModCreativeTabs`。 | 已按 1.1.8 重建并完成客户端页签回归。 |
| TACZ-addon | `taczaddon-1.20.1-1.1.8-hotfix2-for-new-soph.jar` | 1/1 可应用：`ShoulderSurfingCompatInner`。 | 已按 Shoulder Surfing 5.0.7 API 重建，已完成开镜回归。 |
| Neapolitan | `neapolitan-1.20.1-5.1.0.jar` | 1/1 可应用：`Neapolitan`。 | 当前可生效。 |
| Better Compatibility Checker | `BetterCompatibilityChecker-3.0.1-build.58+mc1.20.jar` | 1/1 可应用：`ServerStatusPingerMixin`。 | 当前可生效。 |
| IAF Dragon Fix | `iafdragonfix-2.0.5.jar` | `DragonDenPiece.class` 的 `.badiff` 已针对 2.0.5 重新生成并离线重放、JVM 链接验证通过；2.0.0 的旧补丁已作废。 | 配套禁止群系标签由 KubeJS 数据包提供；尚待游戏内确认 Hotai 启动日志出现 `Patched class` 及新区块结构分布。 |
| Quality Food | `quality_food-1.20.1-2.3.3-all.jar` | 1/1 目标 class 命中：`BlockMixin`。 | 当前 JAR 可匹配。 |
| Create New Age | `create-new-age-1.2.0+forge-mc1.20.1.jar` | 1/1 可应用：旧 `org/antarcticgardens/newage/CreateNewAgePonders` 补丁已替换为当前路径 `org/antarcticgardens/cna/content/ponders/CNAPonders`。 | 当前可生效；补丁继续实现提交 `e11d47f206c1e9cb28bdf506698c824586f9b00c`（`删除cna中无用的ponder (#649)`）的意图，移除 heating、heater、reactor、wires 场景与对应标签。 |

总计：当前 26 个 `.badiff` 中 23 个静态 JAR 命中，2 个由当前启动日志确认动态创建，1 个尚未在当前启动日志确认。三个静态未命中项均属于 Create Addition 超导连接器实现类，不应仅因 JAR 扫描未命中而删除。Create New Age 旧路径补丁已完成迁移。

<!-- HOTAI_STATUS:BEGIN -->
> 本区块由 `scripts/update-hotai-docs.ps1` 生成。修改 `hotai/**/*.badiff` 后运行该脚本；人工解释写在区块外。

当前扫描到 66 个 `.badiff`；静态 JAR 命中 61 个，静态未命中但已由当前启动日志确认动态创建 4 个，尚未由当前启动日志确认 1 个。

| 模组/领域 | 补丁文件 | 目标 class | 静态 JAR / 运行时状态 |
|---|---|---|---|
| Unknown | `hotai/com/buuz135/functionalstorage/world/EnderSavedData.badiff` | `com/buuz135/functionalstorage/world/EnderSavedData` | 静态命中 `functionalstorage-1.20.1-1.2.14.jar` |
| ExtendedAE Plus | `hotai/com/extendedae_plus/ae/wireless/LabelLink.badiff` | `com/extendedae_plus/ae/wireless/LabelLink` | 静态命中 `extendedae_plus-1.5.5.jar` |
| ExtendedAE Plus | `hotai/com/extendedae_plus/ae/wireless/WirelessSlaveLink.badiff` | `com/extendedae_plus/ae/wireless/WirelessSlaveLink` | 静态命中 `extendedae_plus-1.5.5.jar` |
| ExtendedAE Plus | `hotai/com/extendedae_plus/content/wireless/LabeledWirelessTransceiverBlockEntity.badiff` | `com/extendedae_plus/content/wireless/LabeledWirelessTransceiverBlockEntity` | 静态命中 `extendedae_plus-1.5.5.jar` |
| Create Liquid Fuel | `hotai/com/forsteri/createliquidfuel/core/BurnerStomachHandler.badiff` | `com/forsteri/createliquidfuel/core/BurnerStomachHandler` | 静态命中 `createliquidfuel-2.1.1-1.20.1.jar` |
| Create Liquid Fuel | `hotai/com/forsteri/createliquidfuel/mixin/MixinBlazeBurnerTileEntity.badiff` | `com/forsteri/createliquidfuel/mixin/MixinBlazeBurnerTileEntity` | 静态命中 `createliquidfuel-2.1.1-1.20.1.jar` |
| Alex's Mobs | `hotai/com/github/alexthe666/alexsmobs/entity/EntityBaldEagle.badiff` | `com/github/alexthe666/alexsmobs/entity/EntityBaldEagle` | 静态命中 `alexsmobs-1.22.9.jar` |
| Alex's Mobs | `hotai/com/github/alexthe666/alexsmobs/entity/EntityWarpedToad.badiff` | `com/github/alexthe666/alexsmobs/entity/EntityWarpedToad` | 静态命中 `alexsmobs-1.22.9.jar` |
| Ice and Fire | `hotai/com/github/alexthe666/iceandfire/block/BlockElementalFlower.badiff` | `com/github/alexthe666/iceandfire/block/BlockElementalFlower` | 静态命中 `iceandfire-2.1.13-1.20.1-beta-5.jar` |
| IAF Dragon Fix | `hotai/com/iafdragonfix/structure/DragonDenPiece.badiff` | `com/iafdragonfix/structure/DragonDenPiece` | 静态命中 `iafdragonfix-2.0.5.jar` |
| Unknown | `hotai/com/inolia_zaicek/more_mod_tetra/Modular/ModularMMTBow.badiff` | `com/inolia_zaicek/more_mod_tetra/Modular/ModularMMTBow` | 静态命中 `more_mod_tetra-2.4.15-all.jar` |
| Unknown | `hotai/com/inolia_zaicek/more_mod_tetra/Modular/ModularWhiteContainer.badiff` | `com/inolia_zaicek/more_mod_tetra/Modular/ModularWhiteContainer` | 静态命中 `more_mod_tetra-2.4.15-all.jar` |
| Unknown | `hotai/com/loliball/appliedcreate/p2p/StressP2PTunnelPart.badiff` | `com/loliball/appliedcreate/p2p/StressP2PTunnelPart` | 静态命中 `appliedcreate-1.20.1-1.1.6.jar` |
| LDLib | `hotai/com/lowdragmc/lowdraglib/gui/modular/CDDistinctDataSlot.badiff` | `com/lowdragmc/lowdraglib/gui/modular/CDDistinctDataSlot` | 运行时已确认动态创建（静态 JAR 无此 class） |
| LDLib | `hotai/com/lowdragmc/lowdraglib/gui/modular/ModularUIContainer.badiff` | `com/lowdragmc/lowdraglib/gui/modular/ModularUIContainer` | 静态命中 `ldlib-forge-1.20.1-1.0.50.jar` |
| LDLib | `hotai/com/lowdragmc/lowdraglib/gui/widget/SlotWidget.badiff` | `com/lowdragmc/lowdraglib/gui/widget/SlotWidget` | 静态命中 `ldlib-forge-1.20.1-1.0.50.jar` |
| LDLib | `hotai/com/lowdragmc/lowdraglib/misc/ItemStackTransfer.badiff` | `com/lowdragmc/lowdraglib/misc/ItemStackTransfer` | 静态命中 `ldlib-forge-1.20.1-1.0.50.jar` |
| LDLib | `hotai/com/lowdragmc/lowdraglib/side/item/forge/ItemTransferHelperImpl.badiff` | `com/lowdragmc/lowdraglib/side/item/forge/ItemTransferHelperImpl` | 静态命中 `ldlib-forge-1.20.1-1.0.50.jar` |
| LDLib | `hotai/com/lowdragmc/lowdraglib/side/item/ItemTransferHelper.badiff` | `com/lowdragmc/lowdraglib/side/item/ItemTransferHelper` | 静态命中 `ldlib-forge-1.20.1-1.0.50.jar` |
| Unknown | `hotai/com/lowdragmc/mbd2/api/recipe/RecipeLogic.badiff` | `com/lowdragmc/mbd2/api/recipe/RecipeLogic` | 静态命中 `multiblocked2-1.20.1-1.0.38.a.jar` |
| TACZ-addon | `hotai/com/mafuyu404/taczaddon/compat/ShoulderSurfingCompatInner.badiff` | `com/mafuyu404/taczaddon/compat/ShoulderSurfingCompatInner` | 静态命中 `taczaddon.jar` |
| Refurbished Furniture | `hotai/com/mrcrayfish/furniture/refurbished/blockentity/ProcessingContainerBlockEntity.badiff` | `com/mrcrayfish/furniture/refurbished/blockentity/ProcessingContainerBlockEntity` | 静态命中 `refurbished_furniture-forge-1.20.1-1.0.20.jar` |
| Create Addition | `hotai/com/mrh0/createaddition/blocks/connector/ConnectorType.badiff` | `com/mrh0/createaddition/blocks/connector/ConnectorType` | 静态命中 `createaddition-1.20.1-1.3.3.jar` |
| Create Addition | `hotai/com/mrh0/createaddition/blocks/connector/SuperconductingConnectorBlock.badiff` | `com/mrh0/createaddition/blocks/connector/SuperconductingConnectorBlock` | 运行时已确认动态创建（静态 JAR 无此 class） |
| Create Addition | `hotai/com/mrh0/createaddition/blocks/connector/SuperconductingConnectorBlockEntity.badiff` | `com/mrh0/createaddition/blocks/connector/SuperconductingConnectorBlockEntity` | 运行时已确认动态创建（静态 JAR 无此 class） |
| Create Addition | `hotai/com/mrh0/createaddition/blocks/connector/SuperconductingConnectorBlockEntity$1.badiff` | `com/mrh0/createaddition/blocks/connector/SuperconductingConnectorBlockEntity$1` | 静态 JAR 无此 class；当前启动日志未确认（可能按需加载） |
| Create Addition | `hotai/com/mrh0/createaddition/energy/IWireNode.badiff` | `com/mrh0/createaddition/energy/IWireNode` | 静态命中 `createaddition-1.20.1-1.3.3.jar` |
| Create Addition | `hotai/com/mrh0/createaddition/energy/network/EnergyNetwork.badiff` | `com/mrh0/createaddition/energy/network/EnergyNetwork` | 静态命中 `createaddition-1.20.1-1.3.3.jar` |
| Create Addition | `hotai/com/mrh0/createaddition/energy/WireConnectResult.badiff` | `com/mrh0/createaddition/energy/WireConnectResult` | 静态命中 `createaddition-1.20.1-1.3.3.jar` |
| Create Addition | `hotai/com/mrh0/createaddition/energy/WireType.badiff` | `com/mrh0/createaddition/energy/WireType` | 静态命中 `createaddition-1.20.1-1.3.3.jar` |
| Create Addition | `hotai/com/mrh0/createaddition/index/CABlockEntities.badiff` | `com/mrh0/createaddition/index/CABlockEntities` | 静态命中 `createaddition-1.20.1-1.3.3.jar` |
| Create Addition | `hotai/com/mrh0/createaddition/index/CABlocks.badiff` | `com/mrh0/createaddition/index/CABlocks` | 静态命中 `createaddition-1.20.1-1.3.3.jar` |
| Create Addition | `hotai/com/mrh0/createaddition/index/CAItems.badiff` | `com/mrh0/createaddition/index/CAItems` | 静态命中 `createaddition-1.20.1-1.3.3.jar` |
| Create Addition | `hotai/com/mrh0/createaddition/index/CAPonders.badiff` | `com/mrh0/createaddition/index/CAPonders` | 静态命中 `createaddition-1.20.1-1.3.3.jar` |
| Vintage Improvements | `hotai/com/negodya1/vintageimprovements/content/kinetics/vibration/VibratingTableBlockEntity.badiff` | `com/negodya1/vintageimprovements/content/kinetics/vibration/VibratingTableBlockEntity` | 静态命中 `vintageimprovements-1.20.1-0.3.7.8.jar` |
| Vintage Improvements | `hotai/com/negodya1/vintageimprovements/infrastructure/ponder/VintagePonderScene.badiff` | `com/negodya1/vintageimprovements/infrastructure/ponder/VintagePonderScene` | 静态命中 `vintageimprovements-1.20.1-0.3.7.8.jar` |
| Vintage Improvements | `hotai/com/negodya1/vintageimprovements/infrastructure/ponder/VintagePonderTag.badiff` | `com/negodya1/vintageimprovements/infrastructure/ponder/VintagePonderTag` | 静态命中 `vintageimprovements-1.20.1-0.3.7.8.jar` |
| Unknown | `hotai/com/pyzpre/createbitterballen/block/mechanicalfryer/MechanicalFryerEntity.badiff` | `com/pyzpre/createbitterballen/block/mechanicalfryer/MechanicalFryerEntity` | 静态命中 `createbicbit-forge-1.20.1-1.0.2B.jar` |
| Bakeries | `hotai/com/renyigesai/bakeries/recipe/DoughCraftingRecipe.badiff` | `com/renyigesai/bakeries/recipe/DoughCraftingRecipe` | 静态命中 `bakeries-1.20.1-forge-1.2.5.jar` |
| Create | `hotai/com/simibubi/create/compat/jei/category/ItemDrainCategory.badiff` | `com/simibubi/create/compat/jei/category/ItemDrainCategory` | 静态命中 `create-1.20.1-6.0.8.jar` |
| Create | `hotai/com/simibubi/create/content/fluids/transfer/FluidDrainingBehaviour.badiff` | `com/simibubi/create/content/fluids/transfer/FluidDrainingBehaviour` | 静态命中 `create-1.20.1-6.0.8.jar` |
| Create | `hotai/com/simibubi/create/content/fluids/transfer/FluidManipulationBehaviour.badiff` | `com/simibubi/create/content/fluids/transfer/FluidManipulationBehaviour` | 静态命中 `create-1.20.1-6.0.8.jar` |
| Create | `hotai/com/simibubi/create/content/kinetics/crafter/RecipeGridHandler.badiff` | `com/simibubi/create/content/kinetics/crafter/RecipeGridHandler` | 静态命中 `create-1.20.1-6.0.8.jar` |
| Create | `hotai/com/simibubi/create/foundation/block/connected/CTSpriteShifter.badiff` | `com/simibubi/create/foundation/block/connected/CTSpriteShifter` | 静态命中 `create-1.20.1-6.0.8.jar` |
| TACZ | `hotai/com/tacz/guns/init/ModCreativeTabs.badiff` | `com/tacz/guns/init/ModCreativeTabs` | 静态命中 `tacz-1.20.1-1.1.8-hotfix.jar` |
| Neapolitan | `hotai/com/teamabnormals/neapolitan/core/Neapolitan.badiff` | `com/teamabnormals/neapolitan/core/Neapolitan` | 静态命中 `neapolitan-1.20.1-5.1.0.jar` |
| Unknown | `hotai/com/teamtea/eclipticseasons/common/core/snow/WeatherStatusKeeper.badiff` | `com/teamtea/eclipticseasons/common/core/snow/WeatherStatusKeeper` | 静态命中 `EclipticSeasons-1.20.1-forge-0.13.8.1-all.jar` |
| FluidLogistics | `hotai/com/yision/fluidlogistics/content/processing/copperBasin/CopperBasinBlockEntity.badiff` | `com/yision/fluidlogistics/content/processing/copperBasin/CopperBasinBlockEntity` | 静态命中 `fluidlogistics-1.2.7.jar` |
| Quality Food | `hotai/de/cadentem/quality_food/capability/BlockData.badiff` | `de/cadentem/quality_food/capability/BlockData` | 静态命中 `quality_food-1.20.1-2.4.3-all.jar` |
| Quality Food | `hotai/de/cadentem/quality_food/capability/LevelData.badiff` | `de/cadentem/quality_food/capability/LevelData` | 静态命中 `quality_food-1.20.1-2.4.3-all.jar` |
| Quality Food | `hotai/de/cadentem/quality_food/mixin/BlockMixin.badiff` | `de/cadentem/quality_food/mixin/BlockMixin` | 静态命中 `quality_food-1.20.1-2.4.3-all.jar` |
| Quality Food | `hotai/de/cadentem/quality_food/mixin/create/BasinRecipeMixin.badiff` | `de/cadentem/quality_food/mixin/create/BasinRecipeMixin` | 静态命中 `quality_food-1.20.1-2.4.3-all.jar` |
| Unknown | `hotai/dev/latvian/mods/kubejs/util/Lazy.badiff` | `dev/latvian/mods/kubejs/util/Lazy` | 静态命中 `kubejs-forge-2001.6.5-build.16.jar` |
| Better Compatibility Checker | `hotai/dev/wuffs/bcc/mixins/ServerStatusPingerMixin.badiff` | `dev/wuffs/bcc/mixins/ServerStatusPingerMixin` | 静态命中 `BetterCompatibilityChecker-3.0.1-build.58+mc1.20.jar` |
| Create Delight Core | `hotai/io/github/jasonsimpart/createdelightcore/CDConfig.badiff` | `io/github/jasonsimpart/createdelightcore/CDConfig` | 静态命中 `Create-Delight-Core-1.20.1-dev.jar` |
| Create Delight Core | `hotai/io/github/jasonsimpart/createdelightcore/compat/createenchantmentindustry/TetraScrollPrinterCompat$TetraScrollPrintingBehaviour.badiff` | `io/github/jasonsimpart/createdelightcore/compat/createenchantmentindustry/TetraScrollPrinterCompat$TetraScrollPrintingBehaviour` | 静态命中 `Create-Delight-Core-1.20.1-dev.jar` |
| Create Delight Core | `hotai/io/github/jasonsimpart/createdelightcore/mixin/create/BasinRecipeMixin.badiff` | `io/github/jasonsimpart/createdelightcore/mixin/create/BasinRecipeMixin` | 静态命中 `Create-Delight-Core-1.20.1-dev.jar` |
| Create Delight Core | `hotai/io/github/jasonsimpart/createdelightcore/mixin/Minecraft/OEITagMirrorMixin.badiff` | `io/github/jasonsimpart/createdelightcore/mixin/Minecraft/OEITagMirrorMixin` | 静态命中 `Create-Delight-Core-1.20.1-dev.jar` |
| Create Delight Core | `hotai/io/github/jasonsimpart/createdelightcore/mixin/quality_food/QualityFoodMixin.badiff` | `io/github/jasonsimpart/createdelightcore/mixin/quality_food/QualityFoodMixin` | 静态命中 `Create-Delight-Core-1.20.1-dev.jar` |
| Create Delight Core | `hotai/io/github/jasonsimpart/createdelightcore/mixin/refurbished_furniture/FryingPanBlockEntityMixin.badiff` | `io/github/jasonsimpart/createdelightcore/mixin/refurbished_furniture/FryingPanBlockEntityMixin` | 静态命中 `Create-Delight-Core-1.20.1-dev.jar` |
| Unknown | `hotai/net/yiran/rebalancing/core/mixins/AttributeHelperMixin.badiff` | `net/yiran/rebalancing/core/mixins/AttributeHelperMixin` | 运行时已确认动态创建（静态 JAR 无此 class） |
| Create New Age | `hotai/org/antarcticgardens/cna/content/ponders/CNAPonders.badiff` | `org/antarcticgardens/cna/content/ponders/CNAPonders` | 静态命中 `create-new-age-1.2.0+forge-mc1.20.1.jar` |
| Unknown | `hotai/org/forsteri/ratatouille/content/demolder/MechanicalDemolderBlockEntity.badiff` | `org/forsteri/ratatouille/content/demolder/MechanicalDemolderBlockEntity` | 静态命中 `create_ratatouille-1.20.1-1.3.8.jar` |
| Unknown | `hotai/org/forsteri/ratatouille/content/frozen_block/FrozenBlockEntity.badiff` | `org/forsteri/ratatouille/content/frozen_block/FrozenBlockEntity` | 静态命中 `create_ratatouille-1.20.1-1.3.8.jar` |
| Unknown | `hotai/org/forsteri/ratatouille/content/squeeze_basin/SqueezeBasinBlockEntity.badiff` | `org/forsteri/ratatouille/content/squeeze_basin/SqueezeBasinBlockEntity` | 静态命中 `create_ratatouille-1.20.1-1.3.8.jar` |
| Unknown | `hotai/org/violetmoon/quark/content/automation/block/be/CrafterBlockEntity.badiff` | `org/violetmoon/quark/content/automation/block/be/CrafterBlockEntity` | 静态命中 `Quark-4.0-462.jar` |
<!-- HOTAI_STATUS:END -->

## 代码化改动索引

### CDC 难度 HUD 配置

目标：`io/github/jasonsimpart/createdelightcore/CDConfig.badiff`，绑定 CDC `2.2.16j` 的 `Create-Delight-Core-1.20.1-dev.jar`（SHA-256 `de9e0ddad0b13bc34a9f1a7caaa79256d4403af9af0488e9dcef15e5800d9e36`）；不替换冻结的 CDC JAR，也不改变子模块指针。

在 `CDConfig.<clinit>` 的原有 `BUILDER.build()` 前定义一个布尔项，并增加客户端读取入口，等价逻辑如下：

```java
private static final ForgeConfigSpec.BooleanValue SHOW_DIFFICULTY_HUD = BUILDER
    .comment("Show the difficulty HUD on the left side of the screen. Changes take effect immediately.")
    .translation("createdelightcore.config.showDifficultyHud")
    .define("showDifficultyHud", true);

public static boolean isDifficultyHudVisible() {
    return SHOW_DIFFICULTY_HUD.get();
}
```

配置位于客户端本地 `config/createdelightcore-common.toml`，Configured 的 Create Delight Core 常规配置页可编辑；它不属于服务端同步配置，不改变实际难度。`kubejs/client_scripts/00_java_classes.js` 在客户端域加载 `CDConfig`，`render/render_difficulty_gui.js` 每次绘制前调用读取入口，不缓存布尔结果；Configured 保存后无需重载脚本或重启即可切换。首次安装 Hotai 补丁仍须完整重启客户端。中文与英文名称、提示位于 `kubejs/assets/createdelightcore/lang/`，旧 `config/createdelight/difficulty_hud.json` 不再读取。

补丁通过实际 Hotai 1.0 `BytecodeTransformer` 生成 `MemoryDiff`，并经实际 `DiffTransformer` 重放逐字节一致；全部方法通过 ASM `BasicVerifier`。移除新增字段、方法和静态初始化指令后，原 class 与归一化输入逐字节一致。隔离 JVM 使用真实 Forge 47.4.16 `ForgeConfigSpec` 验证默认 true、翻译键、不需世界重启、`true → false → true` 即时读取和配置重新加载，同时保留原 COMMON 配置项；客户端绘制回调已用可变开关验证隐藏/显示切换。Configured 界面点击和完整重启后的游戏回归仍待验证。

补丁 SHA-256：`dc7a7e9fb88af87eb3672dfca08f63d4761db2e4fc48d2c8216cd6c787dacaf1`。CDC 升级时必须复核或重建；若新 CDC 已提供同名配置与读取入口，应移除此补丁，避免重复定义。

### More Mod Tetra 纯白容器效果续期

目标：`com/inolia_zaicek/more_mod_tetra/Modular/ModularWhiteContainer.badiff`，适用于 `more_mod_tetra-2.4.15-all.jar`（SHA-1 `25b2afd928a4e5e067ddd66e2a79546c5f0bacea`）。

`curioTick` 的后半段为妖怪归家的 `youkaified`、`youkaifying`、`unconscious` 和铁魔法的 `true_invisibility` 共用刷新分支。上游每 400 tick 才添加持续 220 tick 的效果，与“持续给予”说明不符；熟肉 `youkaishomecoming:cooked_flesh` 对应其中的妖怪化。

```java
// curioTick：修改这一处 long 周期常量及四个效果的持续时间常量。
// before: livingEntity.level().getGameTime() % 400L == 0L
if (livingEntity.level().getGameTime() % 40L == 0L) {
    // 四个效果保留各自的模组/材料条件，持续时间由 220 改为 400。
    livingEntity.addEffect(new MobEffectInstance(effect, 400, 0));
}
```

- 四个效果采用普通效果常用的 40 tick 刷新、400 tick 持续；原普通效果分支、配置开关、材料检查和等级均不变。摘下容器后效果按剩余时间自然消失，最多保留约 20 秒；妖怪归家自身的低饥饿值取消妖怪化规则仍生效。
- 配套 `kubejs/assets/more_mod_tetra/lang/zh_cn.json` 覆盖无意识和真实隐身的 `curios_*.tooltip`，将“每10s给予……11s”的旧说明统一为普通效果的“持续给予……”格式；妖怪化与半妖怪化的上游提示已经使用该格式。
- 补丁为 705 字节，SHA-256 `f7f62e44aebc7c37e3267842326ca60c2170f9114df8fe65e8fcbb0b4dfff429`；基线由 `ClassReader → ClassNode → ClassWriter(0)` 归一化。
- 已调用本地 Hotai 1.0 的实际 `BytecodeTransformer` 生成 `MemoryDiff`，再由实际 `DiffTransformer` 离线重放；结果逐字节匹配预期 class，全部方法通过 ASM `BasicVerifier`。撤销一个刷新间隔和四个持续时间常量的改动后，完整 class 与原归一化字节逐字节一致。
- 已完成游戏内回归：效果持续无空档，摘下后正常到期。MMT 升级或上游修正该分支时重新生成或移除补丁。

### Create 流体搜索与 JEI

```java
// FluidManipulationBehaviour.badiff
for (int i = 0; i < 1024
        && !frontier.isEmpty()
        && canContinueSearch(fluid, visited, maxBlocks); i++) {
    ...
    if (currentFluid.isSame(fluid)) {
        onMatchingFluidBlockFound(visited, fluidState);
        add.accept(currentPos, entry.distance());
    }
}

protected boolean canContinueSearch(Fluid fluid, Set<BlockPos> visited, int maxBlocks) {
    return visited.size() <= maxBlocks || !canDrainInfinitely(fluid);
}

protected void onMatchingFluidBlockFound(Set<BlockPos> visited, FluidState fluidState) {
}
```

```java
// FluidDrainingBehaviour.badiff
int sourceBlocksFound;
int validationSourceBlocksFound;

// 非 LiquidBlock 流体：只把源流体当成 SOURCE，流动流体当成 FLOWING。
FluidState state = blockState.getFluidState();
if (!state.isEmpty() && emptyCollisionShape(blockState, pos)) {
    return state.isSource() ? SOURCE : FLOWING;
}

@Override
protected boolean canContinueSearch(Fluid fluid, Set<BlockPos> visited, int maxBlocks) {
    return !canDrainInfinitely(fluid) || sourceBlocksFoundFor(visited) <= maxBlocks;
}

@Override
protected void onMatchingFluidBlockFound(Set<BlockPos> visited, FluidState fluidState) {
    if (!fluidState.isSource()) return;
    if (visited == this.visited) sourceBlocksFound++;
    if (visited == this.validationVisited) validationSourceBlocksFound++;
}

// reset、revalidate、chunk 未加载、搜索完成时都清零对应计数器。
```

```java
// ItemDrainCategory.badiff
LazyOptional<?> cap = stack.getCapability(ForgeCapabilities.FLUID_HANDLER_ITEM);
if (!cap.isPresent()) continue;

ItemStack copy = stack.copy();
cap = copy.getCapability(ForgeCapabilities.FLUID_HANDLER_ITEM);
if (!cap.isPresent()) {
    Create.LOGGER.warn("Fluid handler vanished after copy: {}", stack);
    continue;
}
```

```java
// CTSpriteShifter.badiff
private static final Map<String, CTSpriteShiftEntry> ENTRY_CACHE =
    new ConcurrentHashMap<>();
```

### Create Liquid Fuel 补丁

```java
// BurnerStomachHandler.badiff
public static boolean tick(SmartBlockEntity entity) {
    if (!validBurnerOrTank(entity)) return false;
    if (tankFluidAmount <= 0) return false;
    if (fuelProperty == null) return false;
    if (tankFluidAmount < mbConsuming) {
        tankFluid.setAmount(0);
        return false;
    }
    int newBurnTime = remainingBurnTime + fuelTime;
    if (newBurnTime > BlazeBurnerBlockEntity.MAX_HEAT_CAPACITY) return false;

    setHeat(fluidSuperHeats ? SEETHING : FADING);
    setRemainingBurnTime(newBurnTime);
    tankFluid.shrink(mbConsuming);
    return true;
}

public static void tryUpdateFuel(..., ItemStack stack, ..., CallbackInfoReturnable<Boolean> cir) {
    SmartFluidTank stomach = getStomach(entity);
    if (stomach == null) {
        // 裸 return：无胃袋时交还原版固体燃料逻辑
        return;
    }

    IFluidHandlerItem handler = stack.getCapability(FLUID_HANDLER_ITEM).orElse(null);
    if (handler == null || handler.getTanks() != 1) {
        // 裸 return：无流体能力（煤炭、木炭等固体燃料）或非单罐体，还原版行为
        return;
    }
    // 以下为单罐体液体容器的内容校验：失败一律 setReturnValue(false)，不回落原版以免被当固体燃料吞掉
    FluidStack fluid = handler.getFluidInTank(0);
    if (fluid.isEmpty() || !knownFuel(fluid)
            || (!stomach.isEmpty() && !stomach.getFluid().isFluidEqual(fluid))) {
        cir.setReturnValue(false);
        return;
    }

    int space = stomach.getCapacity() - stomach.getFluidAmount();
    if (space <= 0) {
        cir.setReturnValue(false);
        return;
    }

    FluidStack available = handler.drain(min(space, fluid.getAmount()), SIMULATE);
    int accepted = stomach.fill(available, SIMULATE);
    if (accepted <= 0) {
        cir.setReturnValue(false);
        return;
    }

    if (!simulate) {
        FluidStack drained = handler.drain(accepted, EXECUTE);
        if (stomach.fill(drained, EXECUTE) <= 0) {
            cir.setReturnValue(false);
            return;
        }
        syncContainerState(stack, handler.getContainer());
    }
    cir.setReturnValue(true);
}

private static void syncContainerState(ItemStack original, ItemStack container) {
    if (container == original || container.isEmpty() || original.getItem() != container.getItem())
        return;

    original.setCount(container.getCount());
    original.setTag(container.getTag() == null ? null : container.getTag().copy());
    original.setDamageValue(container.getDamageValue());
}
```

```java
// MixinBlazeBurnerTileEntity.badiff
@Inject(
    method = "tick",
    at = @At(value = "INVOKE",
             target = "BlazeBurnerBlockEntity.updateBlockState()V",
             ordinal = 1),
    cancellable = true
)
void tick(CallbackInfo info) {
    if (BurnerStomachHandler.tick(this)) {
        info.cancel();
    }
}
```

### Create Addition 超导线缆

```java
// CAItems.badiff
public static final ItemEntry<Item> SUPERCONDUCTING_WIRE =
    REGISTRATE.item("superconducting_wire", Item::new).register();

public static final ItemEntry<WireSpool> SUPERCONDUCTING_SPOOL =
    REGISTRATE.item("superconducting_spool", WireSpool::new).register();
```

```java
// CABlocks.badiff
public static final BlockEntry<SuperconductingConnectorBlock> SUPERCONDUCTING_CONNECTOR =
    REGISTRATE.block("superconducting_connector", SuperconductingConnectorBlock::new)
        .initialProperties(SharedProperties::softMetal)
        .onRegister(MovementBehaviour.movementBehaviour(new NodeMovementBehaviour()))
        .item()
        .transform(ModelGen.customItemModel())
        .register();
```

```java
// CABlockEntities.badiff
public static final BlockEntityEntry<SuperconductingConnectorBlockEntity> SUPERCONDUCTING_CONNECTOR =
    REGISTRATE.blockEntity("superconducting_connector", SuperconductingConnectorBlockEntity::new)
        .validBlocks(CABlocks.SUPERCONDUCTING_CONNECTOR)
        .renderer(() -> ConnectorRenderer::new)
        .register();
```

```java
// ConnectorType.badiff
enum ConnectorType {
    Small("small"),
    Superconducting("superconducting"),
    Large("large");
}
```

```java
// WireType.badiff
SUPERCONDUCTING(
    4,
    Integer.MAX_VALUE,
    134, 146, 252,
    CAItems.SUPERCONDUCTING_WIRE.asStack(4),
    CAItems.SUPERCONDUCTING_SPOOL.asStack()
);

static WireType fromIndex(int index) {
    if (index == 4) return SUPERCONDUCTING;
}

static WireType fromSpool(Item item) {
    if (item == CAItems.SUPERCONDUCTING_SPOOL.get()) return SUPERCONDUCTING;
}
```

```java
// WireConnectResult.badiff
REQUIRES_SUPERCONDUCTING(
    Component.translatable("statusbar.createaddition.wire.requires_superconducting")
        .withStyle(ChatFormatting.RED)
);
```

```java
// IWireNode.badiff
boolean firstSuperconducting = wn1.getConnectorType() == ConnectorType.Superconducting;
boolean secondSuperconducting = wn2.getConnectorType() == ConnectorType.Superconducting;
if (firstSuperconducting != secondSuperconducting) {
    return WireConnectResult.INVALID;
}
if (firstSuperconducting && type != WireType.SUPERCONDUCTING) {
    return WireConnectResult.REQUIRES_SUPERCONDUCTING;
}
if (!firstSuperconducting && type == WireType.SUPERCONDUCTING) {
    return WireConnectResult.INVALID;
}
```

```java
// EnergyNetwork.badiff
private static final int MAX_BUFF = Integer.MAX_VALUE;

private int saturatedAdd(int a, int b) {
    long result = (long) a + b;
    return clampToInt(result);
}

public int getMaxBuff() {
    long calculated = (long) nodeCount * ((long) outDemand + (long) inDemand * 2L + 10L);
    return clampToNonNegativeInt(calculated);
}

public int push(int energy, boolean simulate) {
    if (energy <= 0) return 0;
    long remaining = (long) getMaxBuff() - inBuff;
    if (remaining <= 0) return 0;
    int actual = minAsInt(energy, remaining);
    if (!simulate) {
        inBuff = clampToInt((long) inBuff + actual);
        pushed = saturatedAdd(pushed, actual);
    }
    return actual;
}

public int demand(int demand) {
    inDemand = saturatedAdd(inDemand, demand);
    return demand;
}

public int pull(int energy, boolean simulate) {
    if (energy <= 0 || outBuff <= 0) return 0;
    int actual = Math.min(energy, outBuff);
    if (!simulate) {
        outBuff = Math.max(outBuff - actual, 0);
        pulled = saturatedAdd(pulled, actual);
    }
    return actual;
}
```

```java
// CAPonders.badiff
// registerTags: 不再把 CAItems.STRAW 加入 AllCreatePonderTags.FLUIDS。
// registerScenes: 不再以 CAItems.STRAW 注册 liquid_blaze_burner；
//                 AllBlocks.BLAZE_BURNER 的同名场景仍保留。
```

```java
// SuperconductingConnectorBlock*.badiff
// 上游 JAR 没有目标 class；ModLauncher 提供空 ClassNode，hotai 据此动态创建。
// 当前启动日志已确认 Block 与 BlockEntity；$1 需在实际使用时继续验证。
```

### TACZ 创造页签

```java
// ModCreativeTabs.badiff
AMMO_TAB.icon = ammo("create_armorer:slap");
ATTACHMENT_SCOPE_TAB.icon = attachment("create_armorer:scope_telephoto");
ATTACHMENT_MUZZLE_TAB.icon = attachment("create_armorer:muzzle_refit_brass_retractor");
ATTACHMENT_STOCK_TAB.icon = attachment("applied_armorer:bracelet_zenith");
ATTACHMENT_GRIP_TAB.icon = attachment("create_armorer:grip_gantry_shaft");
ATTACHMENT_EXTENDED_MAG_TAB.icon = attachment("create_armorer:extended_mag_ca_3");
GUN_PISTOL_TAB.icon = gun("create_armorer:pistol_auto_stress");
GUN_SNIPER_TAB.icon = gun("create_armorer:sniper_semi_clockwork");
GUN_RIFLE_TAB.icon = gun("create_armorer:rifle_assult_crane");
GUN_SHOTGUN_TAB.icon = gun("create_armorer:shotgun_pump_bearing");
GUN_SMG_TAB.icon = gun("create_armorer:smg_auto_crank");
GUN_RPG_TAB.icon = gun("create_armorer:special_melee_wrench");
GUN_MG_TAB.icon = gun("create_armorer:mg_platemag_flywheel");
```

### 其他兼容修复

```java
// VintagePonderScene.badiff
// 删除：
helper.forComponents(VintageBlocks.BELT_GRINDER)
    .addStoryBoard("belt_grinder/processing", BeltGrinderScenes::processing, KINETIC_APPLIANCES);

// VintagePonderTag.badiff
// 从 KINETIC_APPLIANCES tag 添加链中删除 VintageBlocks.BELT_GRINDER。
```

```java
// Neapolitan.badiff
// 客户端初始化中删除：
NeapolitanBlocks.setupTabEditors();
NeapolitanItems.setupTabEditors();
```

```java
// ServerStatusPingerMixin.badiff
private static final Field SERVER_DATA_FIELD = findServerDataField(ServerStatusPinger$1.class);

@Inject(
    method = {
        "handleStatusResponse(Lnet/minecraft/network/protocol/status/ClientboundStatusResponsePacket;)V",
        "m_6440_(Lnet/minecraft/network/protocol/status/ClientboundStatusResponsePacket;)V"
    },
    at = @At("TAIL"),
    remap = false,
    require = 0
)
void onHandleResponse(ClientboundStatusResponsePacket packet, CallbackInfo ci) {
    BetterStatus data = ((ServerDataExtension) packet.status()).getBetterData();
    ((ServerDataExtension) SERVER_DATA_FIELD.get(this)).setBetterData(data);
}

private static Field findServerDataField(Class<?> pinger) {
    return fieldNamed("val$p_105460_").orElse(firstFieldOfType(ServerData.class));
}
```

```java
// BlockMixin.badiff
DropData dropData = DropData.CURRENT.get();
if (dropData == DropData.SKIP) return stack;

if (dropData != null && Utils.isValidBlock(dropData.state())) {
    QualityUtils.applyQuality(stack, dropData.state(), dropData.quality(),
        dropData.player(), dropData.farmland());
}
return stack;
```

```java
// CNAPonders.badiff
// 删除 WIRING、HEATING、REACTOR 三个 Ponder 标签及其注册项。
// 删除 heating、heater、reactor、wires 场景注册。
// 保留 ELECTRICAL、MAGNETS、ELECTRICITY_GENERATION、MOTOR_EXTENSION。
```

## 待首次启动转存的 MMT class

`hotai/net/yiran/rebalancing/core/mixins/AttributeHelperMixin.class` 是供人工反编译审阅的完整 Java 17 class，当前长度 6349 字节，SHA-256 为 `12346144BFA21040CDC8B2DC36DCD24698C579B1E73BF9AA9C6E77FCC4714514`。它不属于上方只扫描 `.badiff` 的 `HOTAI_STATUS` 生成区块；在客户端首次加载前，不得将它记录成已转存或已重放。

等价改动摘要：

- 注入方法为 `AttributeHelper#round(Attribute, AttributeModifier)`，注入点仍是 `@At("STORE")`。
- `@ModifyVariable` 的目标局部变量名从 `multiplier` 改为 `rounding`。
- 原处理器 `multiplier(double)` 的返回常量从 `1000d` 改为 `0.001d`。

MMT 原 class 针对 Tetra 6.9 的局部变量名 `multiplier`，返回 `1000d`，对应“属性值乘以倍率、取整、再除回”的实现。Tetra 6.17 改为“属性值除以步长、取整、再乘回”，局部变量名也改为 `rounding`；因此只改注入变量名会把精度语义反转，必须同时把 `1000d` 换成等价步长 `0.001d`。`javap -c -v` 已确认常量和 Mixin 注解，但仍需首次启动观察 `.class → .badiff` 转存，再在第二次启动确认 `MemoryDiff` 重放与 `Patched class: net/yiran/rebalancing/core/mixins/AttributeHelperMixin` 日志。

## Create 补丁

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `com/simibubi/create/content/fluids/transfer/FluidManipulationBehaviour.badiff` | 已还原 | 将 `search(...)` 的循环退出条件从直接检查 `visited.size() > maxBlocks && canDrainInfinitely(fluid)` 改为调用 `canContinueSearch(fluid, visited, maxBlocks)`；在找到匹配流体后调用新增钩子 `onMatchingFluidBlockFound(visited, fluidState)`；新增两个 protected 默认方法，默认行为保持原版按访问方块数量限制搜索。 | 为 `FluidDrainingBehaviour` 提供按源方块计数的扩展点，避免改动填充等其他流体行为。 |
| `com/simibubi/create/content/fluids/transfer/FluidDrainingBehaviour.badiff` | 已还原 | 新增 `sourceBlocksFound` 和 `validationSourceBlocksFound`；抽液目标识别改用 `FluidState`，要求非空、可作为源流体并且碰撞形状为空；`getFluidBlockType` 对非 `LiquidBlock` 流体区分 `SOURCE` 和 `FLOWING`；覆写 `canContinueSearch` 和 `onMatchingFluidBlockFound`，只按源方块数量判断无限流体；`reset`、`revalidate`、chunk 未加载和搜索完成时清空新增计数器。 | 分液池不再因为流动液体路径过长而提前触发无限流体判断，也不会把流动液体当成源方块抽取。 |
| `com/simibubi/create/compat/jei/category/ItemDrainCategory.badiff` | 已还原 | JEI 枚举可分液物品时，先检查原物品有 `FLUID_HANDLER_ITEM`，复制 `ItemStack` 后重新获取 capability；若复制后 capability 消失，写入 Create logger warn 并跳过。 | 避免某些物品复制后 capability 丢失导致 JEI 分液分类初始化异常。 |
| `com/simibubi/create/foundation/block/connected/CTSpriteShifter.badiff` | 已还原 | `ENTRY_CACHE` 从 `HashMap` 改为 `ConcurrentHashMap`；缓存 key 仍由原贴图、连接贴图和 `CTType` id 组成，只简化字符串拼接。 | 降低连接纹理并发注册或资源重载时的缓存竞态风险。 |

## Create Liquid Fuel 补丁

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `com/forsteri/createliquidfuel/core/BurnerStomachHandler.badiff` | 已还原 | `tick(SmartBlockEntity)` 从 `void` 改为 `boolean`，只有燃烧时间不超过 `MAX_HEAT_CAPACITY` 且成功消耗液体燃料时才更新热量并返回 true；早退路径全部返回 false。`tryUpdateFuel(...)` 改用 `IFluidHandlerItem`，按剩余容量先模拟容器抽取和胃袋接收，再按实际可接收量执行；新增 `syncContainerState`，把容器扣除后的 count、NBT 和 damage 同步回手持堆叠。`stomach == null` 与 `handler == null \|\| getTanks() != 1` 两条早退为裸 `return`（不取消原方法，固体燃料继续走原版）；仅当物品确有单罐体流体 handler 且内容校验失败（流体空、未知燃料、与胃袋不相容、容量满、收不进）时 `cir.setReturnValue(false)`。 | 修复向液体烈焰人燃烧室倒入流体时可能不扣容器、超容量、混入不相容流体或错误成功的问题，并避免容量已满时提前改变热量状态；同时保证无流体能力的普通固体燃料（煤炭、木炭等）仍可正常投入燃烧室（issue #2370 回归修复）。 |
| `com/forsteri/createliquidfuel/mixin/MixinBlazeBurnerTileEntity.badiff` | 已还原 | `tick` 注入点从方法尾部改到第二次调用 `BlazeBurnerBlockEntity.updateBlockState()` 前；注入改为 `cancellable=true`；当 `BurnerStomachHandler.tick(this)` 返回 true 时取消原 tick 后续逻辑。 | 液体燃料成功接管燃烧状态时，不再让原版后续逻辑覆盖热量或燃烧时间。 |

## Create Addition 补丁

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `com/mrh0/createaddition/index/CAItems.badiff` | 已还原 | 新增 `ItemEntry<Item> SUPERCONDUCTING_WIRE`，注册 id `superconducting_wire`；新增 `ItemEntry<WireSpool> SUPERCONDUCTING_SPOOL`，注册 id `superconducting_spool`。 | 给超导线缆体系提供物品注册入口；资源和配方由 KubeJS 提供。 |
| `com/mrh0/createaddition/index/CABlocks.badiff` | 已还原 | 新增 `BlockEntry<SuperconductingConnectorBlock> SUPERCONDUCTING_CONNECTOR`；注册 id `superconducting_connector`，初始属性使用 `SharedProperties::softMetal`，和普通连接器一样挂 `NodeMovementBehaviour`，物品模型走 `ModelGen.customItemModel()`。 | 注册超导连接器方块，使其能作为 Create Addition 连接器参与移动结构和物品显示。 |
| `com/mrh0/createaddition/index/CABlockEntities.badiff` | 已还原 | 新增 `BlockEntityEntry<SuperconductingConnectorBlockEntity> SUPERCONDUCTING_CONNECTOR`；注册 id `superconducting_connector`，有效方块为 `CABlocks.SUPERCONDUCTING_CONNECTOR`，渲染器使用 `ConnectorRenderer`。 | 给超导连接器注册方块实体和连接器渲染。 |
| `com/mrh0/createaddition/blocks/connector/ConnectorType.badiff` | 已还原 | 在枚举中新增 `Superconducting("superconducting")`，位于 `Small` 和 `Large` 之间。 | 让连接器逻辑能区分超导连接器类型。 |
| `com/mrh0/createaddition/energy/WireType.badiff` | 已还原 | 新增 `SUPERCONDUCTING(4, Integer.MAX_VALUE, 134, 146, 252, CAItems.SUPERCONDUCTING_WIRE.asStack(4), CAItems.SUPERCONDUCTING_SPOOL.asStack())`；`fromIndex(4)` 返回 `SUPERCONDUCTING`；`fromSpool(...)` 识别 `SUPERCONDUCTING_SPOOL`。 | 新增无限传输上限的超导线缆类型，并让线轴物品能解析为该线缆。 |
| `com/mrh0/createaddition/energy/WireConnectResult.badiff` | 已还原 | 新增结果 `REQUIRES_SUPERCONDUCTING`，翻译键为 `statusbar.createaddition.wire.requires_superconducting`，红色提示。 | 玩家用非超导线缆连接超导连接器时能看到专门失败提示。 |
| `com/mrh0/createaddition/energy/IWireNode.badiff` | 已还原 | `connect(...)` 先判断两端是否都是 `ConnectorType.Superconducting`：一端为超导而另一端不是时返回 `INVALID`；两个超导连接器使用非超导线时返回 `REQUIRES_SUPERCONDUCTING`；普通连接器使用超导线时返回 `INVALID`。其余距离、重复连接和大连接器铜线限制保持。 | 超导线缆和超导连接器只能成套使用，禁止超导/普通连接器混接或让普通连接器使用超导线。 |
| `com/mrh0/createaddition/energy/network/EnergyNetwork.badiff` | 已还原 | `MAX_BUFF` 从 80000 提升到 `Integer.MAX_VALUE`；新增 `saturatedAdd` 防止统计值溢出；`getMaxBuff()` 改用 long 中间值并夹到 int 范围；`push`、`demand`、`pull` 改为饱和/夹取逻辑，且 `push`、`pull` 对非正数请求直接返回 0。 | 支持超导线缆的大吞吐网络，同时降低能量缓存和统计溢出风险，避免负数推拉反向修改缓冲。 |
| `com/mrh0/createaddition/index/CAPonders.badiff` | 已还原 | `registerTags(...)` 移除 `CAItems.STRAW` 到 `AllCreatePonderTags.FLUIDS` 的映射；`registerScenes(...)` 移除以 `CAItems.STRAW` 为入口的 `liquid_blaze_burner` 场景，保留 `AllBlocks.BLAZE_BURNER` 的同名场景。 | 吸管不再重复展示液体烈焰人燃烧室 Ponder，燃烧室本体仍可查看。 |
| `com/mrh0/createaddition/blocks/connector/SuperconductingConnectorBlock.badiff` | 运行时已确认动态创建 | 上游 JAR 不含目标 class；Forge ModLauncher 为声明的转换目标提供空 `ClassNode`，`hotai` 应用 `.badiff` 后创建完整类。当前 `logs/latest.log` 已记录 `Patched class`。 | 这是超导连接器方块的实现补丁；更新 Create Addition 或 `hotai` 后需重新启动验证注册。 |
| `com/mrh0/createaddition/blocks/connector/SuperconductingConnectorBlockEntity.badiff` | 运行时已确认动态创建 | 上游 JAR 不含目标 class；当前 `logs/latest.log` 已记录 `Patched class`，说明 `hotai` 已应用该 `.badiff` 创建方块实体类。 | 为超导连接器提供方块实体实现；仍需游戏内验证注册和渲染。 |
| `com/mrh0/createaddition/blocks/connector/SuperconductingConnectorBlockEntity$1.badiff` | 动态创建待按需确认 | 上游 JAR 不含目标匿名内部类；当前启动日志尚无对应 `Patched class`，可能尚未走到加载路径。 | 预期为超导连接器方块实体的匿名 capability / handler 类；在实际使用超导连接器后检查日志。 |

## TACZ / Kinetic Pixel 补丁

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `com/tacz/guns/init/ModCreativeTabs.badiff` | 已按 TACZ 1.1.8 重建并完成客户端回归 | 移除 `DefaultAssets` 默认图标引用；把 TACZ 各创造页签图标替换为整合包枪械线资产：弹药 `create_armorer:slap`，瞄具 `create_armorer:scope_telephoto`，枪口 `create_armorer:muzzle_refit_brass_retractor`，枪托 `applied_armorer:bracelet_zenith`，握把 `create_armorer:grip_gantry_shaft`，扩容弹匣 `create_armorer:extended_mag_ca_3`，手枪 `create_armorer:pistol_auto_stress`，狙击枪 `create_armorer:sniper_semi_clockwork`，步枪 `create_armorer:rifle_assult_crane`，霰弹枪 `create_armorer:shotgun_pump_bearing`，冲锋枪 `create_armorer:smg_auto_crank`，RPG 页 `create_armorer:special_melee_wrench`，机枪 `create_armorer:mg_platemag_flywheel`。 | 创造模式中 TACZ 页签直接展示整合包自定义军械内容，而不是 TACZ 默认枪械。 |

| `com/mafuyu404/taczaddon/compat/ShoulderSurfingCompatInner.badiff` | 已运行时验证 | `isShoulderSurfing()` 将 `ShoulderSurfingImpl.getInstance().isShoulderSurfing()` 改为 `ShoulderSurfing.getInstance().isShoulderSurfing()`；`enableShoulderSurfing()` 同步将实例类型和 `Perspective` 枚举从旧 `api/model` 包迁移到 `api/client` 包，仍请求 `SHOULDER_SURFING` 视角。 | `logs/latest.log` 已记录 `Patched class`，第三人称持枪开镜和松开瞄准回归成功；补丁强绑定该 TACZ-addon JAR 与 Shoulder Surfing 5.x API。 |

## Vintage Improvements 补丁

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `com/negodya1/vintageimprovements/infrastructure/ponder/VintagePonderScene.badiff` | 已还原 | 移除 `BeltGrinderScenes` import；删除 `VintageBlocks.BELT_GRINDER` 的 `belt_grinder/processing` storyboard 注册。 | 禁用 Vintage Improvements 砂带磨床 Ponder 场景。 |
| `com/negodya1/vintageimprovements/infrastructure/ponder/VintagePonderTag.badiff` | 已还原 | 从 `AllCreatePonderTags.KINETIC_APPLIANCES` 添加链中移除 `VintageBlocks.BELT_GRINDER`，保留弹簧卷曲机、真空室、振动台、离心机等其他机器。 | 砂带磨床不再出现在 Create Ponder 动力设备标签页里。 |

## Neapolitan 补丁

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `com/teamabnormals/neapolitan/core/Neapolitan.badiff` | 已还原 | 移除 `NeapolitanItems` import；客户端 `DistExecutor.unsafeRunWhenOn` 块中删除 `NeapolitanBlocks.setupTabEditors()` 和 `NeapolitanItems.setupTabEditors()`，保留模型层、渲染器和头颅模型注册。 | 阻止 Neapolitan 自行编辑创造模式页签，减少与整合包/其他模组页签整理的冲突。 |

## Better Compatibility Checker 补丁

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `dev/wuffs/bcc/mixins/ServerStatusPingerMixin.badiff` | 已还原 | 不再 `@Shadow @Final ServerData val$p_105460_`；新增静态 `SERVER_DATA_FIELD`，优先反射字段 `val$p_105460_`，失败时遍历匿名类字段找 `ServerData` 类型；注入方法同时声明反混淆名和混淆名，注入点改为 TAIL，`remap=false`、`require=0`；反射失败时在 Minecraft 线程抛出 Error。 | 降低 Minecraft/Forge 映射字段名变化导致 BCC 服务器列表 ping mixin 失效的概率。 |

## Ice and Fire 补丁

### Ice and Fire 寒冰百合冰雪地表放置

目标：`com/github/alexthe666/iceandfire/block/BlockElementalFlower.badiff`，绑定 Ice and Fire `2.1.13-1.20.1-beta-5`（`iceandfire-2.1.13-1.20.1-beta-5.jar`）。`release-v050x` 冻结在 CDC `2.2.16j`，该修复在 `main` 由 CDC mixin 承担，本补丁只服务维护线，不 bump CDC。

`mayPlaceOn`（SRG `m_6266_`）原本只允许草方块、泥土、砂土、灰化土、耕地或 `#sand`。补丁在该结果为 false 时，仅当 `this == IafBlockRegistry.FROST_LILY.get()` 再检查 `BlockState.m_204336_`（`is(TagKey)`）是否命中 `BlockTags.f_13047_`（`#ice`）、`f_144279_`（`#snow`）或 `f_215834_`（`#snow_layer_can_survive_on`）。原土沙成功路径、火/电百合以及 `canStay`/`updateTick`/`checkFall` 均未改。

补丁由 `ClassReader → ClassNode → ClassWriter(0)` 归一化基线后，用 Hotai 1.0 的 `MemoryDiffs.diff` + `DefaultSerialization` 生成；反序列化重放后与预期 class 逐字节一致。未在缺少 Minecraft 类的环境下跑通 `CheckClassAdapter`/`SimpleVerifier`（缺 `Block`/`BushBlock`），但已用 `javap` 核对 `m_6266_` 指令与注入范围。完整重启后需确认 `Patched class: com/github/alexthe666/iceandfire/block/BlockElementalFlower`，并在火星山峰新区块验证自然生成、在旧区块验证手动种植。

| 校验对象 | SHA-256 |
|---|---|
| 原始 JAR class / Hotai 归一化 before | `7cee5e1f7068e3e6865bdd4dfd47a9b87461d64185f73a16551231b152a8e470` |
| 补丁后 class | `7460dc99aed029da8877254cf4b45a2bc43e14b8bd7c2ac55f73214394a05292` |
| `.badiff` | `5077cd023ff8bee62a7297c819fc672dbdc4e2f48be4b8ead3067a3588183bea` |

## IAF Dragon Fix 补丁

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `com/iafdragonfix/structure/DragonDenPiece.badiff` | 已针对 2.0.5 重新生成，待游戏内验证 | `generateCave(WorldGenLevel, ChunkGenerator, BlockPos)` 入口插入：当 `dragonType == ICE_CAVE` 时创建 `#createdelight:blocks_ice_dragon_caves` 群系标签，并在传入中心 X/Z 各偏移 `-16/0/16` 组成的 3×3 点阵读取群系；任一点命中标签就 `return`。配套标签包含 `northstar:europan_subsurface_ocean` 与 `alexscaves:abyssal_chasm`。与 2.0.0 补丁的区别：2.0.5 的 `generateCave` 改为接收 `postProcess` 已解析好的中心 `center`（`level` 为 `ChunkBoundLevel` 代理），不再自行计算位置，故插入点改为方法入口；逻辑一致。生成器沿用 Hotai `MemoryDiffs` 路线（`ClassWriter(0)` 规范化基线），并在入口分支目标手写两个 `F_SAME` 栈帧，JVM `-Xverify:all` 无需重算帧即可通过；旧版 `BadiffCli diff` 产物与 Hotai 的 `MemoryDiff` 格式不兼容，不得使用。验证：生成器内重放字节一致、ASM `CheckClassAdapter`/`BasicVerifier`、JVM `-Xverify:all`；目标 class（2.0.5）SHA-256 为 `57367963…5D380`。 | 木卫二地下冰龙穴仍可在冰原和山脊区域生成，但不会以地下海或渊海陷窟为中心、也不会跨入其近邻 16 格范围；火星冰龙穴及所有地表龙巢不受影响。尚未游戏内验证：需确认 `Patched class` 日志、第二次启动重放及新生成区块的木卫二冰龙穴分布。 |

## Alex's Mobs 补丁

### release-v050x 白头海雕猎鹰飞行强加载

目标：`com/github/alexthe666/alexsmobs/entity/EntityBaldEagle.badiff`，绑定 Alex's Mobs `1.22.9`（`alexsmobs-1.22.9.jar`，CurseForge file 5698791）。`release-v050x` 冻结在 CDC `2.2.16j`，该修复在 `main` 由 CDC mixin 承担（[CDC #175](https://github.com/Jasons-impart/Create-Delight-Core/pull/175)），本补丁只服务维护线，不 bump CDC。

原 `loadChunkOnServer` 对鹰周围 3×3 区块调用 `ServerLevel.setChunkForced(..., true)`（SRG `m_8602_`），没有任何 `false`；`chunkLoadCooldown` 只声明未使用。这与 `/forceload` 共用持久化集合，玩家操控猎鹰飞行时沿途区块会泄漏进存档。野生长大后游荡不会走这条路径。

补丁在服务端读取海雕自身位置，以海雕 UUID 为键，每次刷新为当前 3×3 区块分别调用 `ServerChunkCache.addRegionTicket`（`m_8387_`），票类型为 `createdelight:bald_eagle`，半径参数 2，寿命 40 tick。客户端约每 10 tick 请求刷新。离开旧区块或换维时用 `removeRegionTicket`（`m_8438_`）撤销旧票。控制倒计时归零后在 `m_8119_()` 末尾释放，真正调用 `TamableAnimal.m_142687_` 前也会释放。保留受控或骑乘时拒绝移除的判断。补丁不调用 `setChunkForced(false)`，存档中的旧记录与玩家主动设置的强加载无法可靠区分。

050x 离线验证使用 Hotai 1.0 对 ASM 归一化基线进行 `MemoryDiff` 应用、撤销和 `DiffTransformer` 重放，重放结果逐字节一致。全部 79 个方法通过 ASM `BasicVerifier`，整类通过 Java 17 `-Xverify:all` 加载检查，`m_8602_` 调用从 1 处降为 0。提取补丁方法验证了含负坐标与区块边界的 17,689 个位置，并在模拟环境验证双鹰隔离、跨区块与换维撤票、控制结束和拒绝或实际移除时的行为。

2026-12-17，玩家确认 050x 猎鹰飞行实测通过。Alex's Mobs 1.22.9 与 CDC 2.2.16j 环境的启动日志在 23:41:06 记录 `Patched class: com/github/alexthe666/alexsmobs/entity/EntityBaldEagle`。23:46:19 和 23:47:41 两次主世界强加载查询均未发现强加载区块。后续回归时可在飞行前、结束后和重进存档后对比同一维度的 `/forceload query` 结果。若维护线切换到含 CDC #175 的载荷，应先移除此补丁。

### release-v050x 蟾蜍捕食极值伤害

目标：`com/github/alexthe666/alexsmobs/entity/EntityWarpedToad.badiff`，绑定 Alex's Mobs `1.22.9`（`alexsmobs-1.22.9.jar`）。语义对齐 [CDC #130](https://github.com/Jasons-impart/Create-Delight-Core/pull/130) / [Remake #2319](https://github.com/Jasons-impart/Create-Delight-Remake/pull/2319)：只把 `m_8119_()`（tick）中绯红蚊分支唯一的 `Float.MAX_VALUE` 换成 `10000.0F`，普通攻击与伤害事件流程不变。

`release-v050x` 冻结在 CDC `2.2.16j`，该 JAR 不含 `WarpedToadPredationDamageMixin`；`main` 侧 CDC `2.2.16n` 已带同一 mixin，故本补丁只服务 050x Hotai 回迁，不 bump CDC、不改子模块。

补丁由 `ClassReader → ClassNode → ClassWriter(0)` 归一化基线后，用 Hotai 1.0 的 `MemoryDiffs.diff` + `DefaultSerialization` 生成；反序列化重放后与预期 class 逐字节一致，方法内 `Float.MAX_VALUE` 计数为 0、`10000.0F` 计数为 1。完整重启后需确认 `Patched class: com/github/alexthe666/alexsmobs/entity/EntityWarpedToad`，并用蟾蜍捕食绯红蚊回归（含佩戴 Tetrawear / Apothic Attributes 护甲路径）。

| 校验对象 | SHA-256 |
|---|---|
| 原始 JAR class | `56a2529403ebdf81f74744e1fc039200c365298bd078bfa7648096a5636c171a` |
| Hotai 归一化 before | `56a2529403ebdf81f74744e1fc039200c365298bd078bfa7648096a5636c171a` |
| 补丁后 class | `1018f7992efb39ca6e118961c40af6ae1bbfe61f60144f3a68b72fa10eda3ff1` |
| `.badiff` | `a6408c5860424d9f57cc22fbb0d4e30e63e1f9c300837eccf60e4e07b8d38ac7` |

## Quality Food 补丁

### release-v050x 甜浆果收获防崩溃

目标：`io/github/jasonsimpart/createdelightcore/mixin/quality_food/QualityFoodMixin.badiff`，绑定 `Create-Delight-Core-1.20.1-dev.jar`（CDC `2.2.16j`，JAR SHA-256 `de9e0ddad0b13bc34a9f1a7caaa79256d4403af9af0488e9dcef15e5800d9e36`），配合 Quality Food `2.4.3`。

Quality Food 的甜浆果 `@ModifyArg` 通过不含位置/方块状态的 `HarvestContext` 调用 `applyHarvestQuality`；其 `isRelevantCrop(null)` 原本有空值保护，但旧 CDC 的 HEAD 注入先调用 `state.getBlock()`，因而发生 NPE。按 [CDC PR #148](https://github.com/Jasons-impart/Create-Delight-Core/pull/148) 的防崩溃部分，仅在原 `isRelevantCropMixin` 开头添加以下逻辑，非空状态继续执行原方法：

```java
if (state == null) {
    cir.setReturnValue(false);
    return;
}
```

该补丁仅避免崩溃，不承诺甜浆果品质产出；不移植 PR #148 的 `applyHarvestQualityMixin`、`SweetBerryBushDropDataMixin`，也不修改已有 Quality Food `BlockMixin.badiff`、CDC JAR、Mixin 注册 JSON 或子模块指针。`release-v050x` 的 CDC 无法直接升级时使用；以后升级至含上游空值保护的 CDC，或调整 Quality Food 收获入口时复核并移除/重建，不能将此版本绑定的二进制补丁直接套到新 CDC。

补丁为 588 字节，由实际 Hotai 1.0 `BytecodeTransformer` 生成 `MemoryDiff`，并用实际 `DiffTransformer` 重放；输出与预期 class 逐字节一致，全部方法通过 ASM `BasicVerifier`。删除新增空值保护后，完整 class 与原归一化 class 逐字节一致。隔离 JVM 执行重放后的保护字节码、使用真实 Sponge `CallbackInfoReturnable`：空状态取消并返回 false，非空状态继续进入原逻辑且回调不变；完整客户端重启及手动/机械手采摘仍待游戏内回归。

| 校验对象 | SHA-256 |
|---|---|
| 原始 / Hotai 归一化 class | `271538cda9e61ff93a53e8387f7dd733495bbab12b44ee4a04c357125982b4de` |
| 补丁后 class | `c4a3495248098126739bddf815eeb35284b862b323c5145e9ccdb8354d58d76f` |
| `.badiff` | `182177910bff268aad155bc59f545e832da8d92984e55f7523814b158c0ee6d4` |

### 方块掉落品质

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `de/cadentem/quality_food/mixin/BlockMixin.badiff` | 已还原 | `quality_food$applyQuality` 移除 `dropData == null` 时对掉落物调用 `QualityUtils.applyQuality(stack, null)` 的 fallback；新增 `Utils.isValidBlock(dropData.state())` 判断，只有存在 `DropData` 且来源方块有效时才按方块状态、品质、玩家和耕地信息应用品质。 | 避免无方块上下文的掉落物被 Quality Food 随机套品质；只让白名单/有效方块掉落继承品质。 |
| `de/cadentem/quality_food/capability/LevelData.badiff` | 已修正品质丢失；离线回归 `pass=22 fail=0` | 品质被取走时的 `set` 守卫直接 `return`，不再调用 `remove()`，也不覆盖单槽 `lastRemoved`。`serializeNBT` 仍在 `Quality.ordinal()` 前跳过空值。三参数 `get(level, pos, true)` 若从 `lastRemoved` 取到 `null` 仍回退 `Quality.NONE`。 | 第一版守卫里的 `remove()` 会把品质真删掉，并打断多个品质物品合并时的转移链。现补丁只挡住空值写入，已有品质和转移链保留。 |
| `de/cadentem/quality_food/capability/BlockData.badiff` | 已修正品质丢失；与 `LevelData` 同一轮回归 | `addQualityEntry` 在 `quality == null` 时写入 `Quality.NONE` 后继续入队，不再直接返回。`serializeNBT` 在 `quality()` 为空时仍跳过该条目。 | 第一版直接跳过会丢掉品质信息。现补丁用 `NONE` 兜底，条目还在。屠宰室产物品质不在这两个 badiff 里，由 `kubejs/server_scripts/mbd2/butchery_room.js` 在配方结束时调用 `QualityUtils.applyQuality`。 |

## 存储配方品质继承补丁

这五个 `.badiff` 共同修复“食物压块、解包或合成时品质被随机升级/丢失”的跨模组路径。完整的逐指令、描述符和局部变量说明见 [品质存储修复-逐指令说明.md](品质存储修复-逐指令说明.md)。每个补丁均以目标模组当前字节码为基线，由 Hotai `MemoryDiffs.diff` 与 `DefaultSerialization` 生成。

| 文件 | 目标入口 | 修复语义 | 验证 |
|---|---|---|---|
| `io/github/jasonsimpart/createdelightcore/mixin/create/BasinRecipeMixin.badiff` | CDC `quality_food$applyQuality` | 捕获 `Recipe` 与 `BasinBlockEntity`；无品质配方直接返回，保留品质配方跳过随机重抽。 | 白盒检查描述符和分支；工作盆兼容逻辑保留。 |
| `de/cadentem/quality_food/mixin/create/BasinRecipeMixin.badiff` | Quality Food `quality_food$applyQualityMultiple` | 删除唯一无效的 `ItemStack.copy()`，让存储配方输出对象继续接受品质写入。 | 补丁重放与 ASM 校验通过。 |
| `com/simibubi/create/content/kinetics/crafter/RecipeGridHandler.badiff` | Create `lambda$tryToApplyRecipe$1/$2` | 为两个动力合成器 lambda 捕获 `Level`，先组装再调用 `QualityUtils.handleConversion`；同时修正两个 invokedynamic 描述符。 | NONE/IRON/GOLD/DIAMOND 压块和解包通过。 |
| `com/negodya1/vintageimprovements/content/kinetics/vibration/VibratingTableBlockEntity.badiff` | Vintage Improvements `process` | 保存解包前来源快照，以一份来源物品构造临时容器后调用品质继承 helper。 | NONE/IRON/GOLD/DIAMOND 解包通过。 |
| `org/violetmoon/quark/content/automation/block/be/CrafterBlockEntity.badiff` | Quark `getResult(Level, CraftingContainer)` | 复制原版结果并调用 `QualityUtils.handleConversion`，覆盖 Quark 合成器压块和解包。 | 压块、解包及 IRON+GOLD、IRON+NONE 混合输入通过。 |

白盒原始断言与补丁哈希见 [品质存储修复-白盒测试记录.md](品质存储修复-白盒测试记录.md)；测试服启动日志确认 Quark `CrafterBlockEntity` 已被 Hotai 应用。用户已确认本批 Hotai 功能正常。

## KubeJS 补丁

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `dev/latvian/mods/kubejs/script/data/GeneratedData.badiff` | 已生成，待游戏内回归 | `GeneratedData.get()` 对 `data.get()` 得到的 `byte[]` 做空值保护：为 `null` 时改用长度为 0 的数组再构造 `ByteArrayInputStream`，随后仍按原逻辑在 `alwaysForget` 时 `forget()`。 | `Lazy` 工厂可返回 `null`，或 `forget()` 后再次读取；原实现会把 `null` 传给 `ByteArrayInputStream` 并在数据包重载时空指针。 |

目标 JAR：`kubejs-forge-2001.6.5-build.24`（整合包当前运行版本）。官方包另有 `Lazy.badiff` 时仍保留本补丁作为 `get()` 的最后防线。

## TACZ 网络缓存补丁

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `com/tacz/guns/resource/CommonAssetsManager.badiff` | 已生成，待游戏内回归 | `getNetworkCache()` 组装 `ImmutableMap` 时，对每个 `INetworkCacheReloadListener.getNetworkCache()` 先判空，空则跳过 `put`。 | `apply()` 完成前 `networkCache` 字段为 `null`；`ImmutableMap.Builder.put` 不允许空值，同步资源时崩溃。 |
| `com/tacz/guns/resource/manager/CommonDataManager.badiff` | 已生成，待游戏内回归 | `getNetworkCache()` 在字段仍为 `null` 时返回 `Map.of()`，不再把 `null` 交给上层。 | 与 `CommonAssetsManager` 配套，覆盖 `CommonDataManager` / 附件标签 / 配方过滤器等尚未 `apply()` 的监听器。 |

## TACZ-addon 精致背包补丁

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `com/mafuyu404/taczaddon/compat/SophisticatedBackpacksCompatInner.badiff` | 已生成，待游戏内回归 | `addBackpackItems` 在包装器或目标列表为 `null` 时直接返回；`getItemsFromBackpackBLock` 在取出 wrapper 后若为 `null` 则返回已有列表，不再对空包装调用背包物品接口。 | 精致背包未就绪或不在目标方块时，`invokeinterface` 空指针。 |

## Bakeries 补丁

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `com/renyigesai/bakeries/item/BreadKnifeItem.badiff` | 已还原 | 对应 `bakeries-1.20.1-forge-1.2.5.jar` 的 `BreadKnifeItem`。`lambda$processStoredItemUsingTool$3` 中对 `CuttingBoardRecipe.rollResults(RandomSource, int)` 的 `invokevirtual` 改为 `invokestatic BreadKnifeItem.rollResults(CuttingBoardRecipe, RandomSource, int)`；新增 private static `rollResults`，按 master 提交 `7c45ac4`（修复面包刀反射获取不到方法）语义改走 `getRollableResults()` + `ChanceResult.rollOutput(rand, fortune)`，跳过 `ItemStack.m_41619_()`（`isEmpty`）的空产物。 | 回避 Farmer's Delight 1.3.x 已移除的两参数 `rollResults`，修复使用面包刀处理掉落物时服务端 tick 崩溃（`NoSuchMethodError`）。产物判定与旧版 `rollResults` 一致，仅换成稳定 API。 |

- 目标 JAR：`mods/bakeries-1.20.1-forge-1.2.5.jar`（Packwiz `file-id = 7395677`）。
- 基线按 HotaiTransformer 归一化：`ClassReader → ClassNode → ClassWriter(0)`；`.badiff` 由 Hotai 1.0 的 `MemoryDiffs.diff` + `DefaultSerialization` 生成，反序列化重放与目标 class 逐字节一致。
- ASM `BasicVerifier` 对补丁后 class 全部 21 个方法通过。
- 历史依据：崩溃报告 `crash-2026-09-26_12.22.06-server.txt`，调用链 `BreadKnifeItem.processStoredItemUsingTool` → `CuttingBoardRecipe.rollResults(RandomSource, int)`；FD 1.3.2 仅有三参数 `rollResults(RandomSource, int, RecipeWrapper)`。上游 master 已在 `7c45ac4` 去掉版本探测/反射，直接本地滚动。
- 适用性：与 `bakeries-1.20.1-forge-1.2.5` 强绑定。升级 Bakeries 或 Farmer's Delight 后必须重新扫描目标 class；若上游发布已含 `7c45ac4` 的 1.20.1 构建，优先升级并移除本补丁。

## Create New Age 补丁

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `org/antarcticgardens/cna/content/ponders/CNAPonders.badiff` | 已还原 | 旧 `org/antarcticgardens/newage/CreateNewAgePonders` 补丁已按当前包和注册 API 重建。补丁移除 `WIRING`、`HEATING`、`REACTOR` 字段及标签注册；移除 `heating`、`heater`、`reactor`、`wires` 场景，涉及热管、热泵、太阳能加热板、斯特林引擎、加热器、核反应堆组件、电气连接器及各类导线；保留 `ELECTRICAL`、`MAGNETS`、`ELECTRICITY_GENERATION`、`MOTOR_EXTENSION`。配套 `energiser.nbt`、`generation.nbt`、`motor.nbt`、`motor_extension.nbt` 已按当前方块 id 和方块实体数据刷新。 | 延续 `e11d47f206c1e9cb28bdf506698c824586f9b00c` 的“删除 CNA 无用 Ponder”意图，并让补丁重新命中当前 Create New Age 版本。 |

## ExtendedAE Plus 补丁

### 无线收发器卸载 × AE2 能量提取

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `com/extendedae_plus/ae/wireless/LabelLink.badiff` | 已还原 | `destroyConnection` 中未受 Throwable 保护的 `IGridConnection.destroy()` 外包 try/catch；失败后仍执行 wakeDevice 与 `setConnection(null)`。 | 标注无线收发器 `onChunkUnloaded` → `cleanupForRemoval` → `LabelLink.onUnloadOrRemove` 不再因 AE2 `removeProvider` 前置检查中断区块保存。 |
| `com/extendedae_plus/ae/wireless/WirelessSlaveLink.badiff` | 已还原 | 同款：从机链路 `destroyConnection` 的 `destroy()` 外包 try/catch，随后仍清空 ConnectionWrapper。 | 频率无线收发器拆除/卸载路径同类防护。 |
| `com/extendedae_plus/content/wireless/LabeledWirelessTransceiverBlockEntity.badiff` | 已还原 | `cleanupForRemoval` 中 `managedNode.destroy()` 外包 try/catch。 | 链路拆除后节点销毁若仍撞上提取中修改，不再向外抛出。 |

- 目标 JAR：`extendedae_plus-1.5.5.jar`（Packwiz CurseForge `file-id = 8379834`）；AE2 `15.4.10`。
- 根因：AE2 `EnergyService.removeProvider` 在 `ongoingExtractOperation` 时 `Preconditions.checkState` 失败；无线连接销毁触发 grid validate → 移除能量提供者。日志栈指向 `LabeledWirelessTransceiverBlockEntity.onChunkUnloaded`。
- 基线按 HotaiTransformer 归一化：`ClassReader → ClassNode → ClassWriter(0)`；`.badiff` 由 Hotai 1.0 `MemoryDiffs.diff` + `DefaultSerialization` 生成，反序列化重放逐字节一致。
- 不覆盖/不重写其他 `hotai/**/*.badiff`；本批仅新增上述三文件。
- 残余风险：吞掉异常后对端网格可能短暂残留陈旧连接直到下次 validate；停服仍可能因其他模组缓慢。升级 ExtendedAE Plus 后必须重扫目标 class。
- 适用性：与 `1.5.5` 强绑定；上游若改为延迟销毁或跳过提取中的 removeProvider，可移除本补丁。

## LDLib 补丁

### LDLib 传输余量与合金电炉精准输入（9SSZBK）

050x 冻结 CDC 2.2.16j。以下六个补丁对应 Core #178、#209，配合 `kubejs/server_scripts/mbd2/alloy_electric_furnace.js` 使用。目标为 `ldlib-forge-1.20.1-1.0.50.jar`（CurseForge 7809449，SHA-1 `9129ee32e9966d757f3f66eed92d98b07264f22e`），路径相对于 `hotai/com/lowdragmc/lowdraglib/`。

| 文件 | 方法与规则 |
|---|---|
| `side/item/forge/ItemTransferHelperImpl.badiff` | `importToTarget`、`exportToTarget` 在真实插入前记录抽取数，仅扣减 `max(0, 抽取数 - 真实余量)`。余量先退原槽，再尝试来源其他槽。仅服务端记录并掉落仍被拒收的部分。另在 `IItemTransfer` 版 `insertItem` 和 `insertToEmpty` 的三处调用按库存计算模拟容量。两项修复共用这一个补丁。 |
| `misc/ItemStackTransfer.badiff` | `cdSetDistinctItems(true)` 按实例启用，默认关闭。`insertItem` 用 `ItemTransferHelper.canItemStacksStack` 检查其他槽，保留 NBT 语义和原过滤器。`copy` 继承开关和各槽上限，`getSlotLimit` 读取复制值。已有重复堆叠不清空，允许取出。 |
| `side/item/ItemTransferHelper.badiff` | `insertItem`、`insertItemStacked` 的三处插入调用与 Forge 版共用 `cdInsert`。单次模拟只在实际可接收时标记库存，递归定位 `ItemTransferList` 的底层库存，按对象身份去重。不同库存独立计算。 |
| `gui/widget/SlotWidget.badiff` | `canPutStack` 保留原有拒绝条件，并按实际槽号检查独占规则，覆盖手放、交换和快捷移动。 |
| `gui/modular/ModularUIContainer.badiff` | 构造结束后按菜单槽位顺序为每个多槽库存登记一次同步，双端均包含开关关闭的库存，避免索引错位。`mergeItemStack` 仅在模拟分配空槽时对同一独占库存限计一次。 |
| `gui/modular/CDDistinctDataSlot.badiff` | 动态创建的 `DataSlot` 子类。`m_6501_`、`m_6422_` 读取和设置库存开关，用于客户端 Shift 补料预测。 |

- 导入来源是 `IItemHandler`，回填调用 `insertItem(slot, rest, false)`，掉落用来源位置。导出来源是 `IItemTransfer`，回填调用 `insertItem(slot, rest, false, true)`。MBD2 提供目标位置和朝向机器的面，按 `pos.relative(direction)` 推算来源，方向为空或相邻区块未加载时回退到目标位置。
- 生成基线为 Hotai 1.0 的 `ClassReader → ClassNode → ClassWriter(0)`，动态类按 ModLauncher 10.0.9 的空节点生成（版本 52、父类 `java/lang/Object`）。升级 LDLib 后重新核对全部目标和调用点。上游即使修复余量退回，也需保留精准模拟与菜单同步，不能直接删除共用补丁。
- 第一轮仅含防吞保护。双向 28 项模拟库存用例通过，维护者完成合金电炉六组实测。服务端日志确认全部拒收掉落 32 个铁锭、部分退回后掉落 42 个煤炭。
- 第二轮六份补丁已通过 MemoryDiff 反向还原、Hotai 重放、ASM 与 JVM 校验。重跑第一轮 28 项，另通过 24 项库存与同步用例、12 项菜单用例。白盒测试使用模拟世界、物品和菜单环境，实际执行重放后的传输、容量计算及快捷移动方法。维护者完成 050x 单人内置服八组实测，覆盖熔炉输出、煤炭燃料槽、手动输入、Shift 补料、不同原料、自动化、加工和重新进档。本轮日志确认六个类均经 Hotai 加载，包括动态创建的 `CDDistinctDataSlot`。两次进档均加载合金电炉脚本，未见余量掉落警告。

## 维护建议

- 对“已还原”条目，更新目标模组后应重新运行 class diff 或至少确认启动日志中仍有对应 `Patched class:`。
- 修改 `hotai/**/*.badiff` 后运行 `scripts/update-hotai-docs.ps1` 更新 `HOTAI_STATUS` 区块；`scripts/validate-knowledge-base.ps1` 会用 `-Check` 检查该区块是否过期。
- 对“当前未还原”条目，优先判断目标模组是否已改名、移除或被替换；如果连续版本都没有启动日志命中，可以考虑清理对应 `.badiff`。
- 超导连接器相关补丁要和 `kubejs/assets/createaddition/`、`kubejs/server_scripts/Create Addition/` 一起验证；只看 `hotai` class patch 不足以证明玩法完整。

## Bakeries 面胚制作台品质（#2497，050x）

- 目标：`com/renyigesai/bakeries/recipe/DoughCraftingRecipe.badiff`，绑定 `bakeries-1.20.1-forge-1.2.5.jar`，JAR SHA-256 `99ffe366476d3172e055f1976d0e598dc72e7274cf426fed4f256b6e11bf045c`。
- 冻结 CDC 2.2.16j 没有新的 `DoughCraftingRecipeQualityMixin`，不能假定补丁一个不存在且未注册的 mixin 就会生效。因此直接修补已存在的 Bakeries 配方 class；不改 CDC JAR、子模块、Mixin JSON 或旧品质 Hotai。
- 从原始 class 经 `ClassReader → ClassNode → ClassWriter(0)` 归一化，生产方法精确匹配 `m_5874_(Container, RegistryAccess): ItemStack` 的唯一 ARETURN，插入静态 helper；不依赖 CDC 的旧 refmap。Container / ItemStack / CompoundTag 调用均使用真实 SRG 名称。
- 对齐主线 CDC：复制输出，删除旧 `quality_food`（空根标签清空），仅当槽 0 输入有有效正品质时调用 `QualityUtils.applyQuality(output, List.of(input), null)`；NONE 只清标签。集合 API 可掷级，不承诺原星级不变。输入、数量和无关输出 NBT 不变。
- badiff SHA-256 `65f22ddc08067146a0e648ee57fccee76886b5459d530a1fa369df3db3f0ffcb`；归一化 before `b933766c1db3dbdcc8b2f48d954d94f4d51abf4cdd9e2c5aaf721dffb5642525`；after `bce9829a7c99df8174f508ee38349a67a65bae9f5313d8045884090a346551a2`。
- 已验证 MemoryDiff 序列化/重放逐字节一致、ASM BasicVerifier 所有方法通过；移除 helper 和唯一调用后与归一化原始 class 逐字节一致。独立 stub 执行实际 after helper 与主线 mixin 的 20 个场景及空结果保护通过；这不等同完整游戏回归。
- 配套材料白名单覆盖 `#forge:popsicle_mold_filled` / `solid`（全部口味）、生派酥皮、蛋挞壳、生蛋挞。冰棍已有一次性右键处理器在 shrink 前深拷贝品质 CompoundTag，不新增 tick、状态桥或 Java.loadClass。`node scripts/tests/test-quality-2497.cjs` 验证 12 种模具、384 次交互及白名单。
- 冰棍冷冻/机械脱模仍依赖 #2540 的既有 Hotai；本补丁不重复实现。`logs/latest.log` 已记录 `Patched class: com/renyigesai/bakeries/recipe/DoughCraftingRecipe`，且用户已完成完整重启后的游戏内实测通过。

## Refurbished Furniture 家具冰箱品质（#2497，050x）

- 目标：`com/mrcrayfish/furniture/refurbished/blockentity/ProcessingContainerBlockEntity.badiff`，绑定 `refurbished_furniture-forge-1.20.1-1.0.20.jar`，JAR SHA-256 `480546202aa21fa07e6b1571f3e3263e5690e9804afb7c35984642bcf473bc6e`。
- 冻结 CDC 2.2.16j 不含主线新增的 `FreezerQualityMixin`，不修改 CDC JAR、子模块或 Mixin JSON，直接补丁基类 `ProcessingContainerBlockEntity` 并在所有辅助方法中严格以 `instanceof FreezerBlockEntity` 隔离，不影响同基类的烤箱、微波炉等其他机器。
- 从原始 class 经 `ClassReader → ClassNode → ClassWriter(0)` 归一化基线，新增四个 `private static synthetic` 辅助方法并修改两处调用点（使用真实 MC 1.20.1 SRG 方法名，且其余未修改方法保持与基线逐字节一致）：
  1. `canProcessInput()Z`：将唯一 `canOutput(input, output)` 调用前的 `output` 参数替换为 `createdelight$prepareFreezerCanOutput(this, input, output)`，让堆叠输出检查按继承输入品质后的副本判定。
  2. `onCompleteProcess()V`：在唯一 `ItemStack.m_41774_(1)`（`shrink(1)`）之前调用 `createdelight$captureFreezerInputQuality(this, input)` 将输入品质存入新增局部变量槽，再在唯一 `pushOutput(output)` 前通过 `createdelight$applyFreezerOutputQuality(this, output, quality)` 继承品质（整组耗尽后仍不丢星）。
- `createdelight$copyWithInheritedQuality` 逻辑与主线 `FreezerQualityMixin` 一致：复制输出、剥离配方模板可能残留的 `quality_food`（空标签置 `null`）、仅当输入为有效正品质时调用 `QualityUtils.applyQuality(copy, quality)`，保留无关 NBT，且不修改配方模板。
- 校验哈希：归一化 before `81c6ea811666ae99e905e25cb0070220def3e2d138b30712bf5b3aaa94657f6d`；after `5f6f9cf0ccaed895273fdf23ad2c4207976f6e5201706103ade0d05aff54777e`；`.badiff`（14,471 字节）`b5558e668b4f9e389b34430cbc4e7eb1e3193e27508a3656d033045dbb37540d`。
- 已验证真实 Hotai 1.0 `BytecodeTransformer` 首次转换、`MemoryDiffs.apply/undo` 往返逐字节一致、`DiffTransformer` 重放逐字节一致、ASM `BasicVerifier` 全方法通过，并在 `java -Xverify:all` 下使用真实补丁后 `ProcessingContainerBlockEntity` class 完成 6 组回归（金星/钻石星、最后一件耗尽、有星后无星不串味、残留模板剥离与空 tag 置 null、模板隔离、非冰箱子类透传）；`logs/latest.log` 已记录 `Patched class: com/mrcrayfish/furniture/refurbished/blockentity/ProcessingContainerBlockEntity`，且用户已完成完整重启后的游戏内实测通过。

## Ratatouille / 机械炸锅品质（050x）

| 文件 | 状态 | 具体改动 | 影响 |
|---|---|---|---|
| `org/forsteri/ratatouille/content/squeeze_basin/SqueezeBasinBlockEntity.badiff` | 已生成，待游戏内回归 | `process()`：扣料前仅采样槽 0 品质（无槽 1 回退）；`acceptOutputs` 前对首个产物 `QualityUtils.applyQuality`。 | CDC SqueezeBasin mixin 注入点在 2.2.16j 失效。 |
| `org/forsteri/ratatouille/content/frozen_block/FrozenBlockEntity.badiff` | 已生成，待游戏内回归 | `tick()`：`getResultItem` 后先 `ItemStack.copy()`，再 setCount；`setItem` 前 `applyQuality(getQuality(input))`。 | 替代原 KubeJS tick/`persistentData` 方案；避免共享配方模板串品质。 |
| `com/pyzpre/createbitterballen/block/mechanicalfryer/MechanicalFryerEntity.badiff` | 已生成，待游戏内回归 | 对齐 CDC fryer mixin：`getStackInSlot(0)` 后、`shrink` 前 `copy()` 快照；`insertItemStacked` 前对产物套品质。 | 050x 仍注册失效的 DeepFryingRecipeMixin；整堆耗尽时仍能继承。 |
| `org/forsteri/ratatouille/content/demolder/MechanicalDemolderBlockEntity.badiff` | 已生成，对齐 CDC 2.2.16s | `tryProcessOnBelt`：`RecipeApplier.applyRecipeOn` 存入 `outputs` 后，按传送带输入 `stack` 剥掉产物 `quality_food` 再 `applyQuality`（无效/空输入写成 NONE）。 | QF 的 RecipeApplierMixin 会改共享模板并掷骰；`applyQuality(stack, quality)` 不覆盖已有品质，必须先剥离。 |
| `io/github/jasonsimpart/createdelightcore/mixin/refurbished_furniture/FryingPanBlockEntityMixin.badiff` | 已重建，静态验证通过，待完整重启回归 | 从冻结 CDC 2.2.16j 原始 class 经 ClassNode → ClassWriter(0) 归一化后生成 MemoryDiff；`storeInput` 的 `@At` 直接指向 `ItemStack;m_41774_(I)V`，`remap=false`；`@Inject` 保持 `remap=false` 并增加 `require=1`。保留扣料前 copy、`@Share("input")`、`stored == null` 守卫与 `applyQuality(stack, List.of(stored), null)`。 | 2.2.16j 的该 mixin refmap 只有 setItem 映射、缺 shrink 映射，旧补丁仅改 `@At(remap=true)` 仍零命中，null-guard 导致普通熟片而不崩溃。2.2.16t 则含 shrink 映射，不能只比较 mixin class。仍 patch CDC mixin，不修改家具本体或升级 CDC。 |


目标 JAR：`create_ratatouille-1.20.1-1.3.8.jar`、`create_bic_bit` 当前包内版本。基线按 HotaiTransformer 归一化；FrozenBlockEntity MemoryDiff 往返一致。

### 家具煎锅 SRG 修正验证（2026-11-07）

- 基线 CDC 2.2.16j JAR SHA-256：`de9e0ddad0b13bc34a9f1a7caaa79256d4403af9af0488e9dcef15e5800d9e36`；补丁从原始 class 重建，不叠加旧 badiff。
- 新 badiff SHA-256：`87ed8a4acf06d8a139f376e228415575f43916ffebba9006742780e4091e56da`（612 字节）；MemoryDiff 序列化重放逐字节等于 after.class，ASM 结构与 BasicVerifier 通过。
- 还原后的 `@Mixin` 仍指向 `com.mrcrayfish.furniture.refurbished.blockentity.FryingPanBlockEntity`；家具 1.0.20 的 `onCompleteCooking` 中精确匹配 `ItemStack.m_41774_(I)V` 一处。`require=1` 防止以后零命中静默跳过品质。
- 完整退出并重启 050x 后，用整数品质 `{quality_food:{quality:1}}` 的生鲶鱼片验证铁品质熟片，再用无品质生片确认不会继承上次品质；不能用 KubeJS reload 代替客户端重启。当前验证不等于已完成游戏内回归。

## CDC OEI 标签镜像空操作（050x）

### CDC OEI 标签镜像空操作（050x）

目标：`io/github/jasonsimpart/createdelightcore/mixin/Minecraft/OEITagMirrorMixin.badiff`，绑定冻结 CDC `2.2.16j` 的 `Create-Delight-Core-1.20.1-dev.jar`（SHA-256 `de9e0ddad0b13bc34a9f1a7caaa79256d4403af9af0488e9dcef15e5800d9e36`）。不替换冻结的 CDC JAR，也不改变子模块指针。2.2.16j 的该 mixin 仍使用 `@Shadow directory`（生产字段为 `f_13449_`），早于 Core [#163](https://github.com/Jasons-impart/Create-Delight-Core/pull/163) 的构造参数捕获修复。

OEI 1.0.10 已通过上游 [OneEnough#15](https://github.com/Tower-of-Sighs/OneEnough/pull/15) 在 `com.mafuyu404.oneenoughitem.mixin.TagLoaderMixin` 中于深层替换后写入真实物品标签（source 为 `oneenoughitem:tag_mirror`）。若继续让 CDC mixin 运行，只会再追加 `createdelightcore:oei_tag_mirror` 重复条目。本补丁在 `createdelightcore$mirrorOeiItemTags` 方法体开头直接 `RETURN`，构造/`@Shadow` 与 `isOeiDeeperReplaceEnabled` / `loadOeiMappings` / `tryMirrorItem` 保持原样，但注入方法不再调用它们，因而不会再写入镜像条目。

- 基线 CDC 2.2.16j JAR SHA-256：`de9e0ddad0b13bc34a9f1a7caaa79256d4403af9af0488e9dcef15e5800d9e36`；补丁从原始 class 经 `ClassReader → ClassNode → ClassWriter(0)` 归一化后生成 MemoryDiff，不叠加旧 badiff。
- 新 badiff SHA-256：`9422450720abdd924001754e6dbe7623ac2ec5c4b575882de851426bf088548d`（10236 字节）。MemoryDiff 序列化后再次反序列化重放，逐字节等于 after.class；`createdelightcore$mirrorOeiItemTags` 经 ASM `BasicVerifier` 校验，仅含一条 `RETURN`（`maxStack=0`，`maxLocals=3`）；其余方法的 textify 与原始 class 一致。
- 本补丁必须与 OEI 1.0.10 一并进入 050x。若只套空操作、包内仍是 OEI 1.0.7-hotfix，会失去标签镜像。跟踪 [Remake #2140](https://github.com/Jasons-impart/Create-Delight-Remake/issues/2140)。游戏内复核（鱿鱼、`#minecraft:fishes`、填充鹦鹉螺壳、东北乐事标签）待合并后进行。

## 服务器崩溃兼容补丁

生成状态区参考 2026-11-17 专服 JAR 与日志。

生成器、回归与版本/摘要证据见 [server-stability-fixes](../../../scripts/server-stability-fixes/README.md)。四项补丁均经真实 Hotai 首次转存、MemoryDiff apply/undo、DiffTransformer 重放及 JVM/ASM 校验；测试中的游戏 API 为替身，不能替代完整游戏场景回归。

| 补丁（相对 `hotai/`） | 目标版本 | 修改方法与语义 | 验证与边界 |
|---|---|---|---|
| `com/buuz135/functionalstorage/world/EnderSavedData.badiff` | Functional Storage 1.2.14 | `getInstance(LevelAccessor)` 保留 ServerLevel 跨维度主世界 SavedData；用 Forge dist 和通用 Level 标志识别真实客户端，移除 ClientLevel 类型引用；虚拟 Level 每次返回独立临时管理器，非 Level/null 返回 null。蓝图导出会清空抽屉暂存库存，因此不能把虚拟世界接到真实频率或直接返回 null。 | #2614；原类专服错误复现；完整修复类 1,015 次断言，200 次虚拟导出隔离、真实持久化/重载与客户端缓存通过。原蓝图游戏内操作待回归。 |
| `com/lowdragmc/mbd2/api/recipe/RecipeLogic.badiff` | Multiblocked2 1.0.38.a | `handleFuelRecipe()` 中 `modifyFuelRecipe` 返回 null 表示取消，新增空值分支跳过候选；全取消返回 false，不扣燃料，保留后续有效候选及已有燃烧流程。 | #2616；原真实方法复现 NPE，修复后 30,201 次断言；包括 10,000 个取消 tick、条件/IO/替换配方/时长。两条指令以外的标准化字节码不变。 |
| `com/loliball/appliedcreate/p2p/StressP2PTunnelPart.badiff` | Applied Create 1.1.6 | `scheduleForNextTick` 和其排队 lambda 入口在 `isStopped() || !isRunning()` 时返回，防止停服 tick 冻结后回调持续自我入队；同时拦截新任务与已排队任务。不能只检查 isRunning，崩溃退出时 stopped 可能已置位而 running 仍为 true；不能使用普通保存标志。 | #2617；原方法 10,000 次轮询仍剩一个任务；修复后 10,000 个停服任务全部清空，无回调/再入队；正常和延迟回调仍一次。服务器正常停服与第二次启动通过，未主动制造生产服崩溃，也不保证其他停服来源均修复。 |
| `com/teamtea/eclipticseasons/common/core/snow/WeatherStatusKeeper.badiff` | Ecliptic Seasons 0.13.8.1 | 只将 `updateBiomeWhenEndTick` 的 `serverLevel.getRandom().nextInt(20)` 替换为 `ThreadLocalRandom.current().nextInt(20)`；保留 1/20 节流、积雪/降雨记录与缓存失效。世界随机序列和具体抽样结果会改变；不禁用节气、物理积雪或作物湿度。 | #2619；8 线程 400,000 次调用不访问世界 RNG；记录变化、缺失天气和缓存行为检查通过。0.13.8.1 与 0.15.5 分别读取实际 JAR 生成并重放，目标 class 摘要相同，差分因此相同；其他 JAR 升级仍必须重新验证。未定位另一个共享 RNG 调用者，不代表全部异步世界访问已修复。 |

运行参考：2026-11-16 专服已加载四类补丁、保存世界，并于 21:44 正常停服、21:46 再启动。本节记录的线下验证及服务器参考不等于完整 main 整包回归。目标模组升级或对应方法上游修复后，对照生成清单复核并移除/重建补丁；不覆盖叠加其他转换器后未经验证的新字节码。
