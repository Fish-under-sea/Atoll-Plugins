# Atoll-Plugins 插件仓 · Agent 必读

> 本文件仅载**跨机器口径**与插件开发/发布的关键契约；本机路径与工具链见 `docs/agents/local/<用户名>.md`；issue / PR 规范见 `.github/CONTRIBUTING.md`。

## 零、先读本机档案

- 开工前取 `$env:USERNAME` 规范化（小写、非 ASCII 与空白转 `-`），仅读取 `docs/agents/local/<用户名>.md`（如 `Fish` → `docs/agents/local/fish.md`）；建档方法与模板见 [`docs/agents/README.md`](docs/agents/README.md)。
- **优先级**：路径、工具链、凭据与缓存位置以本机档案为准；规则、契约与发布口径以本文件为准。

## 一、仓库边界与模块位置

| 目录 | 说明 |
| --- | --- |
| `catalog/` | 商店目录，`stable.json` 是插件**版本与摘要的唯一权威** |
| `plugins/` | 官方插件：`magpie/`、`clash/`、`feishu/`、`linkdown/`（历史归档见 `docs/archive/`） |
| `shared/` | 共用运行时：`gateway.mjs`、`child.mjs`、`errors.mjs`、`dock.css` 与对应测试 |
| `tools/` | 构建、打包、校验、渲染脚本（`build-release.mjs`、`build-npm-packages.mjs`、`verify-release.mjs`、`crc32.mjs`、`stage-development.mjs`、`render-readme.mjs`） |
| `docs/` | 开发者指南、维护者指南、计划、规格、发行说明与个人环境档案 |
| `assets/`、`licenses/` | README 头图与第三方许可 |

桌面宿主源码与问题归属 `Fish-under-sea/Atoll`。

## 二、文档导航

| 任务 | 对应文档 |
| --- | --- |
| 插件开发、SDK、Hook 与构建验证 | [`docs/developers/README.md`](docs/developers/README.md) |
| 液态玻璃与外部原生窗口 Hook | [`docs/developers/liquid-glass-hooks.md`](docs/developers/liquid-glass-hooks.md)、[`docs/developers/native-window-hook.md`](docs/developers/native-window-hook.md) |
| 视觉设计语言 | [`docs/developers/design-language.md`](docs/developers/design-language.md) |
| 维护、发版顺序与商店更新 | [`docs/maintainers/README.md`](docs/maintainers/README.md) |
| 发行说明与本机档案规范 | `docs/releases/<ver>.md`、[`docs/agents/README.md`](docs/agents/README.md) |

## 三、摘要与版本权威

- 插件摘要统一由 `tools/build-release.mjs` 生成并经 `tools/verify-release.mjs` 校验，权威落点为 `catalog/stable.json`（`sha256` / `bytes` / `url`）与 GitHub Release `SHA256SUMS`。
- 各插件独立发版，版本以 `catalog/stable.json` 为准；ZIP CRC 校验统一走 `tools/crc32.mjs`。
- 宿主侧资源清单与 `<exe>.sha256` 归属 `Fish-under-sea/Atoll`。

## 四、打包与发布

1. 构建：`node tools/build-release.mjs`，输出到新临时目录（如 `.work/` 下独立子目录）。
2. 校验：`node tools/verify-release.mjs`，核对 ZIP CRC、文件长度、`.mjs` 语法门与 `stable.json` 三字段。
3. npm 单包：`node tools/build-npm-packages.mjs --only <id> --version <ver>`，输入为当次构建的 `<id>.atoll-plugin`。
4. 发行：上传 `<id>.atoll-plugin` 与 `SHA256SUMS` 至 GitHub Release，同步更新 `catalog/stable.json`、`README.md`、`README.en.md` 与 `docs/releases/<ver>.md`；GitHub Release 与 npm 同版发布，大包发布后约 2 分钟校验官方源与 npmmirror 的 `latest`。
5. 同步宿主仓 Packages 栏：npm 源到位后在宿主仓触发 `gh workflow run sync-plugin-packages.yml --repo Fish-under-sea/Atoll`（单包可加 `-f only=<feishu|clash|magpie>`）。

## 五、环境坑与处置

| 现象 | 原因 | 处置 |
| --- | --- | --- |
| `npm pack` / `npm publish` 报 `Z_DATA_ERROR`；`verify-release` 报 ZIP CRC 错 | 部分机器 Node 24 zlib 处理大 buffer 异常 | 校验走 `tools/crc32.mjs`；发 npm 切换至 Node 22 便携版（`v22.23.4`） |
| `npm` / `go` 缓存权限拒绝（`EPERM`） | 默认缓存落在受限目录 | 指向本机档案指定缓存根或工作区 `.work\go\` |
| `node --test` 报 `spawn EPERM` 或无头浏览器管道被拒 | 沙箱限制管道 stdio / 命名管道 | 测试可用 `--test-isolation=none` 暂代，真实子进程或渲染命令被拒后申请原命令单次授权重跑，不删断言 |
| `git push` TLS 波动或 credential helper 拉不起 | TLS 通道不稳 / 沙箱禁命名管道 | 加 `-c http.sslBackend=openssl -c http.version=HTTP/1.1`；用 `gh auth token` 临时 URL 推送后 `git fetch` 对齐 |
| `gh` 报 `fatal: not a git repository` | 未在仓库目录执行 | 显式传入 `--repo <owner>/<repo>` |

### Go 工具链（Magpie 自编译）

上游 `yetone/magpie` 的 `go.mod` 要求 `go 1.26.8`（本机路径见个人档案）：

```powershell
$env:GOROOT  = '<Go 根>'
$env:GOPROXY = 'https://goproxy.cn,direct'
$env:GOPATH  = '<工作区>\.work\go\gopath'
$env:GOCACHE = '<工作区>\.work\go\gocache'
$env:GOTMPDIR= '<工作区>\.work\go\tmp'
& '<Go 根>\bin\go.exe' version
```

- 上游安装包：`https://mirrors.ustc.edu.cn/golang/go1.26.8.windows-amd64.zip`（SHA-256 `b92c3b2adae85a11ba71fe7216daf0d84e82af4c8ab6c5625807f28622043a59`）；大批量搬移用 `robocopy /MOVE`。
- `plugins/magpie/tools/build-magpie.ps1` 支持 `-UpstreamRoot` 指定上游源码树，工具链默认读取 `<构建根>\toolchain\go` 或参数指定。

## 六、提交与交付

- 提交用中文 Conventional Commits（`feat(magpie): …` / `fix(clash): …` / `docs(release): …` / `chore(catalog): …`），保持单一职责。
- 仅提交源码与文档；纯个人环境档案更新按 `docs/agents/README.md` 单独提交。
