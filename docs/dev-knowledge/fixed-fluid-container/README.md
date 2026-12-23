# 固定流体容器接入标准流程

本专题文档说明在 Create-Delight Remake 中为瓶装/杯装液体容器物品接入固定流体容器能力（`IFluidHandlerItem` / `FixedItemFluidHandler`）的完整标准流程、配置开关约定、下游联动边界与验证方法。流体与 JEI/过滤器相关历史兼容性见 [流体与过滤器兼容记录](../fluid-jei-compat/README.md)，品质机制底层规则见 [Quality Food 品质机制](../../../CDC-mod-src/docs/dev-knowledge/quality-food.md)。

## 1. 适用与排除准则

**适用条件（须同时满足）**：

- 物品为单份固定容量液态容器（例如 `250 mB` 玻璃瓶、杯、碗），排空后稳定返还单一固定空容器。
- 物品原生未实现 `ForgeCapabilities.FLUID_HANDLER_ITEM`（未覆写 `initCapabilities`）。
- 物品不存在影响所含流体种类、容量或返还容器的动态 NBT（例如风味、药水类型、剩余次数/耐久）。

**排除范围（禁止走本流程）**：

- **已有原生能力的容器**：如妖怪归家原生酒瓶（`SakeFluidWrapper` / `SlipFluidWrapper`）或东北乐事醋瓶（`SeasoningBottleFluidHandler` + `SeasoningBottleFluidMixin` 支持按 `Damage` 部分排液与同品质补液）。
- **非液态或半固态容器**：奶茶/奶昔/果冻/酱料/固体食材等不适合作为管道流体流通的物品。
- **动态 NBT 容器**：如 `cosmopolitan:berry_syrup_bottle`（糖浆风味随 NBT 变化）或原版药水。

## 2. 接入前核查清单

在修改代码前，先逐项核对以下信息：

1. **原生 Java 实现**（使用 `javap` 检查对应 JAR）：
   - 继承链、最大堆叠数（`maxStackSize`）、`craftRemainder` 与 `finishUsingItem` 返还容器。
   - 确认物品及其父类均未覆写 `initCapabilities`（若已覆写则原生能力优先，`ItemStackFixedFluidMixin` 会自动让位）。
   - 确认无影响流体种类、容量或返还物的动态 NBT。
2. **QF 品质资格与标签**：
   - 检查 `FoodProperties`：Quality Food 2.4.3 仅在 `nutrition > 0 || saturationModifier > 0.0f` 时判定食物天然可带品质，否则须依赖 `#quality_food:material_whitelist`。
   - 记录当前是否在 `#quality_food:material_whitelist` / `#quality_food:blacklist`；接入固定能力时默认**不顺带修改**白名单（若需补品质资格，应作为独立平衡决策并评估对雪克杯铁星门控的影响）。
3. **对应流体与变体**：
   - 优先复用已有流体（如 `create_central_kitchen:*`、`minecraft:milk`、`createdelight:*`）；若存在双套流体遗留（如 `collectorsreap:*` 与 `create_central_kitchen:*`），须选定整合包实际流水线使用的流体 ID，不顺带删除旧配方。
   - 仅当全包确实无对应流体时，才在 `kubejs/startup_scripts/registry/fluids.js` 中新建流体（稀液体无块无桶推荐 `simpleFluid(id, color, true, false, false)`），并在 `kubejs/assets/createdelight/lang/zh_cn.json` 补齐 `fluid.createdelight.<path>` 翻译键。
4. **既有配方与下游标签**：
   - 检索全仓已有的 `create:filling`、`create:emptying`、`farmersrespite:kettle_pouring`、`brewinandchewin:keg_pouring` 配方及数组顺序（`fluid_first` / `container_first`）。
   - 检查是否位于 `createdelight:tavern_shaker_mixers`、`kaleidoscope_tavern:cocktail_ingredient*` 或 `createdelight:tavern_fermented_drinks` 中。

## 3. 标准配置步骤（方案 A）

所有固定流体容器统一在 [kubejs/startup_scripts/features/fluid_containers.js](../../../kubejs/startup_scripts/features/fluid_containers.js) 中通过 `global.CDFixedFluidContainers.define(spec)` 声明。所有功能开关默认值均为 `false`，须按物品显式启用：

