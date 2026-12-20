# 已知问题与历史案例

[专题入口](README.md) · [分诊手册](handling.md) · [回复模板](reply-templates.md)

下列记录于 2026-12-20 核对。引用前重新核对玩家版本、触发条件和发布证据。新增记录时分别填写适用范围、识别依据、关联 Issue 或 PR、修复版本与发布链接、临时办法、回复建议和复核日期。未确认的字段标为待核实，无对应修复的标为不适用。

## 大型发酵罐导致退出世界卡死

- **适用范围**　已确认案例为 v0.5.0.16，存档中有大型发酵罐，退出时长时间停在“保存世界中”。
- **识别依据**　仅凭界面或日志末尾的 `Saving worlds` 无法确定原因。检查卡死时的线程栈是否出现 `BulkFermenterFilterSupport.writeMeta` → `getControllerBE` → `getChunkBlocking`。材料不足时索取日志、发酵罐使用情况和可取得的线程转储。
- **修复记录**　[PR #2494](https://github.com/Jasons-impart/Create-Delight-Remake/pull/2494) 随 [v0.5.0.17 正式版](https://github.com/Jasons-impart/Create-Delight-Remake/releases/tag/v0.5.0.17) 发布，撤回产物过滤功能。没有核实过的临时操作方案。
- **匹配时的回复**（`done`）　大型发酵罐导致退出时卡在“保存世界中”的问题已在 v0.5.0.17 修复。请备份存档后升级到该版本，再测试能否正常退出。升级后原有的发酵罐过滤设置可能丢失。

## Quality Food 保存时崩溃

- **适用范围**　v0.5.0.15 或更早版本中出现下述异常的存档。仅凭版本号或保存时崩溃无法确定原因。
- **识别依据**　异常栈指向 `de.cadentem.quality_food.capability.LevelData.serializeNBT`，读取的品质为空，调用 `Quality.ordinal()` 时触发空指针异常。与上面的退出卡死分开处理。
- **修复记录**　[PR #2458](https://github.com/Jasons-impart/Create-Delight-Remake/pull/2458) 将补丁带入 [v0.5.0.16 正式版](https://github.com/Jasons-impart/Create-Delight-Remake/releases/tag/v0.5.0.16)，详见[该版本的补丁说明](https://github.com/Jasons-impart/Create-Delight-Remake/blob/v0.5.0.16/docs/dev-knowledge/hotai/patch-map.md)。
- **匹配时的回复**（`done`）　这个保存时崩溃的问题已在 v0.5.0.16 修复。请先备份存档，再升级到该版本或同系列包含修复的后续正式版，重新测试保存。
- **临时办法**　[频道原帖](https://pd.qq.com/s/3fzphb0w)内容待核实。确认可访问、操作安全且适用后，才可作为升级说明的补充。

以上两项如果在含修复的版本中复现，先收集该次日志和步骤（`need_info`）。证据齐全后交开发重新排查（`pending`），不要重复建议升级到已安装的版本。

## 历史咨询与适用边界

以下案例没有可引用的整合包修复版本。引用前检查当前支持范围和玩法说明。

| 案例 | 适用条件与依据 | 处理建议 |
|---|---|---|
| 跨版本迁档后末地异常 | 仅限从 0.4.8 系列迁至 0.5.0 系列，且明确涉及末地。[社区原帖](https://pd.qq.com/s/4opq6bmen?b=2)内容待核实，未关联修复 PR | 先备份并用新档对照。未经核实不转发。核实后如需引用，说明方案涉及 MCA Selector，属于社区建议，官方不建议跨版本迁档且不保证兼容 |
| 自加森罗物语：厨房后启动崩溃 | [Issue #2489 的答复](https://github.com/Jasons-impart/Create-Delight-Remake/issues/2489#issuecomment-6248614991)针对 v0.5.0.16 自加该模组 1.6.0 的组合 | 当时明确暂不支持该组合。其他版本、模组或新请求需另行核实，确认仍不支持后才用 `wont_fix` |
| 超平坦世界生成异常 | 先核对玩家所用版本是否包含 Terralith，参见[玩家 FAQ](../../faq/CDR-FAQ.md)中关于超平坦的说明。未关联修复 PR | 提醒移除模组可能导致旧存档无法打开。不要将结论推广至所有世界类型，也不要推荐未经验证的存档转换方案 |
