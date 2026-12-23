# 6.3 物品储存与安全转移现状对照与四维度模拟复核报告

2026-12-23 完成 PR #2659 路线图 **6.3（P1 物品储存与安全转移）** 第 1 项现状对照与四维度模拟复核。本批仅交付调查与基线报告，不修改 Java 或 KubeJS 业务代码。

## 1. 快照与扫描范围

- **父仓基线**：`codex/kubejs-layout-phase5` @ `29b58882`
- **CDC 子模块基线**：`1.20.1` @ `26702523`（经 `git diff --stat 811fbefa..HEAD` 核实，仅涉及 `compat/jei` 与 `build.gradle`，`compat/ldlib` 与 `mixin/ldlib` 相对通过 `118/118` GameTest 的 `811fbefa` 零改动）
- **覆盖范围**：
  - 订单提交口：`kubejs/server_scripts/features/order/machines/submission/{storage,packages,process,status}.js`、`order_submission_port.js` 与 `order_deliverer.js`
  - 机械砂轮与 MBD2 全部 14 个 `events/` 脚本：`kubejs/server_scripts/machines/mbd2/events/`
  - MBD2 机器二进制配置：全包 `ldlib/assets/mbd2/` 下 `.sm` / `.km` / `.cm` / `.pm` / `.mm` 槽位尺寸、`slotLimit`、`isDistinct` 与静态 `filter`
  - 全仓 `kubejs/` 涉及 `ForgeCapabilities.ITEM_HANDLER`、`ItemStackTransfer`、`ItemTransferHelper`、`insertItem`、`extractItem` 的调用点
  - CDC 现有设施：`compat/ldlib/`、`mixin/ldlib/`、业务方块实体安全转移范例及 `ItemTransferGameTests`（10 个 `@GameTest` 用例）

## 2. 现有实现对照总表

