<div align="center">

<p>
  <a href="README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/key-zh-zh-dark.png"><img src="assets/readme/key-zh-zh-light.png" alt="中文" height="40"></picture></a>
  <a href="README.en.md"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/key-en-zh-dark.png"><img src="assets/readme/key-en-zh-light.png" alt="English" height="40"></picture></a>
  <a href="docs/developers/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/key-start-zh-dark.png"><img src="assets/readme/key-start-zh-light.png" alt="开发者指南" height="40"></picture></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-hero-zh-dark.png">
  <img src="assets/readme/config-hero-zh-light.png" alt="Atoll 插件配置仓：官方插件、配置说明与版本下载" width="1448">
</picture>

<p>
  <a href="https://github.com/Fish-under-sea/Atoll-Plugins/releases/tag/v3.0.2"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-stat-version-zh-dark.png"><img src="assets/readme/config-stat-version-zh-light.png" alt="VERSION：3.0.2（飞书 3.0.1 / Clash 3.0.1 / Magpie 3.0.1 / 链接下载 3.0.2）" width="23%"></picture></a>
  <a href="#plugins"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-stat-desktop-zh-dark.png"><img src="assets/readme/config-stat-desktop-zh-light.png" alt="PLUGINS：四个独立插件" width="23%"></picture></a>
  <a href="#packages"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-stat-mail-zh-dark.png"><img src="assets/readme/config-stat-mail-zh-light.png" alt="PACKAGES：三个 npm 单包" width="23%"></picture></a>
  <a href="https://github.com/Fish-under-sea/Atoll"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-stat-channels-zh-dark.png"><img src="assets/readme/config-stat-channels-zh-light.png" alt="HOST API：1，兼容 Atoll 3.0.0+" width="23%"></picture></a>
</p>

<p><img src="https://img.shields.io/badge/Node.js-24.14%2B-8fd6a0?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white&amp;labelColor=5a544a" alt="Node.js 24.14+"> <img src="https://img.shields.io/badge/Adapter%20License-MIT-8fd6a0?style=flat-square&amp;labelColor=5a544a" alt="插件适配代码许可 MIT"> <img src="https://img.shields.io/badge/mihomo-GPL--3.0-f08a5d?style=flat-square&amp;labelColor=5a544a" alt="随包 mihomo 许可 GPL-3.0"> <img src="https://img.shields.io/badge/Feishu-3.0.1-8fd6a0?style=flat-square&amp;labelColor=5a544a" alt="Feishu 3.0.1"> <img src="https://img.shields.io/badge/Clash-3.0.1-8fd6a0?style=flat-square&amp;labelColor=5a544a" alt="Clash 3.0.1"> <img src="https://img.shields.io/badge/Magpie-3.0.1-8fd6a0?style=flat-square&amp;labelColor=5a544a" alt="Magpie 3.0.1"> <img src="https://img.shields.io/badge/Linkdown-3.0.2-8fd6a0?style=flat-square&amp;labelColor=5a544a" alt="Linkdown 3.0.2"></p>
<p><strong>Atoll Plugins &amp; Configuration · 插件配置仓</strong><br>官方插件、配置说明与发行入口；按需安装，独立运行。</p>

<p>
  <a href="#get-started"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/key-download-zh-dark.png"><img src="assets/readme/key-download-zh-light.png" alt="下载 / Releases" height="40"></picture></a>
  <a href="https://github.com/Fish-under-sea/Atoll-Plugins/releases/tag/v3.0.2"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/key-release-zh-dark.png"><img src="assets/readme/key-release-zh-light.png" alt="更新记录" height="40"></picture></a>
  <a href="https://github.com/Fish-under-sea/Atoll-Plugins/issues"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/key-issues-zh-dark.png"><img src="assets/readme/key-issues-zh-light.png" alt="反馈 / Issues" height="40"></picture></a>
</p>

</div>

