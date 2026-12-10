# 本机环境档案 · Fish

> 机器：Fish（`$env:USERNAME`），用户目录 `C:\Users\Fish`。
> 通用工具链/缓存规则见全局约定，跨机器口径见仓库根 [AGENTS.md](../../../AGENTS.md)；本文件仅记 Atoll-Plugins 本机专属路径与现象。

## 一、工作区与专属路径

| 项 | 值 |
| --- | --- |
| 本仓路径 | `D:\Harbor\01_Core\Atoll-Plugins` |
| 宿主仓路径 | `D:\Harbor\01_Core\Atoll`（`sdk/{browser/bridge.js,node/plugin.mjs}` 暂存至 `.work\` 联调） |
| 通用工具 / 脚本根 | 见全局约定（`D:\Harbor\04_Toolchain\` 与 `D:\Harbor\03_Kits\`） |

## 二、本仓专用工具链

| 工具 | 路径与版本 | 用途 |
| --- | --- | --- |
| Node（常规 / 测试） | `C:\Program Files\nodejs\node.exe`（`v24.14.0`） | 默认 PATH 入口 |
| Node（发 npm 专用） | `D:\Harbor\04_Toolchain\runtimes\node\22.23.4`（`npm 10.9.9`） | 发 npm 前置入 `PATH` 最前 |
| Go（Magpie 自编译） | `D:\Harbor\04_Toolchain\runtimes\go\1.26.8`（`go1.26.8 windows/amd64`） | 对齐上游 `yetone/magpie` |
| mihomo（Clash 内核） | `D:\Harbor\04_Toolchain\bins\mihomo\v1.19.34\mihomo.exe` | Clash 随包内核 |
| Edge + Playwright | `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` + `D:\Harbor\04_Toolchain\bins\magpie-browser-1.64.1\node_modules\playwright-core` | 浏览器回归与 `tools/render-readme.mjs` 渲染 |
| 7-Zip | `C:\Program Files\7-Zip\7z.exe` | 归档完整性校验 |
| Node TLS 辅助脚本 | `D:\Harbor\03_Kits\Atoll\`（`fetch-file.mjs`、`fetch-asset-resume.mjs`） | 走 Node TLS 下载或断点续传 |

## 三、本仓环境变量（Go 编译）

| 变量 | 建议值 | 说明 |
| --- | --- | --- |
| `GOROOT` | `D:\Harbor\04_Toolchain\runtimes\go\1.26.8` | 指向本机 Go 1.26.8 |
| `GOPATH` / `GOCACHE` / `GOTMPDIR` | `<本仓>\.work\go\{gopath,gocache,tmp}` | 自编译临时 Go 缓存隔离在本仓 `.work\go\` |
| `GOPROXY` | `https://goproxy.cn,direct` | 国内代理加速拉取 Go 模块 |

## 四、凭据文件位置（仅登记路径）

| 凭据 | 文件路径 | 说明 |
| --- | --- | --- |
| npm 令牌 | `C:\Users\Fish\.npmrc` | 报 `401` / `404` 时由用户刷新 |
| Git 凭据 | `C:\Users\Fish\.git-credentials` | 唯一权威凭据文件 |
| GitHub CLI | `C:\Users\Fish\AppData\Roaming\GitHub CLI\hosts.yml` | 直接使用 `gh` 或 `gh auth token` |

## 五、本机特有现象

| 现象 | 处置 |
| --- | --- |
| Clash TUN 下叠加 `HTTP(S)_PROXY=http://127.0.0.1:7895` | 当前会话清除 `HTTP_PROXY` / `HTTPS_PROXY`，走原生 TUN 满速上传 |
| `node --test --test-isolation=none` 偶发句柄挂起 | 优先使用默认进程隔离 `node --test` |
| 本机 `schannel` 偶发 `SEC_E_NO_CREDENTIALS` | 改走 Node TLS（`D:\Harbor\03_Kits\Atoll\fetch-file.mjs` 或 OpenSSL） |

## 六、最近一次核对

- 日期：2026-12-10
- 核对人：Fish
