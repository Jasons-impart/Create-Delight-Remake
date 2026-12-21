# 开发指南

## 结构化开发知识
- 内容向“已做了什么、怎么实现、代码在哪里”记录在 `docs/dev-knowledge/content-map.md`。
- 技术向“想做某类修改该怎么做”记录在 `docs/dev-knowledge/how-to-index.md`。
- 复杂、可重复、需要命令顺序的流程记录为 `.agents/skills/` 下的项目级 skill。

## KubeJS 相关开发文档链接
- https://docs.qq.com/doc/DWVVpeGFrSE1sSGpj
- https://docs.mihono.cn/zh/modpack/kubejs/1.20.1/Introduction/Description

## 代码规范

### 代码格式（并非要求强制遵循，能做到代码可读性较高即可）
- 文件结尾处留一个空行。
- 缩进使用 4 个空格。
- 每个独立语句后必须换行。
- 链式函数调用中，每个函数应占至少一行。
- 无特别需求时，字符串使用双引号包裹。
- 函数和变量使用驼峰命名法。常量使用大写字母命名，下划线分割单词。类使用帕斯卡命名法。
- 使用 let 和 const 声明变量和常量，不要使用 var。

### 代码内容
- 在 `ServerEvents.recipes` 回调及接收配方事件的辅助函数内部，统一在函数体顶部用 `const { create, kubejs, ... } = e.recipes`（或 `event.recipes`）解构实际用到的配方命名空间后直接调用（如 `create.mixing(...)`），精简 `e.recipes.xxx` 前缀；禁止在脚本顶层解构或全局缓存，事件本体方法（`e.remove`、`e.custom`、`e.shaped` 等）保持通过事件对象调用。
- ResourceLocation 中严禁包含大写字母和其他无效字符。
- 所有自定义配方都应该配有有意义的 id，配方 id 命名空间使用 createdelight。
- 通用刀具切割用 [cutting](../kubejs/server_scripts/util/recipes/food.js)。它先移除同输入的砧板配方，再分别为 `#forge:tools/knives` 和 `blade_cut` 注册配方。
- [centrifugation](../kubejs/server_scripts/util/recipes/centrifugation.js) 用第二个参数指定完整的 Vintage 配方 ID，例如 `centrifugation(e, "createdelight:centrifugation/muck", ["minecraft:mud", "alexscaves:sea_glass_shards"], "alexscaves:muck")`。大型离心配方在 `big_centrifugation/from_vintage/` 下保留来源命名空间和路径。在返回值上追加 `.id()` 只会重命名 Vintage 配方。
- [离心代理](../kubejs/server_scripts/machines/mbd2/recipes/proxy_recipes/centrifugation.js)按来源 ID 生成 `big_centrifugation/proxy/` 配方。铀、合金分离和巧克力等工艺见[大型离心机专用配方](../kubejs/server_scripts/machines/mbd2/recipes/centrifugation.js)。
- 序列组装配方在编写时要格外留意冲突问题，从相同初始物开始：未注册中间产物的情况下，N 步配方的最后一步不能和其他的配方的第 N 步完全相同；有中间产物情况下则第一步不能和其他配方第一步相同。

### Commit 规范
- 可以参考 https://www.conventionalcommits.org/zh-hans/v1.0.0/#%e7%ba%a6%e5%ae%9a%e5%bc%8f%e6%8f%90%e4%ba%a4%e8%a7%84%e8%8c%83

## 食物配方修改规范
- 成类型，也就是一个前体可以同时制作一大堆后续物品，只是修改部分加入的配料，也就是基础的基底是相同的。
- 沉浸感，也就是尽量用现有的工具站模拟现实配方，比如蛋糕需要用蛋糕液注入模具然后烤制。
- 同类型贴图尽量统一风格。
- 同类型食物的合成方式尽量只改变部分配料，也就是尽量只有口味变化。
- 对于某些引导不明确或者与原整合包配方类型冲突（比如 bakeries 的搅拌机），选用更偏向机械动力风格 + 沉浸风格的。
- 奇幻风格的食物之类的我觉得可以发挥天马行空的想象力，但是也尽量使用食物系的工作站来合成。
- 一般不添加生食物，但 mod 增加生食物后，可根据 mod 的风格进行其余系列食物的生食物制作（包括贴图）。

## 加入 mod 规范

### 加入食物类型 mod
- 排除重复的食物。删除其配方，并且移除其在 JEI 中的显示或者直接从创造模式物品栏中移除。
- 修改食物的配方。如果能够更合理则将其变得更合理，或者将其与整合包总体风格适配。
- 作物与静谧四季兼容。为作物物品以及作物方块根据现实收获时间打标签。
- 原材料与料理乐事兼容。为其增加料理乐事的属性。
- 与三明治 mod 兼容。如果有合适的流体则将其加入三明治的酱类兼容中。