<h2 id="intro"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/section-intro-dark.png"><img src="assets/readme/section-intro-light.png" alt="INTRO · 简介" width="100%"></picture></h2>

这里是 Atoll 的插件配置仓，集中提供四个官方插件的功能介绍、配置说明、安装包和更新记录。下载标准 `.atoll-plugin` 包后，可在 Atoll 的「插件」页导入；也可以通过 npm 获取对应插件归档。

每个插件独立保存配置与凭据，按需启动，不共享业务密钥。插件仓只发布插件资源，桌面安装包请前往 [Atoll](https://github.com/Fish-under-sea/Atoll) 。

当前发行（以 `catalog/stable.json` 为唯一权威）：Magpie **3.0.1**、Clash **3.0.1**（内置 mihomo 1.19.34）、飞书 **3.0.1**、链接下载 **3.0.2**（首版只发 GitHub Release，npm 暂缓；全部要求 Atoll ≥ 3.0.0）；详见 [3.0.2 发行说明](docs/releases/3.0.2.md) 。

**最近版本**（仅展示最近 3 版；完整历史见 [历史发行说明](docs/releases) 与 [GitHub Releases](https://github.com/Fish-under-sea/Atoll-Plugins/releases) ）

- **3.0.2** · 链接下载首次进入官方目录：视频解析/下载与 Mega 网盘分享闭环，适配 Atoll 液态玻璃；飞书 / Clash / Magpie 保持 `3.0.1` 不重发。→ [说明](docs/releases/3.0.2.md)
- **3.0.1** · 液态玻璃三区统一与面板隔离优化：Magpie 同步构建 `v0.1.5940+fish.55` 彻底修复模型设置独立面板透穿编辑表单问题；Magpie 与 Clash 统一简化为「主面与卡片 / 浮层与弹窗 / 控件与胶囊」三区、折叠细节滑条，并重校「全透微模糊」与最优清晰字色；飞书同步升级 `3.0.1`。→ [说明](docs/releases/3.0.1.md)
- **3.0.0** · Atoll 3.0.0 全品牌重构与三插件统一升级（`atoll.*`、`.atoll-plugin`、`window.Atoll`、Magpie `v0.1.5940+fish.54`、`AtollClashTun`）。→ [说明](docs/releases/3.0.0.md)
- **2.5.4 及更早** · 见 [历史发行说明](docs/releases) 与 [GitHub Releases](https://github.com/Fish-under-sea/Atoll-Plugins/releases) （`docs/releases/` 历史原文全部完整保留）。

> ⚠️ **3.0.0 是大版本切换**：插件 ID、数据目录、归档后缀（`.atoll-plugin`）与浏览器 SDK（`window.Atoll`）全部升级为 Atoll 3.0.0 契约，要求宿主 **Atoll ≥ 3.0.0**。从 2.x 升级时，Atoll 3.0.0 安装器会自动将既有数据目录平滑迁移并校验后接管。

<h2 id="plugins"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/section-features-dark.png"><img src="assets/readme/section-features-light.png" alt="PLUGINS · 四个插件" width="100%"></picture></h2>

### 飞书通知

面向飞书群机器人的消息通知插件，支持事件筛选、消息模版和签名测试。Webhook 与签名密钥保存在插件独立加密凭据空间中，无本机后台服务，插件卡上显示「无需自启动」。作者：WTStarMark、FISH。

<p align="center"><img src="assets/readme/feishu.png" width="760" alt="飞书通知插件界面"></p>

### Clash 代理

基于 `mihomo`（`v1.19.34`）内核的桌面代理控制插件，随包内置 `GeoSite.dat` 与 `GeoIP.dat` 规则数据，支持多订阅校验切换、代理组与节点延迟测速、Windows 系统代理与用户级环境变量代理（`HTTP_PROXY` / `HTTPS_PROXY` / `NO_PROXY`）接管与自愈看门狗、Windows TUN 虚拟网卡服务管理（`AtollClashTun`），以及独立「外观」调节与 360° Fresnel 液态玻璃主题（支持跟随 Atoll 主题与深色字体单独设置）。代理内核仅绑定本地回环地址，与宿主页状态同步互锁。作者：Elysia395、FISH。

<p align="center"><img src="assets/readme/clash.png" width="760" alt="Clash 代理插件界面"></p>

### Magpie 网关

独立多模型网关与原生桌面管理页，统一管理订阅源、API Key、智能路由组与用量统计，并内置 Obsidian 知识库记忆 Agent（`atoll-magpie-memory`），可直接串联多款本地 Coding Agent。管理页、模型网关与 Atoll 嵌入代理各自采用独立回环端口，并与宿主插件卡共用「自启动」开关；界面支持四区域 360° Fresnel 液态玻璃、Atoll 主题/玻璃「跟随」、自定义壁纸与多层级字体配色。扩展页面插件（如「签到 & 探针」与「破甲」）按 npm 包登记并交由 Magpie 自主拉取更新。作者：FISH、Jassdingk。

<p align="center"><img src="assets/readme/magpie.png" width="760" alt="Magpie 网关插件界面"></p>

### 链接下载

链接下载 `3.0.2` 已进入官方 catalog。基于 `MoyerZhang-Claude/link-downloader` v2.7.0 的视频与网盘链接下载插件。Atoll 适配层和页面使用 MIT；`pan-engine.exe`、无头 `link-core.exe` 与 ffmpeg 作为独立 GPL-3.0 sidecar 随包，源码和构建脚本见 `plugins/linkdown/`。首版完成视频解析/下载与 Mega 网盘分享闭环，并适配 Atoll 液态玻璃；百度/夸克/123 仍需各自的真实分享样本补测。当前 npm 归档为 116.67 MB，首版只发 GitHub Release，npm 暂缓。

<h2 id="get-started"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/section-install-dark.png"><img src="assets/readme/section-install-light.png" alt="INSTALL · 安装使用" width="100%"></picture></h2>

安装前先核对宿主版本：3.0.2 四插件（飞书 3.0.1、Clash 3.0.1、Magpie 3.0.1、链接下载 3.0.2）统一要求 **Atoll ≥ 3.0.0**。

**方式一：Atoll 内插件市场（推荐）**

1. 安装 [Atoll 3.0.1](https://github.com/Fish-under-sea/Atoll/releases/tag/v3.0.1) 。
2. 打开「插件」页 →「检查更新」：官方目录（本仓 `catalog/stable.json`）会列出这四个插件，勾选后确认安装。
3. 安装后确认运行状态；需要账号或订阅的插件，再进入对应页面完成配置。

**方式二：npm 单包**

1. `npm install @fish-under-sea/atoll-plugin-<插件>@3.0.1`（三个 npm 包名见下方「npm 单包」一节；链接下载暂不走 npm）。
2. `npx @fish-under-sea/atoll-plugin-<插件> --out C:/work/plugins`：把已校验的 `.atoll-plugin` 复制到指定目录；目标已存在同名文件时命令会停下，不覆盖。
3. 在 Atoll 的「插件」页导入该 `.atoll-plugin`，其余同方式一。

| 插件 | GitHub 包 | npm 单包 |
| --- | --- | --- |
| 飞书 3.0.1 | [`feishu.atoll-plugin`](https://github.com/Fish-under-sea/Atoll-Plugins/releases/download/v3.0.1/feishu.atoll-plugin) | [`@fish-under-sea/atoll-plugin-feishu`](https://www.npmjs.com/package/@fish-under-sea/atoll-plugin-feishu/v/3.0.1) |
| Clash 3.0.1 | [`clash.atoll-plugin`](https://github.com/Fish-under-sea/Atoll-Plugins/releases/download/v3.0.1/clash.atoll-plugin) | [`@fish-under-sea/atoll-plugin-clash`](https://www.npmjs.com/package/@fish-under-sea/atoll-plugin-clash/v/3.0.1) |
| Magpie 3.0.1 | [`magpie.atoll-plugin`](https://github.com/Fish-under-sea/Atoll-Plugins/releases/download/v3.0.1/magpie.atoll-plugin) | [`@fish-under-sea/atoll-plugin-magpie`](https://www.npmjs.com/package/@fish-under-sea/atoll-plugin-magpie/v/3.0.1) |
| 链接下载 3.0.2 | [`linkdown.atoll-plugin`](https://github.com/Fish-under-sea/Atoll-Plugins/releases/download/v3.0.2/linkdown.atoll-plugin) | —（首版暂缓，体积 116.67 MB） |

<h2 id="packages"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/section-packages-dark.png"><img src="assets/readme/section-packages-light.png" alt="PACKAGES · npm 单包" width="100%"></picture></h2>

每个 npm 包只包含一个对应的插件归档和下载 CLI（bin 名 `atoll-plugin-<插件>`），不运行安装后脚本，不修改 Atoll 或系统设置。当前 npm 上三个官方插件统一为 **3.0.1**，要求 **Node.js ≥ 24** 与 **Atoll ≥ 3.0.0**；链接下载首版只走 GitHub Release。

| npm 单包（完整包名） | 版本 | bin | 说明 |
| --- | --- | --- | --- |
| `@fish-under-sea/atoll-plugin-feishu` | 3.0.1 | `atoll-plugin-feishu` | 含 `feishu.atoll-plugin` |
| `@fish-under-sea/atoll-plugin-clash` | 3.0.1 | `atoll-plugin-clash` | 含 `clash.atoll-plugin` 与 mihomo 许可 |
| `@fish-under-sea/atoll-plugin-magpie` | 3.0.1 | `atoll-plugin-magpie` | 含 `magpie.atoll-plugin` 与 Magpie 许可 |

```powershell
npm install @fish-under-sea/atoll-plugin-clash@3.0.1
npx @fish-under-sea/atoll-plugin-clash --out C:/work/plugins
```

`--out` 只接收一个目录：命令把已校验的 `clash.atoll-plugin`（按 SHA-256 与包内记录比对）复制进去；目标已存在同名文件时直接停下，不覆盖。复制完在 Atoll 的「插件」页导入即可。三个 npm 包名分别是 `feishu`、`clash`、`magpie`，把上例里的 `clash` 换成对应名字即可；链接下载请直接导入 GitHub 归档。

<h2 id="development"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/section-develop-dark.png"><img src="assets/readme/section-develop-light.png" alt="DEVELOP · 插件开发" width="100%"></picture></h2>

需要 Node.js 24 和相邻 Atoll 仓的 SDK。开发暂存、正式插件包和 npm 单包使用不同输出目录。

```powershell
node tools/stage-development.mjs --out C:/work/preview-plugins --sdk ../Atoll/sdk --magpie C:/work/runtimes/magpie.exe --mihomo C:/work/runtimes/mihomo.exe --linkdown C:/work/runtimes/linkdown-service
node tools/build-release.mjs --out C:/work/release-linkdown-3.0.2 --sdk ../Atoll/sdk --linkdown C:/work/runtimes/linkdown-service --version 3.0.2 --only linkdown
node tools/build-npm-packages.mjs --dist C:/work/release-3.0.0/dist --out C:/work/npm-plugin-packages-3.0.0
node --test --test-isolation=none 'plugins/feishu/*.test.mjs' 'plugins/clash/*.test.mjs' 'plugins/magpie/*.test.mjs' 'plugins/linkdown/*.test.mjs' 'shared/*.test.mjs' 'tools/*.test.mjs' 'plugins/magpie/obsidian-plugin/*.test.cjs'
```

### 文档

写插件、改插件、发版之前先看这几份，它们跟着代码一起改：

| 文档 | 讲什么 |
| --- | --- |
| [插件开发者指南](docs/developers/README.md) | 仓库边界、`plugin.json` 的字段、后台 SDK 与页面、行为钩子、读与调用的声明 |
| [液态玻璃与主题联动 Hook](docs/developers/liquid-glass-hooks.md) | 宿主 `Atoll.theme` 与 Magpie `magpie.onGlass` 的 CSS 变量、状态属性、JS 钩子与降级写法 |
| [外部原生窗口 Hook](docs/developers/native-window-hook.md) | 插件外部原生窗口、`file-drop`、`dock` 几何与 `dialogs` 宿主能力接口 |
| [自启动按钮钩子](docs/developers/autostart-hook.md) | `behaviors.autostart` 与 `ATOLL_PLUGIN_AUTOSTART=1` 的唯一行为契约 |
| [插件维护者指南](docs/maintainers/README.md) | 身份表（作者与状态说明只在一处维护）、固定来源与资源、发行流程、开发暂存 |
| [自编译 Magpie](plugins/magpie/tools/README.md) | 补丁清单与每一处为什么补、构建命令、版本标识、跟着上游升级时会踩的坑 |
| [签到&探针说明](https://github.com/Fish-under-sea/magpie-checkin-relay-probe) | 宿主提供哪些读与调用、「预装插件美化」开关怎么工作、素材为什么编进 exe |
| [厂商素材来源](https://github.com/Fish-under-sea/magpie-checkin-relay-probe/tree/main/page/checkin/logos) | 每张厂商图的来源、裁切范围与授权状况 |
| [发行说明](docs/releases/) | 逐版本的改动与验证；最新是 [3.0.2](docs/releases/3.0.2.md) |
| [第三方许可](THIRD_PARTY_NOTICES.md) | 随包运行时的许可与来源（mihomo 的 GPL-3.0、Magpie 的随包许可等） |
| [README 头图维护](assets/readme/MAINTAINING.md) | 头图怎么渲染、字号与卡片尺寸的约束、哪些东西不能换 |

新增插件或改了行为，**先改对应的那份文档，再发版**——上面的链接都不允许指向一份过期的说明。

<h2 id="thanks"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/section-thanks-dark.png"><img src="assets/readme/section-thanks-light.png" alt="THANKS · 致谢" width="100%"></picture></h2>

这些上游项目共同撑起了本仓的插件底座：

### [Magpie](https://github.com/yetone/magpie) · 模型网关与插件宿主

整个 Magpie 插件的地基。供应商注册、页面与面板桥、签到与额度读取、网关路由，全部是上游的代码；本仓写着「Magpie 插件」的那层，实际上只是它的适配层、页面与发布工具。

本仓发布的 `magpie.atoll-plugin` 走的是**其源码自编译**：基线上游 tag，加上 `patches/` 里我们自己的累计补丁。补丁的每一处、为什么补、怎么复现，都写在 [plugins/magpie/tools/README.md](plugins/magpie/tools/README.md) 里。上游的版本标识与第三方声明随包保留（`licenses/Magpie.txt`）。

### [mihomo](https://github.com/MetaCubeX/mihomo) · Clash 内核

Clash 插件的内核是 mihomo，GPL-3.0 许可。节点、订阅、规则、TUN，真正干活的是它；本仓只写适配层与页面，内核一行没改。发行包里带的是官方 release 的 Windows amd64 构建，`licenses/mihomo.txt` 是它随包的许可证全文，源码与构建方式见上游仓库。

### [Our Free Model](https://github.com/Ebony-Vinyl/dsh-our-free-model)

历史上 1.x / 2.x 时期已退役插件（见 `docs/archive/`）的上游开源底座，按许可证要求保留致谢与归属。

### 许可证边界

本仓的插件适配层与发布工具采用 MIT。发行包同时包含上面这些第三方运行时，所以「适配层 MIT」不等于「包含的全部二进制均为 MIT」：以 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 和各插件包内的 `licenses` 目录为准。

<p align="center"><sub>Atoll Official Plugins · Three independent packages · Host API 1</sub></p>
