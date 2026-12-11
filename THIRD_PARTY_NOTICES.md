# 第三方组件

此仓的 Dock 插件适配代码沿用 MIT 许可；各上游组件保留自己的许可证，组合发行不更改原版权。

| 组件 | 固定版本／来源 | 许可与源码 |
| --- | --- | --- |
| Magpie | 上游 `yetone/magpie` 基线 `v0.1.5940` + 本仓补丁 `fish.55` 源码自编译（随包 exe；补丁清单见 `plugins/magpie/tools/README.md`） | [MIT 原文](licenses/Magpie.txt)；[基线源码](https://github.com/yetone/magpie/tree/v0.1.5940) |
| mihomo | v1.19.34；Windows amd64 compatible | [GPL-3.0 原文](licenses/mihomo.txt)；[对应源码和构建资料](https://github.com/MetaCubeX/mihomo/tree/v1.19.34) |
| 链接下载器核心 | `MoyerZhang-Claude/link-downloader` v2.7.0，commit `fb5fca2980622fa8afbbbd8cd6a38bf08c76b6fa`；`pan-engine.exe` 与无头 `link-core.exe` 由本仓构建脚本从该源码生成 | [GPL-3.0 原文](licenses/linkdown-gpl.txt)；[基线源码](https://github.com/MoyerZhang-Claude/link-downloader/tree/v2.7.0)；构建见 `plugins/linkdown/tools/` |
| yt-dlp | 2026.11.23；link-core 的视频解析依赖 | [Unlicense 原文](licenses/yt-dlp.txt)；[源码](https://github.com/yt-dlp/yt-dlp) |
| yt-dlp-ejs | 0.8.0；YouTube JS 运行时依赖 | [源码与许可证](https://github.com/yt-dlp/ejs) |
| curl_cffi | 0.16.3；HTTP 指纹依赖 | [MIT 源码](https://github.com/lexiforest/curl_cffi) |
| FFmpeg | yt-dlp FFmpeg-Builds `win64 gpl-shared`；只分发 `ffmpeg.exe`、`ffprobe.exe` 与 DLL | [GPL-3.0 原文](licenses/ffmpeg-gpl.txt)；[对应源码与构建](https://github.com/yt-dlp/FFmpeg-Builds) |
| mihomo geo 数据 | GeoSite.dat / GeoIP.dat；取自 `MetaCubeX/meta-rules-dat` latest（geosite 由 v2fly 域名表汇总，geoip 由 GeoLite2 汇总） | [项目与许可说明](https://github.com/MetaCubeX/meta-rules-dat)；随 Clash 插件内置，用于国内直连与分类分流，运行时不联网下载 |
| OFM | 已退役（2026-10-25 暂停维护）：仅历史发行包 2.0.1 内随包 `dsh-our-free-model` standalone 构建，当前包不再携带 | [原始项目](https://github.com/Ebony-Vinyl/dsh-our-free-model)；历史 LICENSE 与 NOTICE 以该发行包为准 |
| Dock Node／浏览器 SDK | FISH Dock 2.3.4+（含 `FishDock.theme` 钩子）；宿主 API 1 | [源码](https://github.com/Fish-under-sea/FISH-Dock/tree/main/sdk)；MIT |

mihomo 为上游未修改二进制，发行 ZIP 的 SHA-256 为 `cd6738d4648cc1a5f48049a1343b697ab510889d648f045c5c780fc1ab443a79`，解压后可执行文件为 `5a0231811a80b27477ebdee15684b41946d01afbd2114534e9a4b256125ca147`；Magpie 为源码自编译，逐版摘要以当次发行记录与商店索引为准。`linkdown` 的 `pan-engine.exe` 和 `link-core.exe` 为 GPL-3.0 上游的独立构建，适配层仍为 MIT；最终插件包另以商店索引和 SHA256SUMS 记录摘要。

Windhawk 由 Dock 安装包分发，不属于此仓业务插件。运行时不附带个人账号、Cookie、订阅或密钥。
