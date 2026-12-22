# 6.1.1 数据登记、校验与重载生命周期调查

本报告为 [PR #2659 后续计划](kubejs-cdc-refactor-roadmap.md) 第 6.1.1 项的正式交付。本批**只调查和记录**，未修改任何 Java 源码、KubeJS 脚本或数据包 JSON。

## 1. 快照、源码入口与证据边界

- **代码快照**：整合包分支 `codex/kubejs-layout-phase5` @ `3d3b477d`；CDC 子模块 `1.20.1` @ `dc492c6e`（整合包运行环境 JAR 为 `2.2.16zb`）。
- **核心源码入口**：
  - 事件总入口：[CreateDelightCore.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/CreateDelightCore.java)、[ModEventHandler.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/eventhandlers/ModEventHandler.java)、[ForgeEventsHandler.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/eventhandlers/ForgeEventsHandler.java)、[FuelCacheClientEvents.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/network/FuelCacheClientEvents.java)。
  - 订单数据：[OrderDataManager.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/content/order/data/OrderDataManager.java)、[OrderData.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/content/order/data/OrderData.java)、[OrderDataKubeBridge.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/content/order/data/OrderDataKubeBridge.java)、[data.js](../../kubejs/startup_scripts/features/order/data.js)、[goods_registry.js](../../kubejs/startup_scripts/features/order/goods_registry.js)、[goods_quality_handlers.js](../../kubejs/server_scripts/features/order/goods_quality_handlers.js)。
  - 雪人冷却器燃料：[SnowmanCoolerFuelManager.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/content/cooler/SnowmanCoolerFuelManager.java)、[SnowmanCoolerBlock.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/content/cooler/SnowmanCoolerBlock.java)、[SnowmanCoolerBlockEntity.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/content/cooler/SnowmanCoolerBlockEntity.java)、[SyncFuelMapsPacket.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/network/SyncFuelMapsPacket.java)、[ClientFuelCache.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/network/ClientFuelCache.java)、[CDJEI.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/compat/jei/CDJEI.java)、[SnowmanCoolerGameTests.java](../../CDC-mod-src/src/test/java/io/github/jasonsimpart/createdelightcore/content/cooler/SnowmanCoolerGameTests.java)。
  - 配置模块：[ConfigurationModuleManager.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/content/configuration/ConfigurationModuleManager.java)、[CycleConfigurationModePacket.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/network/CycleConfigurationModePacket.java)、[SelectConfigurationModePacket.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/network/SelectConfigurationModePacket.java)。
  - 固定流体容器：[04_alcohol_fluid_containers.js](../../kubejs/startup_scripts/features/alcohol/04_alcohol_fluid_containers.js)、[ItemFluidContainers.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/compat/alcohol/ItemFluidContainers.java)、[ItemStackFixedFluidMixin.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/mixin/ItemStackFixedFluidMixin.java)。
- **证据级别划分**：
  - **源码推断**：上列 Java/KubeJS 文件的静态调用路径与异常处理逻辑。
  - **自动化结果**（留存于本地忽略目录 `tmp-opencode/layout2659-611-lifecycle/`）：
    - `GameTestServer` 隔离回归（`.\gradlew.bat runGameTestServer --no-daemon -I src/test/humidity-regression.gradle`）：**106/106 全部通过**（含 `SnowmanCoolerGameTests` 8/8 与 `TavernFluidOutputGameTests` 原生能力保留用例），摘要见 `gametest-server.log`。
    - 离线 Java 探针（`CoolerFuelBaselineProbe.java` + 最小 `SafeRegistrate`/`ItemTags` 桩类）：直接调用已编译的 `SnowmanCoolerFuelManager.parseFuel(JsonObject)` 与 `ResourceLocation.compareTo`，输出 `cooler-fuel-baseline.json`。
    - 离线 Node `vm` 验证（`verify-js-lifecycle.cjs`）：核对 `04_alcohol_fluid_containers.js` 登记数与 `data.js` 本地 JSON 兜底及版本切换行为，输出 `js-lifecycle-baseline.json`。
  - **实机观察**：读取既有 `logs/latest.log`（冷启动进存档 + 连续 3 次 `/reload`），核对订单/配置模块重载计数、`glass_fluid_pipe` 单条隔离报错及 `ItemFluidContainers` 零重复执行。
- **未确认 / 待验项（留待 6.1.2 实测对比）**：
  1. **动态修改/删除燃料 JSON 后连续两次 `/reload`**：6.1.1 严禁修改数据包文件，需在 6.1.2 改前/改后实机执行两次 `/reload` 验证旧键清除、无中间态及 JEI 隐藏/恢复。
  2. **独立专用服务器 + 客户端双端联机**：登录、在线 `/reload`、退出、重连时 `SyncFuelMapsPacket`、服务端实际消耗、`ClientFuelCache.COOLER_MAP` 与 JEI 的实时一致性尚未在独立专服实测。

## 2. 事件总入口与生命周期对照总表

### 2.1 事件注册与执行顺序

1. **模组构造期**（`CreateDelightCore()` L44–54）：向 `modEventBus` 注册 `ItemFluidContainers::onLoadComplete`（`FMLLoadCompleteEvent`）与 `ModEventHandler.class`（`FMLCommonSetupEvent`）；向 `MinecraftForge.EVENT_BUS` 注册 `ForgeEventsHandler.class`（注：`ForgeEventsHandler` 同时带 `@Mod.EventBusSubscriber`，Forge `EventBus` 按 target 去重，实机每轮只触发一次）；调用 `CDNetwork.register()` 注册 `SyncFuelMapsPacket`（`PLAY_TO_CLIENT`）。
2. **启动脚本加载期**：KubeJS 依次按优先级加载 `00_java_classes.js`（`1200`）→ `04_alcohol_fluid_containers.js`（`1050`，顶层同步向 `ItemFluidContainers` 写入 `DEFINITIONS`）→ `data.js`（`900`，加载期立即执行一次 `reloadData()`）→ `StartupEvents.postInit`（仅给 CGT 酒调 `AlcoholDrinks.registerFluid`）。
3. **启动收尾期**（`FMLLoadCompleteEvent`）：`ItemFluidContainers.onLoadComplete` 调用 `event.enqueueWork(ItemFluidContainers::freeze)`，在主线程先解析并冻结 `rules` + 置 `frozen = true`，随后逐项执行原生能力探测 `checkNativeCapability`。
4. **服务端数据包加载/重载期**（`ForgeEventsHandler.addReloadListeners` L58–63）：严格按以下顺序注册 4 个 `SimpleJsonResourceReloadListener`：
   1. `SnowmanCoolerFuelManager.INSTANCE`（`"snowman_cooler_fuel"`）
   2. `OrderDataManager.INSTANCE`（`"createdelightcore_order"`）
   3. `ConfigurationModuleManager.MODULE_RELOAD_LISTENER`（`"configuration_modules"`）
   4. `ConfigurationModuleManager.MODE_RELOAD_LISTENER`（`"configuration_module_modes"`）
5. **数据包同步期**（`ForgeEventsHandler.onDatapackSync` L66–78）：
   - 单玩家登录/进服（`event.getPlayer() != null`）：调用 `refreshPlayerModules(event.getPlayer())`，并向该玩家单发 `SyncFuelMapsPacket`。
   - 全服 `/reload`（`event.getPlayer() == null`）：遍历全部在线玩家执行 `refreshPlayerModules`，并向 `PacketDistributor.ALL` 广播 `SyncFuelMapsPacket`。
   - **未同步项**：`OnDatapackSyncEvent` 与 `CDNetwork` 均**不下发** `OrderData` 全量表或配置模块 `definitions`/`modes` 全量表。
6. **客户端登出期**（`FuelCacheClientEvents.logout` L14–20）：监听 `ClientPlayerNetworkEvent.LoggingOut`，清空 `ClientFuelCache.COOLER_MAP`/`BURNER_MAP` 与 `GoggleBurnTimeTicker.clear()`，若 `ClientFuelCache.onUpdate != null` 则触发一次 JEI 隐藏刷新。

### 2.2 全链路生命周期对照表

| 对照对象 | 数据来源与键 | 谁能修改 | 何时生效 | 重复或非法条目处理 | 旧数据何时失效 | 客户端读取字段及副作用 |
|---|---|---|---|---|---|---|
| `OrderDataManager` → `OrderDataKubeBridge` → `data.js` | 数据包 `data/*/createdelightcore_order/*.json`；支持聚合文件（无 `/`）和分文件（`type/key`）7 类 | 数据包覆写；仅服务端 `apply()` 写 `data` 与 `version` | `AddReloadListenerEvent` / `/reload`；JS 仅在 `ensureDataLoaded()` 感知 `version` 变更后刷新 | 重复键按迭代顺序后写覆盖先写（`LinkedHashMap.put`）；未知 `type` 打 `WARN` 忽略；非法 JSON/空 key/空 `diversity`/非法 item ID/缺字段直接抛 `JsonParseException` 中止整轮 `apply` | 仅当新一轮 `apply()` 完整成功时原子替换 `data` 并 `version++`；无登出清理钩子 | 单人同 JVM 读共享 `global.Order`（悬停 tooltip 会调 `ensureDataLoaded()` 就地刷新）；专服客户端 `version` 恒 `0`，启动时用 `JsonIO.read` 读本地 JSON 兜底后永不重读；`supply_commission.js` 仅注册期读取不刷新 |
| `CreateDelight.goodsMap`（订单货物品质扩展表） | 启动端 `goods_registry.js` 建 `Utils.newMap()`；键为类别 ID（`string`），值为 `(ItemStack) => number` | 服务端 `goods_quality_handlers.js` 提供 `CreateDelightServerEvent.onCalculateGoodsQuality` 调用 `.put()`（**当前全仓 0 处业务调用**） | Startup 建容器；Server `/reload` 覆写 | `.put()` 静默覆盖同键 | **`/reload` 不执行 `clear()`，残留旧键** | `Order.getGoodsOrderProperty` 在 tooltip 渲染时调用；单人共享 JVM 可见服务端写入，专服客户端为空并回退 Java `OrderGoodsQuality.getQuality` |
| `SnowmanCoolerFuelManager`（流体冷却剂表） | 数据包 `data/*/snowman_cooler_fuel/*.json`；内存键为解析后的 `Fluid`（正式数据 2 条：`cryo_fuel`、`powder_snow`） | 数据包覆写；服务端 `apply()` 重建 | `AddReloadListenerEvent` / `/reload` 后经 `SyncFuelMapsPacket` 推送客户端 | 按 `ResourceLocation.compareTo`（**先 `path` 后 `namespace`**）排序后写覆盖同流体；未知流体/`Fluids.EMPTY` 打 `WARN` 跳过；非法字段/越界数值抛异常被 `catch` 打 `ERROR` 跳过单条 | 服务端每轮 `apply()` 结束时以 `Map.copyOf(next)` 原子替换；客户端收包主线程 `COOLER_MAP.clear()` 后重填；登出 `FuelCacheClientEvents` 清空 | 方块实体 `isFluidValid`（客户端查 `COOLER_MAP`）；JEI `CDJEI` 过滤 `c:hidden_from_recipe_viewers` 并执行 `hideRecipes`/`addRecipes`/`unhideRecipes` 增量刷新 |
| 雪人冷却器固体燃料物品标签 | `createdelightcore:snowman_cooler_fuel/regular`（CDC 内置 5 项 + KubeJS 追加 `minecraft:ice` 共 6 项）与 `special`（`frozen_cake`） | 数据包/KubeJS `ServerEvents.tags("item")` | 原版 Tag 数据包加载与 `/reload`（与流体表互斥） | 遵循原版 Tag 合并与 `replace: false` 规则 | 随原版 Tag 重载原子替换 | 方块实体 `tryUpdateFuel` 按 Tag 判定（`regular`=1600t、`special`=3200t，雪粉桶返空桶）；由原版 Tag 同步包下发 |
| `ConfigurationModuleManager.MODULE_RELOAD_LISTENER` | 数据包 `data/*/configuration_modules/*.json`；键为 JSON `"item"` 对应的 `ResourceLocation` | 数据包覆写 | `AddReloadListenerEvent` / `/reload`（注册在模式监听器之前） | `LinkedHashMap.put` 后写覆盖；`"item"` 必须为已注册 `ConfigurationModuleItem`，单条异常打 `ERROR` 跳过 | 每轮 `apply()` 末尾以 `Map.copyOf(loaded)` 原子替换 | **不下发全量表**；客户端只读物品栈 `MaxCharge`/`Charge` NBT，缺失时分别回退 `64`/`0` |
| `ConfigurationModuleManager.MODE_RELOAD_LISTENER` | 数据包 `data/*/configuration_module_modes/*.json`；键为文件资源 ID `entry.getKey()` | 数据包覆写 | `AddReloadListenerEvent` / `/reload`（依赖前一个监听器的 `definitions` 做末尾自检） | 存为 `ArrayList`，按 `(sortIndex, id.toString())` 排序；校验 `module`/`placement`/`target`，单条异常打 `ERROR` 跳过（实机跳过 `glass_fluid_pipe`，加载 26/27）；末尾缺默认/回退模式打 `WARN` | 每轮 `apply()` 末尾以 `List.copyOf(loaded)` 原子替换，并于 `onDatapackSync` 刷写玩家背包 NBT 快照 | 客户端只读 `Mode`/`Target`/`ChargeCost`/`AvailableModes` NBT 快照；**副作用**：`getSnapshotChargeCost` 与 `getTier` 调用 `stack.getOrCreateTag()`，悬停无 Tag 模块物品会就地创建空 `CompoundTag` |
| `ItemFluidContainers`（启动期对照） | KubeJS `04_alcohol_fluid_containers.js` 调用 `registerIfPresent`（CGT 加载 55 项 / 未加载 44 项） | 仅启动期未冻结前允许新增/覆写 | 启动期写入 `DEFINITIONS`，`FMLLoadCompleteEvent` 的 `enqueueWork` 冻结为 `rules`；**不随 `/reload` 执行** | 参数相同且 `frozen && previous != null && optional` 静默返回；参数冲突抛 `IllegalArgumentException`；冻结后新增抛 `IllegalStateException`；缺失注册项 `optional=true` 打 `INFO` 跳过 | 整个游戏进程生命周期内**不失效** | 双端启动期各自执行相同脚本并各自冻结；`ItemStackFixedFluidMixin` 仅在无原生 `FLUID_HANDLER_ITEM` 时挂接 `FixedItemFluidHandler` |

## 3. 四组对照对象专项结论

### 3.1 订单数据（`OrderDataManager` → `OrderDataKubeBridge` → `data.js`）

- **构建失败时旧数据与版本是否保持一致？**
  - **是（源码推断）**。`OrderDataManager.apply()`（L100–137）没有按条目 `try/catch` 隔离；任何非 `JsonObject`、空 key、空 `diversity`、customer 条目数组长度 `< 2`、`supply_catalog` 键非合法 `ResourceLocation`、空权重表或 `GsonHelper` 缺必填字段都会抛出 `JsonParseException`（或运行时异常）直接中止 `apply()`，不会到达 `data = builder.build()`（L132）与 `version++`（L133），旧 `data` 与旧 `version` 保持完全一致。
  - **例外与钳位**：未知 `type`（L129, L165）只打 `LOGGER.warn` 忽略，不中止整轮构建；`OrderTypeData`/`OrderCustomerData`/`OrderSupplyData` 构造时对数值做下界/区间钳位（如 `rewardWeight` 钳位 `[0.1, 4.0]`）。
- **脚本何时按版本刷新，客户端何时使用本地数据？**
  - 离线 Node `vm` 验证（`js-lifecycle-baseline.json`）已确认：`data.js` 加载期调用 `reloadData()`，当 `bridge.all()` 的 `orderProperties` 为空（专服客户端 `version() == 0`）时，通过 `JsonIO.read` 读取 `kubejs/data/createdelightcore/createdelightcore_order/` 下 7 份 JSON 重建本地快照（`dataVersion=0`、`orderProperties=42`、`categoryGroups=4`、`orderDraftSeals=8`、`customerProperties=16`、`supplyCatalog=52`、`customerGroupPrefixes=4`）。
  - 专服客户端后续调用 `ensureDataLoaded()` 因 `0 == 0` 不再重读；单人同 JVM 环境下服务端完成加载使 `version >= 1` 后，客户端/服务端调用 `ensureDataLoaded()` 会检测到 `dataVersion != currentVersion` 并切换至 `OrderDataKubeBridge.all()`。
  - **旁路提示**：客户端 `supply_commission.js`（L2, L21）在事件注册期直接遍历 `global.Order.supplyCatalog` 且不调 `ensureDataLoaded()`，服务端后续 `/reload` 不会更新已注册的补给委托 Tooltip/JEI 说明；Java 侧 `OrderGoodsQuality` 与 `OrderCandidateFinder` 仍读静态类 `OrderTypeProperties`，不经过 `OrderDataManager`。

### 3.2 雪人冷却器燃料（`SnowmanCoolerFuelManager` → `SyncFuelMapsPacket` → 方块实体与 JEI）

- **物品标签与流体表严格分离**：
  - 流体燃料容量 `1000` mB，仅在 `remainingBurnTime <= 0` 且液量 `>= amountConsumedPerTick` 时一次性整批扣除 `amountConsumedPerTick` mB，赋 `burnTime` ticks 与 `activeFuel`（`freezing ? SPECIAL : NORMAL`）。
  - 固体燃料与流体互斥，由 `REGULAR_ITEMS`（`1600` ticks、`NORMAL`；`powder_snow_bucket` 返空桶）与 `SPECIAL_ITEMS`（`3200` ticks、`SPECIAL`）标签判定，不走 `SyncFuelMapsPacket`。
- **登录 / 全服重载 / 退出 / 重连完整路径（源码推断）**：
  - **登录**：服务端 `OnDatapackSyncEvent`（`player != null`）单发 `SyncFuelMapsPacket` → 客户端主线程清空并重填 `ClientFuelCache.COOLER_MAP`/`BURNER_MAP` → 触发 `ClientFuelCache.onUpdate`。若发包早于 JEI 初始化，`CDJEI.onRuntimeAvailable` 绑定回调后立即补刷一次。
  - **全服 `/reload`**：服务端 `SnowmanCoolerFuelManager.apply()` 原子替换 `fuels` → `OnDatapackSyncEvent`（`player == null`）广播 `SyncFuelMapsPacket` → 客户端替换缓存 → `CDJEI.refreshFuelRecipes` 执行 `hideRecipes(registered)` → `addRecipes(added)`（仅加历史未出现项）→ `unhideRecipes(current)` 并累加 `history`，避免重复添加警告。
  - **退出与重连**：`FuelCacheClientEvents.logout` 清空缓存并触发隐藏；`CDJEI.onRuntimeUnavailable` 置空 `jeiRuntime`/`onUpdate` 与 `snowmanCoolerRecipes`；重连重新走登录下发与 JEI 双向兜底。

### 3.3 配置模块（`ConfigurationModuleManager`）

- **两个监听器的键、覆盖与排序**：
  - `MODULE_RELOAD_LISTENER`（`"configuration_modules"`，先注册）：键为 JSON `"item"`；`LinkedHashMap.put` 后写覆盖；单条失败打 `ERROR` 跳过。
  - `MODE_RELOAD_LISTENER`（`"configuration_module_modes"`，后注册）：键为文件资源 ID `entry.getKey()`；校验 `"module"` 为 `ConfigurationModuleItem`、`"placement"` 仅限 `"createdelightcore:block_item"`、`"target"` 必须为已注册 `BlockItem`；按 `Comparator.comparingInt(sortIndex).thenComparing(mode -> mode.id().toString())` 排序；单条失败打 `ERROR` 跳过；末尾对照 `definitions` 自检无模式或缺失 `defaultMode`/`fallbackMode` 打 `WARN`。
  - 实机 `logs/latest.log` 核对：冷启动及连续 3 次 `/reload` 均稳定加载 **5** 个模块定义、**26** 个模式（`createdelightcore:glass_fluid_pipe` 因 `create:glass_fluid_pipe` 非 `BlockItem` 被单条隔离跳过，未影响其他 26 条）。
- **背包刷新写入 NBT 与广播时机**：
  - `OnDatapackSyncEvent` 调用 `refreshPlayerModules(player)`（L240–251），遍历背包全部槽位中的 `ConfigurationModuleItem`：
    1. `applyDefinitionSnapshot`：写 `MaxCharge`、`DataVersion=1`；补 `Charge=initialCharge` 或将超限 `Charge` 截断至 `maxCharge`。
    2. `ensureSelectedMode`：无可用模式时移除 `AvailableModes`；否则保留当前有效模式或按 `defaultMode → fallbackMode → available.get(0)` 回退，再由 `writeSnapshot` 写入 `Mode`、`Target`、`ChargeCost`、`AvailableModes`（列表快照，每项含 `Mode`/`Target`/`ChargeCost`）、移除旧 `ExtraIngredients`、写 `DataVersion=1` 并再次调 `applyDefinitionSnapshot`。
    3. 全部槽位处理后统一调 `player.getInventory().setChanged()` 与 `player.containerMenu.broadcastChanges()`（切换模式包 `CycleConfigurationModePacket`/`SelectConfigurationModePacket` 与 `useOn` 扣电后同样广播）。

### 3.4 固定容器登记（启动期对照，供 6.2 引用）

- **两端登记、冻结、原生能力探测精确顺序**：
  1. `CreateDelightCore()`（L45）注册 `ItemFluidContainers::onLoadComplete` 至 `modEventBus`。
  2. KubeJS 启动脚本 `04_alcohol_fluid_containers.js`（`priority: 1050`）顶层立即调用 `registerIfPresent`（Node `vm` 实测：CGT 加载时精确 **55** 项［98 项酒跳过 46 项 CGT → 52 + 醋 1 + 可乐/汤力水 2］，CGT 未加载时精确 **44** 项，均无重复 ID；*勘误：修正 5.4 清单中“无 CGT 时 75 项”的静态估算偏差*）。
  3. `StartupEvents.postInit` 仅为 CGT 酒解析流体并调 `AlcoholDrinks.registerFluid`，不调用 `ItemFluidContainers`。
  4. `FMLLoadCompleteEvent` 通过 `event.enqueueWork(ItemFluidContainers::freeze)` 在主线程执行：`resolve` 全部 `DEFINITIONS`（缺失且 `optional=true` 打 `INFO` 跳过，如 `GameTestServer` 日志实见 `minecraft:beetroot` 跳过行）→ **先发布 `rules = Map.copyOf(resolved)` 并置 `frozen = true`** → **再逐项执行 `checkNativeCapability`**（因 `ItemStackFixedFluidMixin` 仅在原生 `super.getCapability` 为空时才挂接 `FixedItemFluidHandler`，探针能拿到原生 Handler 执行 `drain(amount, EXECUTE)` 比对流体、抽量、返还容器与数量，不一致打 `WARN` 且保留原生能力；`GameTestServer` 中可见其触发 `SakeFluidQualityMixin`）。
- **连续重载是否重复执行**：
  - **否**。实机 `logs/latest.log` 冷启动 + 连续 3 次 `/reload` 均未重新执行启动脚本或 `ItemFluidContainers.freeze()`。
  - 若手动执行 `/kubejs reload startup_scripts`：未改参数的 `registerIfPresent` 因 `frozen && previous != null && optional` 静默返回；改参数抛 `IllegalArgumentException`；新增未登记物品抛 `IllegalStateException`。

## 4. 6.1.2 公共校验边界决策

### 4.1 建议提取/复用的轻量公共步骤

- JSON 根对象校验（非 `JsonObject` 抛 `JsonParseException`）。
- 必填/可选 `ResourceLocation` 读取与语法校验（返回解析结果或抛出清晰异常）。
- Forge 注册表安全查找辅助：统一排除 `null` 以及 `Fluids.EMPTY` / `Items.AIR` 等默认值哨兵，并将“未知注册项”与“JSON 字段/格式异常”分离，便于调用方保留 `WARN` vs `ERROR` 日志级别差异。
- 整型正数与闭区间 `[min, max]` 校验（越界抛 `JsonParseException`）。
- **探针实证约束（可测性设计）**：本次编写 `CoolerFuelBaselineProbe` 时确认，`SnowmanCoolerFuelManager.<clinit>` 因 `CreateDelightCore.id(...)` 与 `ItemTags.create(...)` 连带触发了 `SafeRegistrate` 初始化与 `BuiltInRegistries`/`Bootstrap` 校验。因此 **6.1.2 提取的公共 JSON/ID/区间校验辅助类必须避免静态引用 `CreateDelightCore`、`ItemTags` 或注册表静态常量**，以保证纯 JVM 可直接单元测试。

### 4.2 必须留在各模块的策略

- **排序与冲突覆盖策略**：`SnowmanCoolerFuelManager` 依赖 `Map.Entry.comparingByKey()` 即 `ResourceLocation.compareTo`——字节码与探针双重确认其为 **先比较 `path`，再比较 `namespace`**（如 `zzz:alpha` < `aaa:same` < `zzz:same` < `aaa:zeta`）。**6.1.2 绝不能误改为 `toString()` 排序**，否则会改变跨命名空间同流体冲突的胜出方。
- **错误隔离粒度**：`OrderDataManager` 为整轮抛错回滚保留旧 `data` 与旧 `version`；`SnowmanCoolerFuelManager` 与 `ConfigurationModuleManager` 为单条 `WARN`/`ERROR` 跳过并发布当轮合法快照（全部非法时发布空表）。
- **发布后同步机制**：`SyncFuelMapsPacket` + JEI 增量刷新、`OrderDataKubeBridge.version()` 拉取 + 本地 JSON 兜底、玩家背包 NBT 快照写回三套机制职责差异大，继续留在各自模块。

## 5. 首个用例 `SnowmanCoolerFuelManager` 改前基线

完整机器可读基线见本地忽略目录 `tmp-opencode/layout2659-611-lifecycle/`：`cooler-fuel-baseline.json`、`js-lifecycle-baseline.json`、`gametest-server.log`。

| 场景类别 | 样本 / 输入 | 改前自动化实测输出 | 日志级别 / 预期模板 | 证据状态 |
|---|---|---|---|---|
| 合法数据包原文 | `kubejs/data/createdelight/snowman_cooler_fuel/cryo_fuel.json` | `fluid=createdelight:cryo_fuel`, `burnTime=30`, `freezing=true`, `amountConsumedPerTick=1` | 无报错/警告 | 离线字节码实测通过 |
| 合法数据包原文 | `kubejs/data/createdelight/snowman_cooler_fuel/powder_snow.json` | `fluid=create_fantasizing:powder_snow`, `burnTime=10`, `freezing=false`, `amountConsumedPerTick=1` | 无报错/警告 | 离线字节码实测通过 |
| 测试数据包原文 | `test_water.json` / `test_lava.json` | `water`: `(20, false, 7)`；`lava`: `(32, true, 10)` | 无报错/警告 | `GameTestServer` 106/106 + 离线实测通过 |
| 兼容字段与优先级 | `{}`、`{"superHeat":true}`、`{"freezing":true}`、`{"freezing":false,"superHeat":true}`、`{"freezing":true,"superHeat":false}` | `{}`→`(20,false,1)`；`superHeat:true`→`(32,true,10)`；`freezing:true`→`(32,true,10)`；`freezing:false` 覆盖 `superHeat:true`→`(20,false,1)`；`freezing:true` 覆盖 `superHeat:false`→`(32,true,10)` | 无报错/警告 | 离线字节码实测通过（`superHeat:true` 另含 GameTest） |
| 边界合法值 | `burnTime=1, amountConsumedPerTick=1` 与 `amountConsumedPerTick=1000` | 均通过，`ok=true` | 无报错/警告 | 离线字节码实测通过 |
| 冲突排序（跨命名空间） | `zzz:alpha` vs `aaa:zeta`；`aaa:same` vs `zzz:same`；`createdelight:cryo_fuel` vs `other:cryo_fuel` | 升序为 `["zzz:alpha","aaa:same","zzz:same","aaa:zeta"]`；后写胜出依次为 `aaa:zeta`、`zzz:same`、`other:cryo_fuel` | 无报错/警告 | 字节码 `javap` + 离线探针实测通过 |
| 非法数值 | `burnTime=0/-1`、`amountConsumedPerTick=0/1001` | 抛 `JsonParseException("burnTime must be positive; amountConsumedPerTick must be 1..1000")` | `apply()` 捕获打 `ERROR "Invalid snowman cooler fuel {}"` 并跳过单条 | 离线 + GameTest 通过（日志模板为源码推断） |
| 非法类型 / 缺字段 / 非法 ID | `burnTime:"not_a_number"`、`{}` 缺 `fluid`、`fluid:"bad id"`、`fluid:"MineCraft:Water"` | 依次抛 `JsonSyntaxException`、`JsonSyntaxException("Missing fluid, expected to find a string")`、`ResourceLocationException`（空格/大写） | `apply()` 捕获打 `ERROR` 跳过单条；未知流体打 `WARN "Skipping cooler fuel {}: unknown fluid {}"` | 离线探针实测通过（日志模板为源码推断） |
| 连续两次 `/reload` | 修改一条并删除一条 → 恢复 | `ItemFluidContainers` 在实机连续 3 次 `/reload` 零重复执行；燃料表动态增删改待 6.1.2 实机注入样本测试 | 预期无旧键残留、无中间态 | **部分实机已验 / 动态改 JSON 待 6.1.2 实测** |
| 专服与客户端同步 | 登录、在线 `/reload`、退出、重连 | 源码路径完整（`SyncFuelMapsPacket` + `ClientFuelCache` + `CDJEI.refreshFuelRecipes`） | 预期删除条目在 JEI 隐藏、重连无重复 | **源码推断 / 独立专服联机待 6.1.2 实测** |

## 6. 6.1.2 改后对照、自动化结果与待验清单

- **代码状态**：CDC PR [Create-Delight-Core #213](https://github.com/Jasons-impart/Create-Delight-Core/pull/213) 已 squash 合并至 `origin/1.20.1` @ `8876a400`（源码与已验证的 `d3f4f1e` 零差异）；父仓已同批同步 `CDC-mod-src` gitlink、`packwiz-files/mods/Create-Delight-Core-1.20.1-dev.jar`（SHA-256 `20677c5d...`）与 `mods/create-delight-core.pw.toml`。
- **变更范围**：
  - 新增纯函数工具类 `DatapackJsonValidation.java`（不静态引用 `CreateDelightCore`、`ItemTags` 或 Forge 注册表，纯 JVM 可单测）。
  - 等价迁移唯一入口 `SnowmanCoolerFuelManager.java`（`Fuel` 紧凑构造器 + 提取 package-private `loadFuels(...)`），保留 `ResourceLocation.compareTo`（先 `path` 后 `namespace`）排序顺序、异常消息文本、`WARN`/`ERROR` 日志级别与 `apply`/`find`/`snapshot` 入口，重复覆盖补充 `DEBUG` 日志。
  - 新增纯 JVM 单测 `DatapackJsonValidationTest.java` 并接入 `CDC-mod-src/build.gradle` 的 `check` 任务；`SnowmanCoolerGameTests.java` 新增 3 个 `@GameTest` 用例（8 → 11）。
- **自动化与实机验证证据**（本地报告见 `tmp-opencode/layout2659-612-cooler-fuel/report.md`）：
  - `.\gradlew.bat check --no-daemon`：**通过**（含 `datapackJsonValidationTest` 6 组、`baldEagleChunkTicketsTest` 6 场景、`extendedAeStartupTest` 10 场景、`villagerTradeRegressionTest`、`verifyMixinRefmap`）。
  - 6.1.1 基线探针逐字段比对（`cooler-fuel-after.json` vs `cooler-fuel-baseline.json`）：**0 差异**（4 份数据包原文、7 组兼容/边界值、3 组跨命名空间冲突排序、8 组非法异常全部一致）。
  - `.\gradlew.bat runGameTestServer --no-daemon --offline -I src/test/humidity-regression.gradle`：**109/109 全部通过**（注：首轮重跑中无关测试 `beheadingUsesBossTagAndMaximumHealth` 出现一次偶发波动 `135.0` vs `127.5`，复跑通过）。
  - **实机 MCP 改前 / 改后对照**（方案 A，`live-before` `dc492c6e` vs `live-after` `d3f4f1e`）：冷启动零错误零警告（`143/143`、`47/47`、`386/386`）；5 轮实机 `/reload` 矩阵（`r0_default`、`r1_conflicts_invalid`、`r2_modify_delete`、`r3_restore`、`r4_clean`）**逐字段与日志 0 差异通过**，确认服务端 `snapshot()`、客户端 `ClientFuelCache.COOLER_MAP`、`fixedContainers`、1 条 `WARN` + 5 条 `ERROR` 精确资源 ID 顺序完全一致，且 `after` 实机 JVM 已加载 `DatapackJsonValidation`。
- **剩余验证边界**：独立专用服务器 + 远程客户端联机（登录、在线 `/reload`、退出、重连及 JEI 实时展示）尚未实测（另注：测试途中发现打开 JEI `RecipesGui` 时执行 `/reload` 会触发既有 JEI 空状态崩溃，已在探针脚本用 `close_screen` 规避）。
- **回退办法**：在父仓回退本次同步提交（同时恢复 `CDC-mod-src` 至 `dc492c6e`、旧版 JAR 与 `.pw.toml` hash），或在 CDC 侧还原 `SnowmanCoolerFuelManager.java` 对 `DatapackJsonValidation` 的调用。
- **后续轻量优化（Core PR #214）**：2026-12-22 旁支已完成 [Create-Delight-Core #214](https://github.com/Jasons-impart/Create-Delight-Core/pull/214) 并 squash 合并至 `1.20.1` @ `0c837f9c`（父仓提交 `2f5b4ae4`）：`SyncFuelMapsPacket` 复用 `DatapackJsonValidation.resolveRegistered(..., Fluids.EMPTY)` 过滤未知/`EMPTY` 流体、`SnowmanCoolerFuelManager.fuels` 增加 `volatile`、`CDJEI.onFuelCacheUpdated()` 移除重复隐藏调用、`REGULAR_ITEMS`/`SPECIAL_ITEMS` 迁至 `CDTags.AllItemTags` 彻底解除 `SnowmanCoolerFuelManager` 对 `CreateDelightCore`/`ItemTags`/`Bootstrap` 的静态初始化耦合；`check`（含新增纯 JVM `parseFuel` 测试）与 `GameTestServer` **110/110**（含 `fuelSyncIgnoresUnknownAndEmptyFluidsOnClient`）均通过。