## 版本发布流程
- 正式版本和测试版本发布均使用 `.agents/skills/release/` 中的 release skill。
- 对 AI 助手可直接提出“发布版本”“发布测试版”等请求；人工执行时查看 `.agents/skills/release/SKILL.md` 并运行其中的脚本。
- **版本号与小版本阶段、分支与 CDC 约束**（权威说明见 [branch-and-release.md](dev-knowledge/branch-and-release.md)）：
  - 版本号：`v0.{大版本}.{小版本}.{修订号}`（如 `v0.5.0.16`）；按假期前发布**新小版本正式版**的节奏推进（自 `0.4.7.x` 起）。
  - 小版本阶段：测试版-功能更新 → 抢先预览版-准备发布（此后不再功能更新）→ 正式版 → 正式版-持续维护 → 正式版-停止维护。测试/抢先预览仅 GitHub 且无补丁；持续维护每次有补丁。
  - 发布脚本只有「正式 / 测试（prerelease）」两类 Release；「抢先预览」是产品阶段，不是单独的 `ReleaseType`。
  - `main`：主要开发；可 bump CDC。修改其他模组行为默认用 CDC mixin，不用 Hotai（仅 mixin 不可行时例外，原因写入兼容台账或 PR）。`release-vxxxx`（如 `release-v050x`）：小版本稳定维护分支。
  - **正式版后（持续维护）**：CDC 冻结，不能靠新 CDC mixin 合入修复；**仍可** Hotai。例：`0.5.0.x` 带不进依赖 CDC 升级的 mixin，预期随下一小版本（如 `0.5.1.x`）出包。

## 增加客户端/服务端专用 mod
- 客户端专用 mod 在对应 `mods/*.pw.toml` 中设置 `side = "client"`；服务端专用 mod 设置 `side = "server"`。
- 本地同步默认按客户端侧处理；服务端发布会按 `side` 过滤和删除 mod。

## 发包使用的工具
- packwiz https://packwiz.infra.link/tutorials/creating/getting-started/
- 因为原始 repo 的发布文件已经过期，使用了个人 fork 的版本：https://github.com/wanquanw/packwiz-build

## 直接克隆仓库后的资源同步
- 完整开发环境搭建使用根目录 `GettingStarted.md`；该文档面向尚未 clone 仓库的场景，必须保持自包含。
- 仅同步本地 Packwiz 资产时使用 `.agents/skills/packwiz-assets/SKILL.md`，直接运行 `python scripts/sync-packwiz-assets.py`。
- 本地同步默认按客户端侧处理，只下载 `side = "both"` 和 `side = "client"`；需要服务端侧文件时运行 `python scripts/sync-packwiz-assets.py -Side server`。

## 手动更新/加入 mod 后的同步
- 当前仓库不再追踪 `mods/*.jar`；`mods/` 目录只提交 `*.pw.toml`，本地实际 jar 默认忽略。
- 添加、更新或删除 mods/resourcepacks/shaderpacks 使用 `.agents/skills/packwiz-assets/SKILL.md`，不要手写生成型 metadata。
- 更新完成后检查并提交对应 `.pw.toml` 和必要的 `packwiz-files/` 变更；不要提交 `mods/*.jar`。

## 修改整合包内的默认配置
- 直接修改整合包内的 `.options.txt` 文件即可，发包时会将这个作为整合包的默认配置。
- 包括但不限于：键位设置、加载的资源包和加载顺序。

## 修改整合包服务器 JVM 参数配置
- 修改 `variables.txt` 中的 `JAVA_ARGS=` 后面的内容。

## 关于整合包升级补丁
- 当前会生成相对于最近一个 git tag 的补丁包，并附带一个 bat 用于删除被移除的文件。
- 会在升级后的版本加上 `(patch)` 以示区分。
- 对于 `mods` 文件夹下的改动，因为涉及到 mod 本体，不会包含在补丁包中，取而代之的是一个 mod 变化列表文件，放在补丁包根目录。

## 开发相关 tips 记录

### 环境配置
- 推荐使用 [VSCode](https://code.visualstudio.com/) 或者 [IntelliJ IDEA Community Edition](https://www.jetbrains.com/idea/download/?section=windows) 开发。
- 如果想使用 AI IDE，推荐 [Trae CN](https://www.trae.cn/)。

### HMCL 命令行启动
- HMCL 可以通过命令行启动：`java -jar HMCL.jar`。
- 如果需要传入 HMCL 的 JVM 参数，参数必须放在 `-jar HMCL.jar` 之前，例如：`java -Dhmcl.home="<HMCL数据目录>" -jar HMCL.jar`。
- 常用环境变量包括 `HMCL_JAVA_HOME`（指定启动 HMCL 使用的 Java）和 `HMCL_JAVA_OPTS`（指定启动 HMCL 的默认 JVM 参数）。
- 参考：<https://docs.hmcl.net/launcher/jvm-options-and-env.html>

### 杂项笔记
- KubeJS 的 server/client 脚本更改后可以直接在游戏内热加载 `/kubejs reload server_scripts`，无需重启游戏。
- 如果是修改了配方、标签、掉落表等，需要再执行 `/reload`。
- 模组的配置也可以热更新，在 Esc - 模组 - 搜索找到对应模组后配置即可。

### 推荐阅读/链接
- [KubeJS 开发文档中文翻译](https://gumeng.gitbook.io/ce-shi)
- [KubeJS 官方 wiki](https://wiki.latvian.dev/books/kubejs)
- [中文 Minecraft Mod 开发指南 by Team CovertDragon](https://covertdragon.team)
- [Forge 官方文档-中文](https://mcforge-cn.readthedocs.io/zh/latest/forgedev)