| 字段 | 默认值 | 说明 |
|---|---|---|
| `item` / `fluid` / `amount` / `container` | 必填 | 物品 ID、流体 ID（或返回 ID 的函数）、整数毫升容量、空容器 ID。 |
| `fixedCapability` | `false` | 是否注册进 CDC `content.fluid.ItemFluidContainers`（仅排不注、整份排液、直读物品品质写流体）。 |
| `filling` / `emptying` | `false` | 是否由统一执行器 [server_scripts/features/fluid_containers.js](../../../kubejs/server_scripts/features/fluid_containers.js) 生成 Create 注液/排液配方；支持 `{ id, order, missingOnly }`。 |
| `pouring` | `false` | 是否生成 FR 茶壶与 B&C 发酵桶倾倒配方；支持 `{ kettle, keg, path, missingOnly }`。 |
| `qff` | `false` | 是否由注册表解析源流体及流动变体并自动加入 `quality_food_fluids:quality_fluids`。 |
| `clientDisplay` | `false` | 是否由 [brewinandchewin/fluid_displays.js](../../../kubejs/client_scripts/mods/brewinandchewin/fluid_displays.js) 复用同一映射注册 B&C 流体图标显示（自动避开 `upstream` 保护表）。 |

**核心约定（方案 A）**：

- **保留既有数据包配方**：物品已有 `create:filling` / `create:emptying` 配方时，`filling` / `emptying` 保持 `false`（或设 `missingOnly: true`），不删除原模组配方，以保证 OEV 等依赖服务端 `RecipeManager` 的链路完整。
- **不给空瓶/空碗/空杯挂反向 `fill()`**：`FixedItemFluidHandler` 恒定只排不注，规避 Create 6.0.8 `SpoutCategory.consumeRecipes` 的 1000 mB 硬编码缺陷及跨模组 `FluidUtil` 外溢。
- **禁止自动全量扫描扩展**：禁止扫描配方自动登记所有容器或自动补齐反向配方，必须按白名单逐件/逐批核查后接入。
- **Rhino 作用域约束**：在 KubeJS 1.20.1 中，任何包含嵌套闭包的函数内部嵌套块中一律使用 `let`，禁止声明 `const`（防止 Rhino `SETCONST` 抛出 `TypeError: redeclaration of var`）。

## 4. 下游联动与红线

- **酒桶出料与醉酒隔离**：登记到 `ItemFluidContainers` **不会**自动授予森罗酒桶流体出料资格（须由 `TavernBarrelFluidOutput.allowFixedOutput` 显式授权），也**不会**触发醉酒效果。
- **雪克杯 250 mB 流体桥接**：若物品位于 `kaleidoscope_tavern:cocktail_ingredient`（含 `#createdelight:tavern_shaker_mixers`）中，开启 `fixedCapability` 后会自动通过 CDC `TavernShakerFluids` + `CgtShakerConversionsMixin` 获得 CGT 雪克杯 `250 mB` 流体视图与灌排。
- **FR 茶壶倒入与取出**：物品具备 `IFluidHandlerItem` 后即可倒入 FR 茶壶；若原本没有 `kettle_pouring` 配方，须同步评估开启 `pouring: { kettle: true, keg: true, missingOnly: true }`（并配 `clientDisplay: true`），避免玩家只能倒入无法取出。
- **JEI 虚拟配方去重**：按方案 A 保留真实 `create:emptying` 配方并挂载 `FixedItemFluidHandler` 时，`CreateJEI` 会额外生成 `create:empty_*_of_*` 虚拟条目；CDC `CreateFluidJeiDeduplicator` 会在 `CDJEI.onRuntimeAvailable` 按精确签名自动隐藏与真实配方完全等价的虚拟条目，并保留醋瓶等无真实数据包配方的特殊容器虚拟条目。

## 5. 标准验证步骤

1. **静态校验**：对改动的 KubeJS 脚本运行 `node --check`，对修改的语言文件运行 `json.load`，并运行 `git diff --check`。
2. **冷启动加载检查**：因为 `fluid_containers.js` 与 `fluids.js` 位于启动端，必须重启游戏冷启动；检查 `logs/kubejs/{startup,client,server}.log` 零新增报错。
3. **能力与品质返瓶实测**：对单件及堆叠（`count=2`）物品执行 Create 分液池排空（覆盖物品支持的品质档位），确认流体保留对应品质、单次仅消耗 1 瓶、精确返还 1 个干净无 NBT 空容器；确认原生容器（如妖归酒、醋瓶）行为无回退。
4. **JEI 去重核对**：在 JEI 查询新增物品的排液/注液配方，确认不再出现重复的等价 `create:empty_*` 条目，且醋瓶等特殊容器虚拟条目仍在。
5. **联动实测**：若开启了 `pouring`，实测 FR 茶壶与 B&C 发酵桶的倒入/倾倒及图标显示；若物品在雪克杯标签内，实测 CGT 雪克杯 `250 mB` 流体视图与品质门控。
