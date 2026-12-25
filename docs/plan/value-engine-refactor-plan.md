# 物品与流体价值引擎重构设计规划（替代 OEV）

- **状态**：规划中
- **追踪 Issue**：[Issue #2706](https://github.com/Jasons-impart/Create-Delight-Remake/issues/2706)
- **背景来源**：PR #2659 路线图 6.4.2 实机复核（详见 [kubejs-cdc-refactor-roadmap.md](kubejs-cdc-refactor-roadmap.md#64-p1-货币支付与物品流体价值)）
- **定位**：在 Create Delight Core（CDC）中构建一套轻量、数据驱动、分层解耦且全链路可溯源的物品与流体价值引擎，彻底替代 `OneEnoughValue`（OEV 1.0.2）+ `value_data.js` + `alcohol_value_data.js` + `money.js` 外层补丁体系。

---

## 1. 现状与核心痛点

当前整合包运行着 4 套彼此独立的价格体系：
1. **出货箱与物品估值**：`value_data.js` → `alcohol_value_data.js`（回写覆盖）→ OEV（`base_value.js` / `recipe_handler.js`）→ `money.js`（营养回退 + 品质倍率）→ `procurement.js`（准入）→ `sell_bin.js` / `items.js` Tooltip。
2. **订单奖励**：`rewards.js` / `packages.js` / `order_deliverer.js`（按档位底薪、客户系数、条目权重、品质分、基尼加成与饱和度计算，不查 OEV）。
3. **物资委托**：`supply_catalog.json` 静态数值。
4. **商店与村民交易**：`PersistentTraders.json`、`custom_wandering_trader_trades.json` 与各模组 `trades.js` / `removed_drinks.js` 静态硬编码。

其中第 1 套体系存在 6 个结构性痛点：

| 痛点 | 具体表现 |
|---|---|
| **完全不支持流体原料** | OEV 只读 `recipe.getIngredients()` 物品原料，看不到 Create 搅拌/注液/排液、酒桶、发酵桶、茶壶中的流体；迫使 `alcohol_value_data.js` 手写 659 行独立拓扑定价表并倒灌覆盖，极易与真实配方漂移。 |
| **无差别全配方类型 `×2`** | `recipe_handler.js` 对除 `crafting` 外的所有 `RecipeType` 统一乘 `2`，加工步骤一多价格指数膨胀，且会向非食物泄漏价值（实机 `minecraft:iron_ingot` 未登记却被推导出 `oev = 1`）。 |
| **纯 `int` 整数除法截断** | OEV 内部使用 `int`（`idiv`），叠加 `Math.max(1, ...)` 导致低价多产物品单价失真。 |
| **外层品质补丁引发双重放大** | 未入 OEV 表的食物（如 `minecraft:apple`）走 `money.js` 营养回退时，读取已被 Quality Food 放大的 `FoodProperties`，随后又乘 `[1, 4, 6, 20]`，实机 4 档放大至 `1x / 7.5x / 18x / 87.5x`。 |
| **启动期与重载期割裂** | 基础表与酒类表在 `startup_scripts`（调价需重启游戏），OEV 推导在 `server_scripts`（`/reload`），平衡迭代效率低。 |
| **黑盒不可溯源、难排查** | OEV 不记录命中配方、原料明细与落选候选；异常高价、漏定价及商店/出货倒挂（如 `kwas_chlebowy`、`apple_cider` 高星倒挂）无法一键定位。 |

---

## 2. 四层解耦架构

```mermaid
flowchart TD
    L1["L1 数据规则层 (Datapack JSON, 支持 /reload)"] --> L2["L2 配方抽取适配层 (RecipeValueExtractor)"]
    L2 --> L3["L3 确定性图求解与溯源层 (ValueGraphSolver)"]
    L3 --> L4["L4 渠道消费与低带宽同步层 (PriceQueryService)"]
    L3 --> DIAG["诊断与导出工具 (/cdvalue explain / trace / audit / export)"]
```

### L1 · 数据规则层（Datapack JSON，支持 `/reload`）
统一存放在 `data/<namespace>/createdelight_value/`，按职责拆分，严格区分「内部成本」与「对外售价/准入」：
- `base_items/*.json`：基础物品参考成本（支持 `#tag` 展开与显式优先级，支持小数如 `0.25`）。矿产、魔力、怪物掉落等非食物原料均可安全登记成本用于上游推导，**不授予出货资格**。
- `base_fluids/*.json`：基础流体参考成本，统一按 `per_1000mb` 标定（如 `minecraft:water = 0`、`minecraft:milk = 8`）。
- `recipe_rules/*.json`：**工艺白名单**配置。仅对白名单内 `RecipeType` 启用推导，分别定义 `multiplier`（加工倍率）、`flat_bonus`（固定工时/工序附加）以及 `exclude_recipes`（排除拆解、循环或特殊配方 ID）。
- `overrides/*.json`：显式覆盖价（锁死锚点，不被配方覆写，但可作为下游原料继续参与推导）与 `blacklist`（副产物/容器壳不参与价值分摊）。
- `sell_policies/*.json`：**出货准入与品质曲线策略**。独立定义出货箱准入条件（可食用、指定标签、显式白名单/黑名单）与命名品质倍率曲线（如 `default: [1, 4, 6, 20]`、`alcohol: [1, 2, 4, 8]`、`none: [1, 1, 1, 1]`）。

### L2 · 插件化配方抽取适配层（`RecipeValueExtractor`）
按 `RecipeType` 或接口注册轻量抽取器，将各模组配方统一转换为标准结构 `NormalizedRecipe(recipeId, recipeType, itemInputs, fluidInputs, itemOutputs, fluidOutputs, durationTicks)`：
- **通用合成与熔炼**：原版 `crafting` / `smelting` / `smoking` / `campfire_cooking`、农夫乐事厨锅与切菜板等。
- **Create `ProcessingRecipe`**：原生读取 `fluidIngredients`、`fluidResults`、概率产出 `rollableResults`（按期望数量折算）与热源条件。
- **Create `SequencedAssemblyRecipe`**：展开全部步骤的物品与流体输入，自动跳过 `keepHeldItem`，计入 `loops`。
- **酒类与饮品专用抽取器**：直接读取森罗酒桶、农夫酒厨发酵桶、农夫茶歇茶壶、雪克杯的真实已注册配方，彻底取代 `alcohol_value_data.js` 的手抄配方拓扑。

### L3 · 确定性图求解与内建溯源（`ValueGraphSolver`）
- **最小成本松弛求解（防套利核心）**：抛弃依赖遍历顺序的先到先得覆盖，按**最小合法成本路径**迭代松弛至不动点（设最大轮数防环）。同一物品存在多条配方时，自动收敛至最便宜的合法生产路径。
- **双精度 `double` 中间计算**：消除 `int` 除法截断，仅在最终出货结算与展示层统一取整。
- **可逆/压缩配方防护**：压缩/解压配方（如 9 粒↔1 锭↔1 块）设 `multiplier = 1.0` 且 `flat_bonus = 0`，在最小成本松弛下天然稳定不膨胀；纯拆解类配方默认不参与正向推导。
- **零成本内建溯源（`ValueProvenance`）**：求解时同步为每个物品/流体保存溯源记录：
  - `sourceType`：`BASE` / `OVERRIDE` / `RECIPE` / `FALLBACK_NUTRITION` / `UNPRICED`
  - `winningRecipeId`、`recipeType`、`multiplier`、`flatBonus`
  - 逐项输入明细（物品/流体 ID × 数量 × 单价 = 小计）
  - `rejectedCandidates`：前 3 条落选候选配方及其算出的单价，便于直观排查竞争路径。

### L4 · 渠道消费与低带宽同步（`PriceQueryService`）
- 服务端求解后发布不可变 `ValueSnapshot`（支持 `/reload` 原子替换）。
- 统一查询接口：`queryBaseCost(Item)`、`queryFluidCost(Fluid, mb)`、`canSell(ItemStack)`、`querySellPrice(ItemStack)`。
- **品质倍率单次缩放**：营养回退公式强制读取无星原型 `Item.getDefaultInstance().getFoodProperties(null)`，再按物品绑定的品质曲线乘一次倍率，根除双重放大。
- **冷热分离同步**：网络同步包仅向客户端发送精简展示表（`item -> baseValue, sellable, curveId, sourceTag`）供 Tooltip 零延迟渲染；完整溯源树保留在服务端按需查询。

---

## 3. 可溯源与排查工具链

1. **`/cdvalue explain <item|fluid>`**：打印单品完整定价溯源（来源类型、命中配方、逐项物品/流体原料单价与小计、倍率/附加、0~3 星出货价、出货资格及落选候选对比）。
2. **`/cdvalue trace <item> [depth]`**：递归展开上游成本树，定位异常高价/低价的源头中间产物。
3. **`/cdvalue audit`**：一键自动巡检并输出 5 类报告：
   - 可出货但落入营养回退的漏定价清单；
   - 高价/低价异常 Top N；
   - 多配方价差悬殊的潜在套利清单；
   - `override` 与配方推导价偏差过大的条目；
   - 商店静态价（`PersistentTraders.json` / 村民交易）与各星级出货价的倒挂列表。
4. **`/cdvalue export [csv|json]`**：全量导出全包物品/流体估值、四档星级价、可售标记、品质曲线、来源类型与命中配方 ID，便于表格审查与版本 diff。
5. **开发者模式 Tooltip（`F3+H`）**：普通玩家视图仅展示干净的出货价；开启高级提示框（或调试开关）时，JEI 悬停额外显示一行精简溯源（如 `Base: 24.0 | Recipe: kaleidoscope_tavern:wine | Curve: alcohol`）。

---

## 4. 边界决策与分阶段推进建议

### 关键边界决策
- **OEV 模组去留**：确认整合包无其他模组硬依赖 `OneEnoughValue` 后，在完成全量迁移与回归后彻底移除 OEV 模组及其 Packwiz 元数据（迁移过渡期可保留短暂对照模式）。
- **与订单奖励、商店价格的关系**：**保持解耦**（避免调单一农作物价格牵一发动全身），但通过 `/cdvalue audit` 做只读交叉巡检以防套利倒挂。

### 建议分阶段实施
1. **阶段 A · 引擎核心与 L1/L3 原型（CDC）**：落地 Datapack JSON 解析（复用 `DatapackJsonValidation`）、`ValueGraphSolver`（含 `ValueProvenance`）、`ValueSnapshot`、网络精简同步与纯 JVM 单测。
2. **阶段 B · L2 配方抽取器与诊断命令**：接入原版、Create、序列组装、农夫乐事、发酵桶、酒桶、茶壶、雪克杯抽取器；上线 `/cdvalue explain / trace / audit / export`。
3. **阶段 C · 数据迁移与双轨对照**：将 `value_data.js`、`alcohol_value_data.js` 与 `procurement.js` 迁移至 L1 JSON；导出新旧全量价格对照表，人工审查差异并单独处理平衡问题（如 `minecraft:apple` 双重放大、`kwas_chlebowy` / `apple_cider` 倒挂）。
4. **阶段 D · 切换消费端与退役 OEV**：`sell_bin.js`、`money.js`、`items.js` Tooltip 切换至 `PriceQueryService`；清理旧 KubeJS 价值脚本，经 `/packwiz-assets` 移除 `OneEnoughValue` 模组并完成冷启动 + 连续 `/reload` + 联机全量回归。
