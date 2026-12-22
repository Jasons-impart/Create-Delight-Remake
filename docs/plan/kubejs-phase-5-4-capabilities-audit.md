# 5.4 公共能力与依赖调查清单

本清单为 [PR #2659 后续计划](kubejs-cdc-refactor-roadmap.md) 第 5.4 阶段的正式交付，用于决定第六阶段（6.1–6.6）哪些能力应复用、抽取、留原模块或暂缓。

## 1. 快照、扫描范围与证据边界

- **代码快照**：整合包分支 `codex/kubejs-layout-phase5` @ `35486237`，CDC 子模块 `dc492c6e`。
- **CDC Java 扫描范围**（基础路径 `CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/`）：
  - `compat/` 下全部 17 个领域子包（含 `alcohol/`、`kaleidoscopetavern/`、`creategearsandtavern/`、`ldlib/`、`northeastchinadelight/`、`jei/`、`ali/` 等）。无独立 `kubejs/` 顶层包，桥接类按领域放置。
  - `content/util/` 全部 9 个公共工具类。
  - 6.1 三大数据管理器：`OrderDataManager` / `OrderDataKubeBridge`、`SnowmanCoolerFuelManager`、`ConfigurationModuleManager`。
  - 固定容器、酒桶、雪克杯、醋瓶、品质与货币相关 Mixin 和消费者。
- **KubeJS 扫描范围**：
  - 三端 `00_java_classes.js`（均 `priority: 1200`）：启动端挂载 45 个顶层类（另含 `CDLightmansCurrencyApi` 11 字段与懒加载 10 个 Tetra GUI 类），服务端挂载 110 个类，客户端挂载 22 个类。
  - 全仓非注释 43 个 `global.*` 跨端符号与启动期静态注册入口。
  - 固定容器、酒类配方、品质 NBT 直接读写、`FluidIngredients`、订单提交存储、MBD2 全部 14 个机器事件脚本、`MoneyUtil`、价值数据、消耗品效果与 JEED、三端 `TetraUtil` 与冶金 `superheat` 分支。
- **证据级别与遗漏说明**：
  - 本清单**全部新增结论均为源码静态核查（源码推断）**；引用前序实机/离线结果时均单独标明「5.2/5.3 报告」。
  - **已知遗漏**：未反编译第三方模组 JAR（如 Create、QFF、Lightman's Currency、CGT 的内部实现）；未执行专服 + 客户端双端联机实测（专服下 `difficultyCache`、`CDOrderSupplyStatus`、`OrderDataManager` 空表等结论均基于代码路径推断）。

## 2. 公共能力与迁移决策总表

| 能力 | 定义与消费者 | 端与时序 | 已有接口 | 复用、抽取、留原模块或暂缓 | 依赖与风险 | 优先级 | 验证和回退办法 |
|---|---|---|---|---|---|---|---|
| **6.1a 服务端可重载数据包管理器** | `OrderDataManager`（桥接 `OrderDataKubeBridge`，KubeJS 11 个调用文件）、`SnowmanCoolerFuelManager`（2 个 JSON + 1 个标签脚本）、`ConfigurationModuleManager`（5+27 个 JSON + 锻造台/充能配方） | 服务端 `SimpleJsonResourceReloadListener`（`ForgeEventsHandler.addReloadListeners`），支持 `/reload`；同步方式各异（见第 3 节） | 各自的 `apply()` 重建不可变集合；`OrderDataKubeBridge.version()` 供 JS 感知重载；`SyncFuelMapsPacket` 同步雪人冷却燃料 | **复用现有模式 + 局部补齐**：不强行统一三套差异巨大的同步机制；按需补齐重复键告警与单条失败隔离 | `OrderData` 与 `SnowmanCoolerFuelManager` 重复键静默覆盖；`ConfigurationModuleManager.modes` 按 List 存不按 ID 去重；专服客户端 `OrderDataManager` 为空依赖 KubeJS 读本地 JSON 兜底 | **P1** | 用合法、重复、缺字段、连续 `/reload`、断线重连测试 `SnowmanCoolerFuelManager`；失败回退单管理器改动 |
| **6.1b 启动期冻结注册表与 `global.*` 静态表** | `ItemFluidContainers`、`TavernBarrelRecipes`、`AlcoholDrinks`；KubeJS `value_data.js`、`loot_data.js`、`goods_registry.js`、`order/{system,reputation,rewards}.js`、`state/difficulty.js` | 启动期构建/冻结，不随 `/reload` 重载（例外：`CreateDelight.goodsMap` 在启动期建容器、服务端 `/reload` 原地 `.put()`） | `ItemFluidContainers.onLoadComplete` 冻结；`AlcoholDrinks` 与 `TavernBarrelRecipes` 静态注册 | **留原模块 + 局部修 `/reload` 残留**：启动期静态表保留原处，修复 `CreateDelight.goodsMap` 重载不清旧键 | `alcohol_value_data.js`（`priority: -100`）强依赖 `value_data.js`（默认 `0`）；`goodsMap` 重载残留旧键 | **P1** | 冷启动对照注册项数量；`/reload` 前后比对 `goodsMap` 键集合 |
| **6.2a 固定流体容器能力与酒桶出料资格隔离** | CDC：`ItemFluidContainers`、`FixedItemFluidHandler`、`ItemStackFixedFluidMixin`、`TavernBarrelFluidOutput`、`ShakerQualityMixin`、`SeasoningBottleFluidMixin`。KubeJS：`04_alcohol_fluid_containers.js`（常规环境登记 55 项；无 CGT 时 75 项；含醋/可乐/汤力水 3 个非酒类对照） | 启动期 `registerIfPresent`，`FMLLoadCompleteEvent` 冻结并探测原生能力；运行时 `ItemStack.getCapability` 先查原生再回退固定 Handler | `ItemFluidContainers.registerIfPresent`/`find`/`findForItem`；`FixedItemFluidHandler`（只排不充、整份排液、直读物品品质不调 `applyEmptyingQuality`） | **抽取/解耦**：将固定容器通用机制与酒类业务、酒桶出料资格分离，独立控制 `TavernBarrelFluidOutput.select` 准入 | 登记普通饮品到 `ItemFluidContainers` 可能意外改变酒桶出料资格；`SeasoningBottleFluidMixin` 与 `ShakerQualityMixin` 均依赖同一映射 | **P0** | 隔离前后对比 `cola`/`tonic_water`/`vinegar` 及 CGT 酒的酒桶资格；核对四档品质、单件/堆叠、模拟无副作用、仅返一次空容器；回退先撤调用与登记再退 CDC |
| **6.2b 瓶装/倾倒配方与流体标签辅助** | `alcohol_bottling`（`features/alcohol/recipes.js:11`）、`pouring`（`util/recipes/respite.js:33`，仅 2 处有效调用）、`glass_bottle_recipes`（5.3.3 已迁 15 对）、`FluidIngredients`（`util/recipes/ingredients.js:10`，42 处生效调用、24 个文件、7 个标签，第 3 参数 `tag` 0 使用） | 服务端配方加载期（`ServerEvents.recipes`） | `glass_bottle_recipes`、`pouring(missingOnly)`、`FluidIngredients(fluidTag, amount, tag)` | **复用现有映射与工具**：逐瓶排查 6.2 所列 7 对玻璃瓶（Collectors Reap 4 + Cosmopolitan 3）后按模组分批扩能力；保留 `FluidIngredients` 现状 | 禁止扫描配方自动补全容器或反向配方；保留单向、额外返物与龙血历史 ID | **P0/P1** | 每次扩展只试 1 件（如 `collectorsreap:limeade`），对照配方数量/ID/类型不增减、无意外倾倒或酒桶出料 |
| **6.2c 跨模块品质 NBT 清理与拷贝** | KubeJS 直接清理：`mechanic_grinding_wheel.js:16,20-24`、`absorber.js:10,13-15`、`entity_drop_quality.js:7,9-11`（含屠宰胴体例外）。直接读写：`popsicle.js:41-44`（手写拷贝 `quality_food` NBT）、`chocolate.js:31-37`（调 `$QualityUtils`）、`crops.js:7`（直接判 `nbt.contains("quality_food")`）。CDC：6 处内联清理 + `QualityFoodMixin` 私有清理 + 3 处调 `QualityFoodFluidsApi.clearItemQuality` | 服务端事件/机器 Tick 与客户端 Tooltip；CDC Mixin 内部 | `QualityFoodFluidsApi.clearItemQuality`（前置 QFF）；`QualityFoodUtil`（暂无对外静态清理/拷贝方法） | **抽取**：统一复用 QFF `clearItemQuality` 或由 CDC `QualityFoodUtil` 暴露公开静态 `clearQuality` / `copyQuality`，消除 3 处 JS 与多处 Java 内联清理 | `entity_drop_quality.js` 排除屠宰胴体、`mechanic_grinding_wheel.js` 模拟插入成功条件须留在原模块 | **P0** | 逐项核对 4 档品质、无关 NBT 保留、空 NBT 移除、`butchercraft:*_carcass` 例外；回退恢复原 JS 内联 |
| **6.3 物品储存与安全转移** | 订单提交 `submission/storage.js`；MBD2：`life_matter_extractor.js`、`mechanic_grinding_wheel.js`、`mechanical_craft_encoder.js`、`greenhouse_builder.js`、`sell_bin.js`、`mortar.js`、`assembly_line.js`、`reactor_controller.js`；特殊非标准 `butchery_room.js` | 服务端机器 Tick / 交互钩子；内部 Trait 用 `ItemTransferHelper` + 4 参 `extractItem`，外部用 `ForgeCapabilities.ITEM_HANDLER` + 3 参方法 | CDC **无通用安全转移工具类**，仅有 LDLib `CDItemTransfer` / `DistinctItemStorage` 及透明修复 `ItemTransferHelperImplMixin` | **局部抽取 + 单点修复**：先修 `submission/storage.js` 快照不继承 `filter`/`slotLimit` 的缺口；再评估是否抽取轻量安全转移辅助 | `mechanical_craft_encoder.js` 未检查输出余量；`sell_bin.js:86` 处 `insertItem` 在不可达分支；快照与真实容器规则差异可能导致误判可插入 | **P1** | 空仓、满仓、部分接收、模拟后库存变化与中断测试，核对物品总数守恒；回退还原单调用点 |
| **6.4a 货币支付与扣款** | JS：`startup_scripts/util/money.js`（`global.MoneyUtil`，业务仅用转换/估价/发放，**0 处**调 `extractPlayerMoney`）。Java：`content/util/MoneyUtil.java`（被 `SupplyCommissionBlockEntity`、`OrderBoardState`、`TeleportHandler`、`WaystoneButtonMixin` 等 6 个类调用） | 启动端工具被三端引用；Java 工具被服务端/菜单/GUI 调用 | CDC `MoneyUtil`：`baseCoinNumberToCoinValue`、`playerCanAfford`、`extractPlayerMoney`、`insertPlayerMoney` | **复用 CDC `MoneyUtil`**：JS `extractPlayerMoney` 存在语义反转 Bug（详见第 5 节），改为委托或移除冗余实现 | Lightman's Currency `extractMoney` 返回值语义为「未扣完余量」而非「已扣除金额」；保留 JS 独有的 `convertBaseValueTo*` / `calculateFoodValue` | **P1** | 用余额不足、足额、部分失败与退款核对扣前扣后余额，避免重复退款 |
| **6.4b 原料/酒类估价与出货准入** | `startup_scripts/features/alcohol/alcohol_value_data.js`（导出 `AlcoholValueDict`[0 外部直读]、`AlcoholItemIdSet`、`AlcoholQualityMultipliers`[1,2,4,8]，回写 `FoodIngredientValueDict`）；消费者为 `procurement.js`、`money.js:115,145-151`、`oneenoughvalue/{base_value,recipe_handler}.js`、`sell_bin.js`、`items.js` Tooltip | 启动端构建（`priority: -100`），供服务端出货箱/OEV 与客户端售价 Tooltip 读取 | `global.FoodIngredientValueDict`、`global.AlcoholItemIdSet`、`global.AlcoholQualityMultipliers` | **留原模块**：估价公式、拓扑迭代与品质倍率属整合包平衡规则，不迁 CDC Java | 成本登记不授予出货资格（已排除 `kwas_chlebowy`、软饮与果汁桶）；`alcohol_value_data.js` 依赖加载优先级 | **P1** | 若调整公式，单独以同一样本对照出货价、OEV 推导值与 Tooltip 显示；不与重构混批 |
| **6.5 消耗品效果与展示** | CDC：`AlcoholDrinks`（消费者含 `AlcoholConsumptionMixin`、`FireAleEffectMixin`、`ThrownPotionDrunkMixin`、`TavernQuality`、`AlcoholTooltips`、`AlcoholJeedClientRecipes`）、`TavernJeedRecipes`。KubeJS：`alcohol_effects.js`、`04_alcohol_fluid_containers.js`、`features/alcohol/jeed.js`、`03_tavern_jeed.js`、`util/recipes/jeed.js`、`tooltips/{tavern_base_colors,world_liquor_memes}.js` | 实际施加仅服务端 `!level.isClientSide`；展示仅客户端 `Dist.CLIENT`；JEED 缺失时 `prelude` 与 `!Platform.isLoaded("jeed")` 保护专服，客户端 `AlcoholJeedClientRecipes` 本地补齐 | `AlcoholDrinks.register*`、`registerTooltipEffect`（仅展示不施加）、`TavernJeedRecipes` | **复用现有 CDC 机制，暂缓再抽取**：职责边界已清晰，仅补一轮专服/客户端对照回归 | `fire_ale` 同时依赖 `FireAleEffectMixin` 屏蔽原生动作；专服无 JEED 与客户端有 JEED 需实机确认同步不缺失 | **P1** | 选 1 种酒 + 1 种软饮对照实际效果/等级/时长/Tooltip/JEED 来源（覆盖无 JEED 专服场景） |
| **6.6a 三端 Tetra 装备效果安全查询** | 启动端 `startup_scripts/util/tetra.js`（1 处调用：`item_capabilities.js:3`）、客户端 `client_scripts/util/tetra.js`（0 活跃调用）、服务端 `server_scripts/mods/tetra/effect/util.js`（11 个调用文件） | 三端各自独立加载，绑定各端 `00_java_classes.js` 中的 `$ModularItem`/`$IModularItem` 与 `$ItemEffect` | 服务端已有空值防护及 `getArmorEffectLevel` / `getHeldEffectLevel`；启动/客户端无空值防护 | **修复差异 + 保留分端入口**：修复启动/客户端 `getEffectFromKey(key)` 参数 Bug 并补空值防护；客户端无活跃调用，评估迁至第 8 阶段清理 | 三端 Java 类与加载域隔离，不宜强行合并为跨端单例 | **P2** | 测试空装备、未知效果、有效装备及 `item_capabilities.js`、`entity_loot.js` 表现 |
| **6.6b 机器资源管理** | `util/reactor.js`、`util/energy.js`（0 调用）、MBD2 14 个事件脚本（核反应堆与控制器、水电站、离心机、砂轮、契约执行器、装配线、研钵等） | 服务端 MBD2 钩子 + `ForgeCapabilities` + `customData` | `ReactorUtil`、`KineticBlockEntity`、`ContentModifier`、`markLastRecipeDirty` | **暂缓跨机器抽取**：各机器暂停/恢复与资源模型高度异构（空配方、转速、火焰状态、`progress--`）；`energy.js` 移交第 8 阶段清理 | 过度抽象容易破坏反应堆引爆、热量公式及装配线部件顺序校验 | **P2** | 仅清理死文件 `energy.js` 时确认全仓与外部无引用；其他保持原位 |
| **跨端桥接与 `global.*` 状态同步** | 三端 `00_java_classes.js`；核心跨端符号 `Order`（91 引用）、`MoneyUtil`（23 引用）、`FoodIngredientValueDict`（12 引用）、`CDOrderMarketSaturation`、`difficultyCache`、`CDStartupJavaClasses`、`CreateDelight.goodsMap`、`CDServerJavaClasses`、`CDVinegar`、`CDAlcoholDrinks` | 启动端建表，服务端/客户端读或写；仅 `CDOrderMarketSaturation` 有 `NetworkEvents` 同步（每 200t） | 无统一跨端状态同步框架 | **按缺陷逐项收敛**：优先处理专服 `difficultyCache` 失效、`CDOrderSupplyStatus` 悬空读及反向跨端读取 `CDServerJavaClasses`/`CDStartupJavaClasses` | 集成服共享 JVM 掩盖跨端同步缺陷，专用服务器下表现与单机不同 | **P1/P2** | 逐项在「专服 + 客户端」双端验证；每项单独提交与回退 |

## 3. 数据来源、生命周期、副作用与同步边界对照

| 对象 | 数据来源 | 状态所有者 | 初始化 / 冻结 / 重载时机 | 读写副作用 | 客户端同步方式 | 证据级别 |
|---|---|---|---|---|---|---|
| `OrderDataManager` | 数据包 `data/*/createdelightcore_order/*.json` | 服务端 CDC 静态不可变 `OrderData` + `volatile long version` | `addReloadListeners`，支持 `/reload` | 重建 `OrderData` 并递增 `version`；KubeJS 经 `ensureDataLoaded()` 刷新缓存 | 无全量字典包；由菜单/业务包（如 `SyncOrderBoardPacket`）下发结果；专服客户端靠 KubeJS 读本地 JSON 兜底 | 源码推断 |
| `SnowmanCoolerFuelManager` | 数据包 `data/*/snowman_cooler_fuel/*.json` + 物品标签 | 服务端 CDC 静态不可变 `Map<Fluid, Fuel>` | `addReloadListeners`，支持 `/reload` | 重建映射；非法单条跳过记 `ERROR` | `onDatapackSync` 发 `SyncFuelMapsPacket` → `ClientFuelCache.COOLER_MAP` → 刷新 JEI；登出清空 | 源码推断 |
| `ConfigurationModuleManager` | 两个数据包目录（`configuration_modules` / `configuration_module_modes`） | 服务端 CDC 不可变 `definitions` 与按 `sortIndex,id` 排序的 `modes` | `addReloadListeners`，支持 `/reload` | 登录与 `/reload` 调用 `refreshPlayerModules` 改写玩家物品栈 NBT 并 `broadcastChanges()` | 无全局字典包；客户端只读物品栈 NBT 快照，切模式发包到服务端校验写回 | 源码推断 |
| `ItemFluidContainers` | KubeJS `04_alcohol_fluid_containers.js` 调 `registerIfPresent` | CDC 静态 `DEFINITIONS` → `volatile Map<Item, Rule> rules` | 启动期登记，`FMLLoadCompleteEvent` 冻结，不随 `/reload` 变更 | 冻结后对每条规则试排原生能力打 `WARN`（不覆盖原生）；运行时 `ItemStackFixedFluidMixin` 缓存 `LazyOptional` | 双方在启动期各执行相同脚本各自冻结 | 源码推断 + 5.3.3 实机核对 7 对缺失原生能力 |
| `TavernBarrelFluidOutput` | CGT 原生查询（优先）或 `ItemFluidContainers.find` | 挂于 `TavernBarrelBatch`（NBT `createdelightcore:barrel_quality` v4） | 初酿开始创建快照，初酿结束填充流体，陈酿结束更新品质 | 初酿拦截原生槽输出；`transferServing` 加 `delivering` 重入锁，先交付后扣液 | 每次变化或每 20t `setChanged()+refresh()`；CGT 经 `CgtBarrelVisibilityMixin` / `CgtBarrelDrainMixin` 可见 | 源码推断 |
| `AlcoholDrinks` | KubeJS `alcohol_effects.js` 与 `04_alcohol_fluid_containers.js` | CDC 静态 `PROFILES` / `FLUIDS` | 启动期（`ItemEvents.modification` / `postInit`） | `alcohol_effects.js` 移除原食物醉酒类效果；实际施加仅 `!level.isClientSide` | 双方启动期各自注册；客户端只消费 `tooltipEffects` / `AlcoholJeedClientRecipes` | 源码推断 |
| `global.Order` | `system.js` + 子文件 + `OrderDataKubeBridge` / JSON 兜底 | 启动端创建，服务端 `whitelist.js:125`加载期覆写方法 | `priority: 1000 → 950 → 900`；数据部分随 `version` 刷新 | 反向引用 `global.CDServerJavaClasses.$UUID`（有判空） | 各端本地构建；市场饱和度靠 200t 网络包同步 | 源码推断 |
| `global.difficultyCache` | 启动端 `state/difficulty.js:1` 初始化为 `0`，服务端 `improvedmobs/system.js:15,53` 更新 | 启动端变量，服务端写入 | 启动初始化 + 服务端运行时更新 | **无同步副作用** | **无网络包同步（专服客户端恒为 `0`）** | 源码推断 |
| `global.CreateDelight.goodsMap` | 启动端创建 `Utils.newMap()`，服务端 `goods_quality_handlers.js:11` `.put()` | 启动端共享 Map 实例 | Startup 建容器，Server `/reload` 写入 | **`/reload` 不清理旧键** | 仅服务端使用或同 JVM 共享 | 源码推断 |

## 4. 6.1–6.6 首个可独立验证用例与建议顺序

| 阶段 | 首个可独立验证用例 | 验证重点 | 备注 |
|---|---|---|---|
| **6.1** | `SnowmanCoolerFuelManager`（仅 2 个 JSON + `SyncFuelMapsPacket` + JEI 联动） | 合法、重复流体、缺字段/非法数值、连续 `/reload` 2 次、断线重连后 JEI 与方块实体同步 | 顺手修复 `CreateDelight.goodsMap` `/reload` 清旧键 |
| **6.2** | ① 隔离 `TavernBarrelFluidOutput.select` 出料资格（以 `cola`、`tonic_water`、`vinegar` 作对照）；② 固定容器扩项首个试水 `collectorsreap:limeade`（先排后装）；③ CDC/QFF 统一品质清理入口替换 `mechanic_grinding_wheel.js` / `entity_drop_quality.js` / `absorber.js` | 普通饮品登记不改变酒桶出料或触发醉酒；四档品质、单件/堆叠、模拟无副作用、只返一次空瓶；胴体例外保留 | **建议优先切入（P0）** |
| **6.3** | `submission/storage.js` 的 `createOrderSubmissionStorageSnapshot`（或 `life_matter_extractor.js`） | 补齐快照对原 trait `filter`/`slotLimit` 的继承，测空仓/满仓/部分接收/模拟后变化/中断守恒 | 不一次性重写全部 14 个 MBD2 脚本 |
| **6.4** | JS `global.MoneyUtil` 支付方法统一委派至 CDC `MoneyUtil` | 余额不足、足额、部分失败与退款；确认 `extractPlayerMoney` 返回值语义一致 | `alcohol_value_data.js` 留原模块 |
| **6.5** | 选 1 种现有酒 + 1 种软饮（`cola`）做专服/客户端对照回归 | 实际效果/等级/时长/Tooltip/JEED 来源（覆盖无 JEED 专服） | 暂缓结构抽取 |
| **6.6** | Tetra：修复启动端/客户端 `getEffectFromKey` 并验证 `item_capabilities.js:3`、`entity_loot.js:41` | 空装备、未知效果、有效装备 | 机器资源管理暂缓抽取，`energy.js` 移交第 8 阶段清理 |

## 5. 路线图「单独核查的差异」与新发现跨端风险

### 5.1 既有三项差异（源码已坐实，待另批修复与验收）

1. **冶金 `"superheated"` vs `"superheat"`（确认存在不一致）**：
   - `kubejs/server_scripts/mods/createdelightcore/recipes.js:165-170` 调用 `metal_production_line_3` 传入 `"superheated"`；全仓没有任何调用传入 `"superheat"`。
   - `kubejs/server_scripts/util/recipes/metallurgy.js` 中 5 处函数（`metal_production_line` L32、`_2` L80、`_3` L118、`_6` L174、`_7` L221）均写为 `if (heat == "superheat") bulk.minHeatRequirement(9)`，因此批量熔融配方始终保持最低热量 `6`（L116）。需先确认策划预期是 `6` 还是 `9`，再另批修正。
2. **扣款 `extractPlayerMoney`（确认 JS 存在语义反转 Bug，当前 0 调用）**：
   - Lightman's Currency `IMoneyHandler.extractMoney` 返回**未扣完的剩余金额（remainder）**。
   - CDC `MoneyUtil.java:21-27` 判 `remainder != null && remainder.isEmpty()`（**正确**）；JS `money.js:27-34` 判 `extracted != null && extracted.containsValue(coinValue)`（**反转 Bug**，全额成功时反而返回 `false`）。全仓目前无脚本调用 JS 版 `extractPlayerMoney`。
3. **装备 `getEffectFromKey(key)`（确认启动/客户端存在参数 Bug，当前 0 调用）**：
   - 启动端 `kubejs/startup_scripts/util/tetra.js:38-40` 与客户端 `kubejs/client_scripts/util/tetra.js:38-40` 形参为 `(key)`，函数体误引用未定义变量 `effect`（且两文件均缺空值防护）。
   - 服务端 `kubejs/server_scripts/mods/tetra/effect/util.js:44-46` 正确使用 `key` 并具备完整空值防护。全仓目前无 `getEffectFromKey` 调用点。

### 5.2 新发现跨端风险（建议随 6.x 或独立 fix 分批处置）

1. **`global.difficultyCache` 专服无同步**：启动端 `state/difficulty.js:1` 初始化为 `0`，服务端 `improvedmobs/system.js:15,53` 更新，客户端 `render/render_difficulty_gui.js:9` 读取，全仓无网络包同步。专用服务器下客户端恒为 `0`。
2. **`global.CDOrderSupplyStatus` 悬空读取**：客户端 `client_scripts/features/order/market_and_tooltips.js:54` 读取该字段，但 `kubejs/` 与 `CDC-mod-src/src/` 均无任何写入或同步代码，返回值恒为 `undefined`。
3. **`global.CreateDelight.goodsMap` `/reload` 不清旧键**：启动端创建共享 Map，服务端 `goods_quality_handlers.js:11` 仅 `.put()` 覆盖不清理。
4. **跨端读取他端 Java 类表**：启动端 `features/order/reputation.js:129,131` 读取 `global.CDServerJavaClasses.$UUID`（有判空）；服务端 `mods/kaleidoscope_tavern/recipes.js:8` 读取 `global.CDStartupJavaClasses.$TavernBarrelRecipes`。

## 6. CDC 已有公共能力快速索引

避免后续在 KubeJS 或 CDC 中重复建设，常用已有能力位置如下：

- **`compat/` 主要业务子包**：`alcohol/`（`AlcoholDrinks`、`ItemFluidContainers`、`FixedItemFluidHandler`、`YoukaiBottleQuality`、`AlcoholTooltips`、`AlcoholJeedClientRecipes`）、`kaleidoscopetavern/`（`TavernBarrelRecipes`、`TavernJeedRecipes`、`TavernQuality`、`TavernBarrelBatch`、`TavernBarrelFluidOutput`、`TavernBarrelPour`、`TavernBarrelServing`、`TavernSplash`）、`creategearsandtavern/`（`CgtJeiFluidEntries`）、`createliquidfuel/`（`BlazeBurnerFuels`）、`fruitsdelight/`（`CustomFDFruits`、`LushConfitureFood`）、`northeastchinadelight/`（`PackVinegar`）、`ldlib/`（`CDItemTransfer`、`DistinctSimulation`、`DistinctItemStorage`、`DistinctItemDataSlot`）、`sophisticatedbackpacks/`、`createmetallurgy/`、`alexsmobs/`、`ali/`（9 个插件）、`jei/`（含 `anvil/`、`category/`、`utils/`）。
- **`content/util/` 9 个公共工具类**：`EclipticSeasonsUtil`、`FruitsDelightTreeQualityContext`、`MBD2RecipeQualityContext`、`MoneyUtil`、`QualityFoodBlockUseContext`、`QualityFoodHarvestContext`、`QualityFoodUtil`、`QualityHarvestAutomationContext`、`StorageRecipeQuality`。