| 调用点 / 模块 | 关键行号 | 查询 / 快照 / 模拟 / 插入 / 抽取方式 | 余量与中断处理 / 已坐实缺口 |
|---|---|---|---|
| **订单提交口 · `storage.js`** | [storage.js](../../kubejs/server_scripts/features/order/machines/submission/storage.js#L118-L162) | `createOrderSubmissionStorageSnapshot`（L118-130）手建 `new ItemStackTransfer()` 逐槽 `setStackInSlot(slot, stack.copy())`；`canOrderSubmissionInsertAll`（L132-143）在快照上顺序 `insertItemStacked(..., false)`；`insertOrderSubmissionStacks`（L145-154）真实插入；`extractOrderSubmissionStacks`（L156-162）真实抽取 | ① **快照未调 `storage.copy()`**，丢失全部 `filter`、`distinctItems` 与自定义 `getSlotLimit(slot)`；② `insertOrderSubmissionStacks` 遇非空余量直接 `return false`，不回滚已插入项也不返还/掉落余量；③ `extractOrderSubmissionStacks` **完全忽略返回值** |
| **订单提交口 · `packages.js`** | [packages.js](../../kubejs/server_scripts/features/order/machines/submission/packages.js#L80-L135) | `ingestOrderSubmissionPackages`（L80-103）先将 `accepted` 份推入 `packages` 数组再 `packageInput.extractItem(ref.slot, accepted, false, false)`（L94）；`pumpOrderSubmissionPackageReturns`（L110-135）逐件 `insertItemStacked` | L94 **未校验实际抽出数量**，若抽取受阻会凭空复制包裹进入缓冲；L118 单项 `count == 1` 且失败保留在 `packages[0]`，语义安全 |
| **订单提交口 · `process.js`** | [process.js](../../kubejs/server_scripts/features/order/machines/submission/process.js#L25-L47), [L141-L186](../../kubejs/server_scripts/features/order/machines/submission/process.js#L141-L186) | `returnOrderSubmissionInputs`（L42-45）与 `finishOrderSubmissionProcess`（L174-177）依赖 `canOrderSubmissionInsertAll` 预判后先抽后插 | L42 / L174 忽略 `extractItem` 返回值，L44-45 / L177 忽略 `insertOrderSubmissionStacks` 布尔返回值；若预判失准，订单与 32 个缓冲包裹清空后奖励丢失 |
| **机械砂轮 · `mechanic_grinding_wheel.js`** | [mechanic_grinding_wheel.js](../../kubejs/server_scripts/machines/mbd2/events/mechanic_grinding_wheel.js#L1-L29) | L15 取槽内实时引用 `item`；L17 对**带品质 NBT 的原引用**调 `insertItemStacked(output, item, true)` 模拟；L19-24 仅在 `ret.is("air")` 时原地删 `QUALITY_TAG`；L25-26 真实插入与抽取 | ① **模拟对象与真实插入对象 NBT 不一致**（输出槽已有同种无星未满时误判卡死；输出槽已有同种带星未满时误判放行，清星后真实插入失败**吞掉余量**而 L26 仍整组抽走）；② 原地改写实时槽位引用；③ L22 `item.nbt.empty` 未判空；④ L25/L26 均未核对真实返回量 |
| **生命质提取机 · `life_matter_extractor.js`** | [life_matter_extractor.js](../../kubejs/server_scripts/machines/mbd2/events/life_matter_extractor.js#L12-L40) | L29 `insertItemStacked(output, lifeMatter, true)` 模拟输出；L33 `input.extractItem(index, batchSize, true, false)` 模拟抽取；L37-38 真实抽取与插入 | L37 / L38 **未校验真实抽出量与真实插入余量**；若动态过滤器或容器状态变化导致模拟与执行不等，存在余量丢失 |
| **动力合成编码器 · `mechanical_craft_encoder.js`** | [mechanical_craft_encoder.js](../../kubejs/server_scripts/machines/mbd2/events/mechanical_craft_encoder.js#L27-L160) | L27-34 仅查 `output` 是否有任意空槽；L46/64/82 在 `.filter()` 中直接抽取并靠 `createSnapshot` / `restoreFromSnapshot` 回滚；L60 调 `ingr.test(inputStack.id)`；L122 调 `resultItemHandler.insertItem(craftingIngredient, false)` + L123 `inputStack.shrink(1)`；L158 `insertItemStacked(output, pack, false)` | ① L60 传字符串 `id` 绕过 NBT 匹配且未校验 `res.count == countToExtract`；② L122 对 Forge `$ItemStackHandler` 传入 2 参 `insertItem`；③ L123 原地 `shrink(1)` 绕过 `extractItem`；④ L158 **既不模拟也不检查余量**，输出被占时直接吞掉 `pack` 与已耗原料 |
| **温室建造机 · `greenhouse_builder.js`** | [greenhouse_builder.js](../../kubejs/server_scripts/machines/mbd2/events/greenhouse_builder.js#L65-L139) | 6 向探测 `ForgeCapabilities.ITEM_HANDLER`（先 `direction.opposite` 再回退 `null`）；`countMatchingItems`（L99-112）统计、`consumeMatchingItems`（L119-139）逐槽 `extractItem(slot, remaining, false)` | L225 统计后直接 L230 扣料，无模拟抽取与回滚；若相邻容器支持统计却拒抽或抽不足，先前已扣除材料丢失 |
| **研钵 · `mortar.js`** | [mortar.js](../../kubejs/server_scripts/machines/mbd2/events/mortar.js#L10-L14) | `machine.getCapability(ForgeCapabilities.ITEM_HANDLER, "down").orElse(null)` 直接调 `extractItem` 并 `player.give(...)` | 未判 `output == null` |
| **装配线 · `assembly_line.js`** | [assembly_line.js](../../kubejs/server_scripts/machines/mbd2/events/assembly_line.js#L28-L35) | `part.getCapability(ForgeCapabilities.ITEM_HANDLER).orElse(null).getStackInSlot(0)` | 未判 `orElse(null)` 空值 |
| **反应堆控制器 · `reactor_controller.js`** | [reactor_controller.js](../../kubejs/server_scripts/machines/mbd2/events/reactor_controller.js#L108-L115) | `controller.getCapability(ForgeCapabilities.ITEM_HANDLER).orElse(null)` 读第 0 槽 | 未判 `item == null` |
| **出货箱 · `sell_bin.js`** | [sell_bin.js](../../kubejs/server_scripts/machines/mbd2/events/sell_bin.js#L50-L88) | L55-74 遍历 `itemSlots.allItems` 并原地 `shrink`；L86 `itemSlots.insertItem(coin, false)` | L86 为 2 参调用 Forge `IItemHandler`，且因 L50 已 `if (player == null) return` 处于不可达分支 |
| **订单桌布交付 · `order_deliverer.js`** | [order_deliverer.js](../../kubejs/server_scripts/features/order/machines/order_deliverer.js#L272-L301) | 桌面包裹收集进虚拟 `ItemStackTransfer` 结算并放置奖励包裹（溢出会生成 `PackageEntity`） | 已有溢出掉落保护；本次无需优先改动 |
| **CDC `ItemTransferHelperImplMixin`** | [ItemTransferHelperImplMixin.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/mixin/ldlib/ItemTransferHelperImplMixin.java#L44-L160) | 接管 `exportToTarget` / `importToTarget`：先 `extractItem(simulate=true)` 与 `insertItem(simulate=true)` 算 `amountToInsert`，真抽真插后按 `accepted = extracted - leftover.getCount()` 扣减 `maxAmount`；余量先退原槽再退源容器他槽，仍拒收则掉落并记录位置 | 已有完善守恒与退回机制，并有 3 项 GameTest 覆盖 |

## 3. 四维度模拟复核

### 3.1 真实过滤器

- **订单提交口**：[order_submission_port.sm](../../ldlib/assets/mbd2/machine/order_submission_port.sm) 为 `order_input` 配了静态白名单 `createdelight:order`（`enable = 1, isWhitelist = 1, matchNBT = 0`）；运行时 `setOrderSubmissionStorageFilters`（[storage.js](../../kubejs/server_scripts/features/order/machines/submission/storage.js#L25-L48)）又为 5 个槽分别挂了动态闭包过滤器（如 `order_return` 只收订单、`package_return` / `reward_output` 只收包裹、`package_input` 依赖 `!locked && bufferedCount < 32`）。
- **缺口**：`createOrderSubmissionStorageSnapshot`（L118-130）手建裸 `ItemStackTransfer`，完全丢失上述静态与动态过滤器；而 `order_return` 过滤器本身还缺少 `!isOrderSubmissionStackEmpty` 判空。
- **既有 CDC 参考**：`ItemTransferGameTests.distinctFilterAndInstanceIsolation` 已验证 `ItemStackTransfer` 静态 `isItemValid`、动态过滤与实例隔离。`importRefundsRemainderAndChargesOnlyAcceptedItems` 已验证动态过滤器在模拟与真实插入间返回值变化时的退回与按实际接收计费语义。

### 3.2 真实槽位上限（含全包 MBD2 二进制实测）

解析全包 `ldlib/assets/mbd2/` 下所有 `.sm` / `.km` / `.cm` / `.pm` / `.mm` 机器定义得到 4 台目标机的槽位配置：

| 机器定义 | 槽位 Trait | `slotSize` | `slotLimit` | `isDistinct` | 静态 `filter` |
|---|---|---|---|---|---|
| `mechanic_grinding_wheel.km` | `item_input_slot` / `item_output_slot` | 1 / 9 | 64 / 64 | 0 / 0 | 无 |
| `life_matter_extractor.sm` | `item_input_slot` / `item_output_slot` | 9 / 9 | 64 / 64 | 0 / 0 | 无 |
| `mechanical_craft_encoder.sm` | `item_input_slot` / `item_output_slot` / `item_filter_slot` | 81 / 1 / 1 | 64 / 64 / 64 | 0 / 0 / 0 | 无 |
| `order_submission_port.sm` | `order_input` / `package_input` / `package_return` / `order_return` / `reward_output` | 1 / 6 / 6 / 1 / 6 | 64 | 0 | `order_input` 白名单 `createdelight:order` |

全包扫描中，**唯一自定义 `slotLimit != 64` 的机器槽位**为：
- `machine/greenhouse_builder.sm :: item_slot`（`slotSize = 1, slotLimit = 1, isDistinct = 0, filter = None`）

> **新发现的 CDC 缺口**：[ItemStackTransferMixin.java](../../CDC-mod-src/src/main/java/io/github/jasonsimpart/createdelightcore/mixin/ldlib/ItemStackTransferMixin.java#L42-L50) 第 43 行存在守卫：
> ```java
> if (!createdelightcore$distinctItems && createdelightcore$copiedLimits == null) return;
> ```
> 这意味着**未开启 `distinctItems` 的 MBD2 匿名子类 `ItemStackTransfer`**（例如 `greenhouse_builder.sm :: item_slot` 或任何未来 `slotLimit != 64` 的普通槽位）在调用 `copy()` 时**仍会丢失自定义 `getSlotLimit(slot)`**。

### 3.3 真实物品 NBT

- **机械砂轮**（[mechanic_grinding_wheel.js](../../kubejs/server_scripts/machines/mbd2/events/mechanic_grinding_wheel.js#L15-L26)）：模拟阶段传入带 `quality_food` NBT 的实时引用，执行阶段才原地剥离 `QUALITY_TAG` 并再调一次 `insertItemStacked(..., false)`。同一物品在模拟与执行间 NBT 发生改变，直接破坏了“模拟可放入 ⇒ 实际可放入”的前提：
  - 输出槽满且已有同种**无星**未满堆叠 → 模拟判不可放而卡死；
  - 输出槽满且已有同种**同星**未满堆叠 → 模拟判可放，执行阶段去星后无法堆叠，余量被静默丢弃且输入整组被抽走；
  - 若写入中断或部分失败，槽内实时引用的品质 NBT 已被永久清除。
- **动力合成编码器**（[mechanical_craft_encoder.js](../../kubejs/server_scripts/machines/mbd2/events/mechanical_craft_encoder.js#L60)）：配方匹配直接调 `ingr.test(inputStack.id)`（传字符串 `id` 而非 `ItemStack`），完全绕过了 NBT 校验。

### 3.4 真实方向

- **CDC 已覆盖**：`ItemTransferGameTests.distinctAutoIOOnlyExtractsCapacity` 已以原版熔炉 `Direction.DOWN`（只抽不插，过抽无法靠退回隐藏）验证模拟按真实容量抽取；`exportRefundsToOtherSlot` 与 `exportDropsRejectedRefundOnMachineSide` 已验证导出余量先退原槽/他槽、拒收时在机器侧掉落。
- **KubeJS 缺口**：`greenhouse_builder.js:84-86` 虽按 6 向优先 `direction.opposite` 再回退 `null` 获取相邻 `IItemHandler`，但未先执行 `extractItem(..., true)` 模拟抽取也无回滚；`mortar.js:11` 只查 `Direction.DOWN` 且未判空。

## 4. 证据分层与未确认边界

- **源码与 MBD2 二进制配置实测（本次确认）**：上述 14 个 MBD2 `events/` 脚本、订单提交口 5 个文件、全包 MBD2 `.sm`/`.km` 槽位与静态过滤器明细、`ItemStackTransferMixin.java:43` 守卫条件。
- **既有自动化测试覆盖（CDC 基线 `118/118` 中已包含）**：[ItemTransferGameTests.java](../../CDC-mod-src/src/test/java/io/github/jasonsimpart/createdelightcore/compat/ldlib/ItemTransferGameTests.java) 共 10 个 `@GameTest` 用例（`distinctAutoIOOnlyExtractsCapacity`、`distinctFilterAndInstanceIsolation`、`distinctBatchReservesPerStorage`、`distinctCopyAndLimits`、`distinctLegacyContentsStayExtractable`、`distinctShiftClickPrediction`、`distinctGuiAndQuickMove`、`importRefundsRemainderAndChargesOnlyAcceptedItems`、`exportRefundsToOtherSlot`、`exportDropsRejectedRefundOnMachineSide`）。
- **待 6.3.2 新增验证项**：
  - 非 `distinctItems` 自定义 `getSlotLimit(slot)` 容器的 `copy()` 保留断言；
  - 模拟后库存无副作用、执行阶段目标容量突降/部分接收/中断时余量退回与严格总量守恒（`源 + 目标 + 余量`）；
  - `mechanic_grinding_wheel.js` 与 `submission/{storage,packages,process}.js` 迁移后的游戏内实机复测（空仓、满仓、同种无星/同星堆叠、包裹缓冲边界 32 个）。

## 5. 6.3.2 最小公共原语与分批迁移方案

遵循“先修底层缺口与公共原语，一次只迁移一个调用者，不一次性重写全部 14 个 MBD2 脚本”的原则：

### 5.1 CDC 侧最小改动

1. **修补 `ItemStackTransferMixin.copy()`**：去掉 `!createdelightcore$distinctItems && createdelightcore$copiedLimits == null` 对自定义 `getSlotLimit(slot)` 复制的短路限制（确保非 `distinct` 匿名子类或 `slotLimit != 64` 容器也能保留真实槽位上限）。
2. **在 `CDItemTransfer` 新增按实际返回量结算的安全转移原语**：
   - `snapshot(ItemStackTransfer source)`：委托 `source.copy()` 并确保保留 `filter`、`distinctItems` 与 `slotLimit`；
   - `canInsertAll(ItemStackTransfer target, List<ItemStack> stacks)`：在 `snapshot` 上顺序模拟整批插入；
   - 槽位安全搬运（支持可选副本变换函数与整组/部分模式）：先对**变换后的副本**执行模拟计算可执行量，再真实抽取，按真实 `extracted` 执行插入，若产生余量则优先退回或保留原物，保证 `源 + 目标 + 余量` 严格守恒且不修改源槽实时引用。
3. **在 `QualityFoodUtil` 补充无副作用 `stripQualityCopy(ItemStack)`**：返回剥离 `QUALITY_TAG`（空 `CompoundTag` 时 `setTag(null)`）的新副本，避免各脚本直接原地改写 `item.nbt`。
4. **补齐 `ItemTransferGameTests`**：新增非 `distinct` `slotLimit` 快照、NBT 变换模拟一致、空仓/满仓/部分接收/模拟无副作用/执行中容量突降余量退回与守恒用例。

### 5.2 KubeJS 分批迁移顺序

1. **6.3.2a（首个迁移调用者）**：[mechanic_grinding_wheel.js](../../kubejs/server_scripts/machines/mbd2/events/mechanic_grinding_wheel.js)
   - 单文件独立、无多脚本状态耦合，天然覆盖 NBT 变换、模拟一致性、余量结算与无副作用，可直接修复真实卡死与吞物 Bug。
2. **6.3.2b（次优先）**：订单提交口 [storage.js](../../kubejs/server_scripts/features/order/machines/submission/storage.js)、[packages.js](../../kubejs/server_scripts/features/order/machines/submission/packages.js)、[process.js](../../kubejs/server_scripts/features/order/machines/submission/process.js)
   - 改用 `CDItemTransfer.snapshot` / `canInsertAll`；修复 `order_return` 过滤器判空；严格按 `extractItem` / `insertOrderSubmissionStacks` 实际返回量结算缓冲与订单，消除包裹复制和奖励丢物风险。
3. **后续独立排期（不混入 6.3.2）**：
   - `life_matter_extractor.js`（补真实返回量校验）；
   - `mechanical_craft_encoder.js`（修 `ingr.test(inputStack)`、2 参 `insertItem`、原地 `shrink(1)` 与输出余量检查）；
   - `greenhouse_builder.js`（跨相邻容器两阶段预留/抽取与回滚）；
   - `mortar.js`、`assembly_line.js`、`reactor_controller.js`（空值防护）与 `sell_bin.js`（清理不可达 2 参 `insertItem` 分支）。
