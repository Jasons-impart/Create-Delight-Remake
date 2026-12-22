# 6.2.1 固定流体容器、原生能力与实际配方现状调查

本报告为 [PR #2659 后续计划](kubejs-cdc-refactor-roadmap.md) 第 6.2.1 项的正式交付。本批**只调查和记录**，未修改任何 Java 源码、KubeJS 脚本或数据包 JSON。

## 1. 快照、冻结时序与证据边界

- **代码快照**：整合包分支 `codex/kubejs-layout-phase5` @ `2f5b4ae4`；CDC 子模块 `1.20.1` @ `0c837f9c`（基于 `f4c81975` / `8876a400` 完成后复核：Core #214 仅涉及雪人冷却器燃料链路，不影响本报告固定流体容器结论）。
- **配方快照来源**：`tmp-opencode/layout2659-533-bottles/after.json`（26,696 条配方 ID，含完整 JSON 的 `original` 22,044 条 + `added` 4,329 条；另附 `capabilities.json` 8 项实机默认单件 `FLUID_HANDLER_ITEM` 探测结果）。
- **机器可读台账**：`tmp-opencode/layout2659-621-containers/inventory.json`（由 `audit-containers.cjs` 交叉汇总启动脚本 `vm` 捕获与全量配方快照生成）。
- **启动期登记、冻结与原生能力探测时序**（沿用 [6.1.1 生命周期调查](kubejs-phase-6-1-data-lifecycle.md#34-固定容器登记启动期对照供-62-引用) 结论）：
  1. `CreateDelightCore()`（L45）注册 `ItemFluidContainers::onLoadComplete` 至 `modEventBus`。
  2. KubeJS 启动脚本：`00_java_classes.js`（`priority: 1200`）加载 `$ItemFluidContainers` → `04_alcohol_fluid_containers.js`（`priority: 1050`）顶层同步调用 `registerIfPresent`（常规环境 **55** 项；无 CGT 时 **44** 项，全部写入 `DEFINITIONS`，此时 `frozen=false`）。
  3. `StartupEvents.postInit`：仅给 `drink.cgt` 条目经 `CGTDrinkCatalog`/`CGTFluids` 解析流体 ID，若 `drink.drunk !== false` 则调 `$AlcoholDrinks.registerFluid(drink.fluid)`；**不调用** `ItemFluidContainers`。
  4. `FMLLoadCompleteEvent.enqueueWork(ItemFluidContainers::freeze)`：先解析注册表并发布 `rules = Map.copyOf(resolved)` + `frozen = true`，**后**对已解析物品执行 `checkNativeCapability` 试抽并比对流体/量/返还容器（不一致打 `WARN` 并保留原生能力）。
  5. **不随 `/reload` 执行**：原版 `/reload` 零重复登记；即使手动重跑启动脚本，同参数且 `optional=true` 时静默返回，冲突抛 `IllegalArgumentException`，冻结后新增抛 `IllegalStateException`。
- **证据级别与待实机补测边界**：
  - **源码静态核查**：CDC 核心类、4 个运行时消费者、Mixin 及 KubeJS 启动/服务端脚本全部调用点。
  - **离线 `vm` + 实机配方快照交叉核对**：55 项登记、46 项 CGT 跳过、77 个酒桶产物（136 条配方）与 15 对 `glass_bottle_recipes` 的全量配方匹配。
  - **已实机/GameTest 验证能力**：`TavernFluidOutputGameTests` 验证了固定能力与 `youkaishomecoming:mead` 原生优先；5.3.3 `capabilities.json` 验证了 6.2.6 的 7 项饮品默认单件均无 `FLUID_HANDLER_ITEM`（水桶对照为真）。
  - **待实机补测边界**：非 CGT 已登记物品中，除妖归 11 款与醋瓶外，其余 **43 项**（41 款酒 + `cola` + `tonic_water`）尚未在整合包实机逐件运行 `getCapability` 探测以确认其 100% 落入 `FixedItemFluidHandler`（无第三方模组暗附原生能力），留待 6.2.2/6.2.3 核对。

## 2. CDC 核心机制与全部 4 个运行时消费者

### 2.1 固定满瓶能力机制

- [ItemFluidContainers.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/compat/alcohol/ItemFluidContainers.java)：维护启动期 `DEFINITIONS` 与冻结后不可变 `rules`（`Rule(Fluid fluid, int amount, Item emptyContainer)`），对外仅暴露 `find(ItemStack)` 与 `findForItem(Item)`。校验规则：`item != container`、`amount` 为 `(0, Integer.MAX_VALUE]` 内整数、同物品重复定义必须参数完全一致。
- [FixedItemFluidHandler.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/compat/alcohol/FixedItemFluidHandler.java)：实现 `IFluidHandlerItem`：
  - 单槽容量 `rule.amount()`，只排不注（`isFluidValid=false`、`fill=0`）。
  - 仅在 `fullContainer.getCount() == 1` 且请求量 `>= rule.amount()` 时整份排液（按 `FluidStack` 排液另校验流体与 NBT 全等）。
  - `getFluidInTank(0)` 在 `quality_food_fluids` 加载时直读 `QualityUtils.getQuality(fullContainer)` 并调 `QualityFoodFluidsApi.withQuality`，避开 QFF `applyEmptyingQuality` 的重入递归。
  - `EXECUTE` 排空后将 `emptyContainer` 设为 `new ItemStack(rule.emptyContainer())`，重复查询沿用空态。
- [ItemStackFixedFluidMixin.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/mixin/ItemStackFixedFluidMixin.java)（无条件加载）：拦截 `ItemStack.getCapability`，**先调用 `super.getCapability`**；仅当请求的为 `ForgeCapabilities.FLUID_HANDLER_ITEM`、未失效、且**原生能力为空**时，才延迟查询 `ItemFluidContainers.find(stack)` 并缓存 `FixedItemFluidHandler`。

### 2.2 全部 4 个下游消费者及耦合边界

| 消费者 | 源码位置 | 查询方式 | 精确职责与耦合边界 |
|---|---|---|---|
| **固定物品能力回退** | [ItemStackFixedFluidMixin.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/mixin/ItemStackFixedFluidMixin.java#L28-L44) | `ItemFluidContainers.find(stack)` | 仅在原生 `FLUID_HANDLER_ITEM` 缺失时挂接 `FixedItemFluidHandler`，覆盖 `freeze()` 前已创建的 `ItemStack`。 |
| **酒桶对外流体出料（P0 耦合）** | [TavernBarrelFluidOutput.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/compat/kaleidoscopetavern/TavernBarrelFluidOutput.java#L55-L84) | 先 `TavernCgtDrinks.serving(item)`，未命中再 `ItemFluidContainers.find(assembled)` | 被 `BarrelQualityMixin` L82/L298 调用。校验 `container` 匹配配方 `carrier` 且 `count * unit <= 4000`。**当前问题**：只要物品登记在 `ItemFluidContainers` 且有酒桶配方，即自动获得 `Source.FIXED` 流体出料资格，未与酒桶业务资格隔离（6.2.2 目标）。 |
| **雪克杯基酒/辅料返容器** | [ShakerQualityMixin.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/mixin/kaleidoscopetavern/ShakerQualityMixin.java#L31-L51) | `ItemFluidContainers.find(stack)` | 仅服务端、且满足 `TavernQuality.isShakerBase \|\| isShakerMixer`、非原生 `IHasContainer`、且 `getCraftingRemainingItem()` 为空时，作为兜底返还 `rule.emptyContainer()`。 |
| **东北乐事醋瓶原生增强** | [SeasoningBottleFluidMixin.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/mixin/northeastchinadelight/SeasoningBottleFluidMixin.java#L31-L88) | `ItemFluidContainers.findForItem(item)` | 仅当 `rule.amount() == CAPACITY_MB && rule.emptyContainer() == GLASS_BOTTLE` 时生效。保留原生 `SeasoningBottleFluidHandler` 的 `Damage` 按毫升部分排液与同品质补液，替换流体为 `rule.fluid()`（`createdelight:vinegar`）并透传品质。 |

> 另有妖怪归家原生瓶（`SakeFluidQualityMixin`、`YoukaiBottleQuality`）不读 `ItemFluidContainers`，而是自带原生 `IFluidHandlerItem`（`ItemStackFixedFluidMixin` 看到 `existing.isPresent()` 自动让位），并通过 Mixin 保留未满大瓶 `SakeFluid` NBT 品质与满瓶品质回写。

## 3. 三项对照样本横评（`cola`、`tonic_water`、`vinegar`）

| 维度 | `kaleidoscope_world_liquor:cola` | `kaleidoscope_world_liquor:tonic_water` | `northeast_china_delight:vinegar` |
|---|---|---|---|
| **所在清单** | 独立追加（不在 `CDAlcoholDrinks`） | 独立追加（不在 `CDAlcoholDrinks`） | 独立 `global.CDVinegar` |
| **登记位置** | `04_alcohol_fluid_containers.js:9-11` | `04_alcohol_fluid_containers.js:12-14` | `04_alcohol_fluid_containers.js:3-8`（`concat`） |
| **映射流体 / 量 / 空容器** | `createdelight:cola` / `250` / `minecraft:glass_bottle` | `createdelight:tonic_water` / `250` / `minecraft:glass_bottle` | `createdelight:vinegar` / `250` / `minecraft:glass_bottle` |
| **流体注册** | `fluids.js:103`（无块无桶） | `fluids.js:104`（无块无桶） | `fluids.js:83`（有桶无块） |
| **实际流体能力** | 预期 `FixedItemFluidHandler`（待实机探测确认） | 预期 `FixedItemFluidHandler`（待实机探测确认） | **原生** `SeasoningBottleFluidHandler` + `SeasoningBottleFluidMixin`（支持部分排液/同品质补液） |
| **Create `filling`** | `createdelight:filling/world_liquor_cola` | `createdelight:filling/world_liquor_tonic_water` | `createdelight:filling/northeast_china_delight/vinegar_bottle` |
| **Create `emptying`** | `createdelight:emptying/world_liquor_cola` | `createdelight:emptying/world_liquor_tonic_water` | **无**（原 `northeast_china_delight:emptying/vinegar_bottle` 已在脚本 L52 移除，靠原生按余量排液） |
| **FR / B&C 倾倒** | 无 | 无 | 无 |
| **酒桶配方（`barrel`）** | 无 | 无 | **有（2 条，16× `glass_bottle`）**：`createdelight:tavern_barrel/vinegar`、`vinegar_from_mio` |
| **雪克杯 / 醉酒** | `tavern_shaker_mixers` 辅料；不醉酒 | `tavern_shaker_mixers` 辅料；不醉酒 | 不进雪克杯；不醉酒；`VinegarBottleItemMixin` 限制仅满瓶饮用 |

## 4. 全量登记、原生能力与实际配方现状清点

实机快照 `after.json` 共索引到 `create:filling` **614**、`create:emptying` **346**、`farmersrespite:kettle_pouring` **180**、`brewinandchewin:keg_pouring` **151**、`kaleidoscope_tavern:barrel` **136**（77 个唯一酒桶产物）。

### 4.1 55 项 `ItemFluidContainers` 已登记物品分模组明细

全部 55 项容量均为 **`250 mB`**，无任何非 250 mB 条目，无重复物品 ID。

| 模组 | 数量 | 空容器分布 | 能力归属 | `filling` | `emptying` | `kettle_pouring` | `keg_pouring` | `barrel`（出料） |
|---|---:|---|---|---:|---:|---:|---:|---:|
| `youkaishomecoming` | **11** | `glass_bottle` (3), `bamboo` (1), `bowl` (7) | 原生 `SakeFluidWrapper` / `SlipFluidWrapper`（`SakeFluidQualityMixin`） | 11 | 11 | 11 | 11 | **11** |
| `brewinandchewin` | **12** | `brewinandchewin:tankard` (12) | 预期 `FixedItemFluidHandler` | 12 | 12 | 12 | 12 | 0 |
| `cosmopolitan` | **14** | `glass_bottle` (4), `tankard` (10) | 预期 `FixedItemFluidHandler` | 14 | 14 | 14 | 14 | 0 |
| `collectorsreap` | **5** | `brewinandchewin:tankard` (5) | 预期 `FixedItemFluidHandler` | 5 | 5 | 5 | 5 | 0 |
| `farmers_spell` | **5** | `minecraft:glass_bottle` (5) | 预期 `FixedItemFluidHandler` | 5 | 5 | 5 | 5 | **3** |
| `dungeonsdelight` | **2** | `minecraft:glass_bottle` (2) | 预期 `FixedItemFluidHandler` | 2 | 2 | 2 | 2 | **1** |
| `fruitsdelight` | **1** | `minecraft:glass_bottle` (1) | 预期 `FixedItemFluidHandler` | 1 | 1 | 1 | 1 | 0 |
| `ends_delight` | **1** | `minecraft:glass_bottle` (1) | 预期 `FixedItemFluidHandler` | 1 | 1 | 1 | 1 | **1** |
| `irons_spellbooks` | **1** | `brewinandchewin:tankard` (1) | 预期 `FixedItemFluidHandler` | 1 | 1 | 1 | 1 | 0 |
| `northeast_china_delight`（醋） | **1** | `minecraft:glass_bottle` (1) | 原生 `SeasoningBottleFluidHandler`（`SeasoningBottleFluidMixin`） | 1 | **0** | 0 | 0 | **1** |
| `kaleidoscope_world_liquor`（软饮） | **2** | `minecraft:glass_bottle` (2) | 预期 `FixedItemFluidHandler` | 2 | 2 | 0 | 0 | 0 |
| **合计** | **55** | `tankard` (28), `glass_bottle` (19), `bowl` (7), `bamboo` (1) | 原生 12 / 预期固定 43 | **55** | **54** | **52** | **52** | **17** |

> 配方生成规则：52 款非 CGT 酒统一由 [alcohol_bottling](../../kubejs/server_scripts/features/alcohol/recipes.js#L11) 按“缺失才补”原则生成 `create:filling` / `create:emptying`（例外：`ends_delight:chorus_fruit_wine` 与 `cosmopolitan:winter_glogg` 使用自定义 `fillingId`/`emptyingId`）并调用 `pouring(..., missingOnly=true)` 补齐 FR/B&C 倾倒。醋和两款软饮不经 `alcohol_bottling`。

### 4.2 46 项 CGT 跳过登记物品明细

均标注 `cgt: true`，**不登记**到 `ItemFluidContainers`（无 CGT 时 `kaleidoscope_fruit_brew` 20 项会回退登记为 `createdelight:kaleidoscope_fruit_brew_*`），但仍经 `alcohol_bottling` 的 `pouring(..., missingOnly=true)` 补齐 FR/B&C 倾倒配方：

| 模组 | 数量 | 空容器分布 | 醉酒 (`drunk`) | `filling` / `emptying` | `kettle_pouring` | `keg_pouring` | `barrel` |
|---|---:|---|---|---:|---:|---:|---:|
| `kaleidoscope_fruit_brew` | **20** | `kaleidoscope_tavern:empty_bottle` (20) | 20 是 / 0 否 | 0 / 0（CGT 原生能力） | 20 | 20 | **20** |
| `kaleidoscope_world_liquor` | **24** | `empty_bottle` (17), `empty_glassware` (7) | 14 是 / 10 否 | 0 / 0（CGT 原生能力） | 24 | 24 | **15** |
| `smc` | **2** | `kaleidoscope_tavern:empty_bottle` (2) | 1 是 / 1 否 | 0 / 0（CGT 原生能力） | 2 | 2 | **1** |
| **合计** | **46** | `empty_bottle` (39), `empty_glassware` (7) | 35 是 / 11 否 | **0 / 0** | **46** | **46** | **36** |

> 另有 **24 项** `kaleidoscope_tavern:*` 原生酒桶产物未出现在 `CDAlcoholDrinks` 或 `ItemFluidContainers`，全部由 `TavernCgtDrinks` 优先路径接管。

### 4.3 `pouring` 全仓调用与 `glass_bottle_recipes` 15 对现状

- **`pouring`（[respite.js](../../kubejs/server_scripts/util/recipes/respite.js#L33)）全仓仅 2 处有效调用**：
  1. `features/alcohol/recipes.js:29`（`alcohol_bottling` 内，覆盖 98 款酒）；
  2. `mods/youkaishomecoming/recipes.js:354`（原版水瓶 `minecraft:potion{Potion:"minecraft:water"}` → `minecraft:water`）。
- **`glass_bottle_recipes`（[processing.js](../../kubejs/server_scripts/util/recipes/processing.js#L88)）15 对**（全部 `250 mB`、`minecraft:glass_bottle`、**均未登记**到 `ItemFluidContainers`、**均无酒桶配方**）：
  - **6.2.6 待逐瓶排查的 7 对**（5.3.3 实机 `capabilities.json` 确认默认单件 `FLUID_HANDLER_ITEM` 均为空）：
    - Collectors Reap（4 对，先排后装，另有 `brewingAndPouring` 生成的 2 条 `kettle_pouring`）：`limeade`、`berry_limeade`、`pink_limeade`、`mint_limeade`（流体均为 `create_central_kitchen:*`）。
    - Cosmopolitan（3 对，先装后排，无倾倒配方）：`spring_soda`、`summer_cordial`、`autumn_tea`（流体均为 `createdelight:*`）。
  - **其余 8 对**：`alexscaves:purple_soda_bottle`、`bakeries:bottle_yeast`、`corn_delight:creamy_corn_drink`、`supplementaries:lumisene_bottle`、`the_bumblezone:sugar_water_bottle`、`cavedelight:fiddlehead_tea`（含 1 条 `kettle_pouring`）、`vintagedelight:nut_milk_bottle`（自定义路径 `compat/vintagedelight/nut_milk_bottle`）、`blackknightarmor:end_dragon_blood`（两向数组次序相反）。

## 5. 给 6.2.2–6.2.7 的直接设计输入

### 5.1 6.2.2 隔离酒桶出料资格的完整基线（77 个酒桶产物）

当前全部 **77 个** `kaleidoscope_tavern:barrel` 产物（136 条配方）精确分为三组：

1. **CGT 原生优先（60 项，无需改动）**：`kaleidoscope_tavern:*` 24 项 + `kaleidoscope_fruit_brew:*` 20 项 + `kaleidoscope_world_liquor:*` 15 项 + `smc:friends_drink` 1 项。
2. **固定登记出料（17 项，6.2.2 须保留出料资格）**——实机快照确认**全部 17 项均为 `16x` 且配方 `carrier` 与登记空容器 100% 匹配（`16 × 250 = 4000 mB`）**：
   - `minecraft:glass_bottle`（6 项）：`ends_delight:chorus_fruit_wine`、`dungeonsdelight:ghastly_spirits`、`farmers_spell:amethyst_tequila`、`farmers_spell:catacombs_wine`、`farmers_spell:ice_venom_wine`、`northeast_china_delight:vinegar`（2 条酒桶配方）。
   - `youkaishomecoming`（11 项）：`mio`、`scarlet_mist`、`wind_priestesses`（`glass_bottle`）；`sparrow_sake`（`bamboo`）；`daiginjo`、`full_moons_eve`、`hakutsuru`、`kappa_village`、`kiku`、`suigei`、`tengu_tango`（`bowl`）。
3. **非酒桶对照负例（38 项已登记固定容器）**：36 款无酒桶配方的非 CGT 酒 + `kaleidoscope_world_liquor:cola` + `kaleidoscope_world_liquor:tonic_water`。6.2.2 独立控制酒桶出料资格后，向固定容器表新增普通饮品（即使未来有人误加了酒桶配方）**不能自动获得酒桶流体出料或醉酒**。

### 5.2 6.2.3–6.2.7 必须保留的特例

- **醋瓶**（`northeast_china_delight:vinegar`）：保留原生 `Damage` 部分排液、同品质补液与 `emptyContainer == GLASS_BOTTLE` 约束；不新增反向 `create:emptying`。
- **妖怪归家 11 款**：保留原生 `SakeFluidWrapper` / `SlipFluidWrapper` 优先权与未满大瓶 `SakeFluid` 品质。
- **自定义配方 ID 与数组顺序**：`chorus_fruit_wine`、`winter_glogg`、`nut_milk_bottle`、`end_dragon_blood` 与单向配方（如 `limbo_brew`、`sweet_recovery`）。
- **扩展红线（6.2.7）**：禁止扫描配方自动登记全部容器或自动补齐反向配方；首批扩项从 6.2.6 的 7 对玻璃瓶逐件验证。
