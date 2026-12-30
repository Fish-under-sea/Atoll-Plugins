# 可复现构建脚本：magpie Windows amd64。
# 依据上游 Makefile 的 release-windows 目标（两段式：launcher .com + 主 exe）。
# 本机无 make，故手写等价流程；本机 Schannel 坏，go 只走 GOPROXY（goproxy.cn），不用 curl/IWR。
#
# 用法：
#   pwsh -File build-magpie.ps1                                  # 干净基线，版本标识跟随下面默认的 tag
#   pwsh -File build-magpie.ps1 -VersionTag v0.1.5940+fish.54 -FileVersion 0.1.5940.54 -ProductName "magpie atoll"
#   pwsh -File build-magpie.ps1 -UpstreamRoot ..\upstream-2336    # 上游升级时指向新 tag 的 worktree
[CmdletBinding()]
param(
  # 版本串不写死：#31 起由 patches/upstream.json（follow-upstream.ps1 生成）给出，
  # 留空即读它；显式传则覆盖。
  [string]$VersionTag = '',
  [string]$FileVersion = '',
  [string]$ProductName = 'magpie atoll',
  # 自带的 winres.json（带 fish 标记的版本资源）；留空用 upstream 的 build/windows/winres.json
  [string]$WinresJson = '',
  # 上游源码目录；留空用本目录旁的 upstream
  [string]$UpstreamRoot = '',
  # 可显式复用本机工具链与工作区缓存，不必为构建复制整棵 Go 安装。
  [string]$GoRoot = '',
  [string]$CacheRoot = '',
  [string]$Out = '',
  # 落后闸门：默认开着，基线跟不上就拒绝编译（#31）。明确「这次不算发版产物」
  # 时才关掉。
  [switch]$SkipFreshness
)

$ErrorActionPreference = 'Stop'

# 落后闸门（#31 第二节第 5 条）：基线跟不上就别编了——编出来的东西迟早要重打。
# 判据在 check-upstream-freshness.ps1 里：≤24 小时 或 ≤10 个 tag，两项都超才拦。
if (-not $SkipFreshness) {
  $gate = Join-Path $PSScriptRoot 'check-upstream-freshness.ps1'
  if (Test-Path $gate) {
    & $gate -RequireLatest
    if ($LASTEXITCODE -ne 0) {
      throw "上游落后闸门未通过（exit $LASTEXITCODE）：先跑 tools\follow-upstream.ps1 追平，或用 -SkipFreshness 明确跳过"
    }
  }
}

# 版本串的兜底来源：**最新那份补丁的文件名**——它本来就写着基线 tag 与 fish 序号
# （`magpie-v0.1.2799+fish.16.patch`），是「这棵树打了什么」的唯一权威。
# 不读 patches/upstream.json：那份是 follow-upstream.ps1 的**目标基线诊断记录**
# （可能指向还没追平的 tag），拿它当版本串会把基线说错。
if (-not $VersionTag) {
  $patchDir = Join-Path (Split-Path -Parent $PSScriptRoot) 'patches'
  $newest = Get-ChildItem $patchDir -Filter 'magpie-v*+fish.*.patch' -File |
    Where-Object { $_.Name -match '^magpie-(v\d+\.\d+\.\d+)\+fish\.(\d+)\.patch$' } |
    Sort-Object { [int]($_.Name -replace '^.*\+fish\.(\d+)\.patch$', '$1') } |
    Select-Object -Last 1
  if (-not $newest) { throw "没有 -VersionTag，也找不到可解析的补丁：$patchDir" }
  $null = $newest.Name -match '^magpie-(v\d+\.\d+\.\d+)\+fish\.(\d+)\.patch$'
  $VersionTag = "$($Matches[1])+fish.$($Matches[2])"
  if (-not $FileVersion) { $FileVersion = "$($Matches[1] -replace '^v', '').$($Matches[2])" }
}
if (-not $VersionTag) { throw '版本串为空：显式传 -VersionTag，或确认 patches/ 下有可解析的补丁名' }

# 构建根（工具链、模块缓存、dist 所在）默认是上游源码的父目录：脚本在仓里跑时
# $PSScriptRoot 是插件目录，那里没有 toolchain，不能拿它当根。
$Upstream = if ($UpstreamRoot) { (Resolve-Path $UpstreamRoot).Path } else { Join-Path (Split-Path -Parent $PSScriptRoot) '.tools\upstream' }
$T = if (Test-Path (Join-Path (Split-Path -Parent $PSScriptRoot) 'toolchain\go')) { Split-Path -Parent $PSScriptRoot } else { Split-Path -Parent $Upstream }
$Goroot = if ($GoRoot) { [IO.Path]::GetFullPath($GoRoot) } else { Join-Path $T 'toolchain\go' }
if (-not (Test-Path (Join-Path $Goroot 'bin\go.exe'))) { throw "找不到 Go 工具链：$Goroot（用 -UpstreamRoot 指向 <构建根>\upstream-<tag>，工具链在构建根的 toolchain\go）" }

$env:GOROOT = $Goroot
$env:PATH = "$Goroot\bin;$env:PATH"
$env:GOPATH = if ($CacheRoot) { Join-Path $CacheRoot 'gopath' } else { Join-Path $T 'go-path' }
if (-not $env:GOMODCACHE) { $env:GOMODCACHE = Join-Path $env:GOPATH 'pkg\mod' }
$env:GOCACHE = if ($CacheRoot) { Join-Path $CacheRoot 'cache' } else { Join-Path $T 'go-cache' }
# 本机 %TEMP% 对受限进程不可写（mkdir Access is denied），go build 的工作目录必须落在工作区里。
$env:GOTMPDIR = if ($CacheRoot) { Join-Path $CacheRoot 'tmp' } else { Join-Path $T 'go-tmp' }
New-Item -ItemType Directory -Force -Path $env:GOTMPDIR | Out-Null
$env:TMP = $env:GOTMPDIR
$env:TEMP = $env:GOTMPDIR
$env:GOPROXY = 'https://goproxy.cn,direct'
$env:GOSUMDB = 'sum.golang.org'
$env:GOTOOLCHAIN = 'local'
$env:CGO_ENABLED = '0'
$env:GOOS = 'windows'
$env:GOARCH = 'amd64'

# 四段数字版本：默认由 tag 推出（v0.1.2336+fish.3 → 0.1.2336）
if (-not $FileVersion) { $FileVersion = ($VersionTag -replace '^v', '' -replace '[^0-9.].*$', '') }
if (-not $Out) { $Out = Join-Path $T 'dist\magpie-windows-amd64.exe' }
New-Item -ItemType Directory -Force -Path (Split-Path -Parent $Out) | Out-Null

Push-Location $Upstream
try {
  # 补丁会往管理页的脚本里插入东西（i18n 文案、插件页逻辑…）。一个漏掉的逗号就会让
# 整个管理页白屏（2026-11-06 实翻：i18n.js 少个逗号 → I18N 未定义 → 页面只剩导航栏）。
# 编之前把 assets 下每个 js 过一遍 `node --check`，有语法错就不许出包。
$assets = Join-Path $Upstream 'internal\gui\assets'
$node = (Get-Command node -ErrorAction SilentlyContinue)?.Source
if ($node -and (Test-Path $assets)) {
  $broken = @()
  Get-ChildItem $assets -Recurse -File -Filter '*.js' | ForEach-Object {
    & $node --check $_.FullName 2>$null
    if ($LASTEXITCODE -ne 0) { $broken += $_.FullName.Substring($assets.Length + 1) }
  }
  if ($broken.Count) { throw "管理页脚本语法错误，拒绝打包：$($broken -join '、')" }
  Write-Host "== 0/3 管理页脚本语法检查通过"
}

# 悬空引用闸门：补丁「删了某个顶层声明、但文件还在引用它」＝重放漏搬了配套 hunk。
# 语法检查拦不住这类问题（`node --check` 只看语法），编译也拦不住（JS 是内嵌资源），
# 只有运行时才 `ReferenceError`。fish.31 就是这样把 `const foldNeeded = {}` 删掉、
# 漏了改 `drawFold()`，2.3.5 点开任一供应商就炸（2026-11-10 实翻）。
$gate = Join-Path $PSScriptRoot 'check-assets-refs.mjs'
$patchFile = Join-Path (Join-Path (Split-Path -Parent $PSScriptRoot) 'patches') "magpie-$VersionTag.patch"
if ($node -and (Test-Path $gate) -and (Test-Path $patchFile)) {
  & $node $gate $Upstream $patchFile
  if ($LASTEXITCODE -ne 0) { throw "悬空引用闸门未通过（见上）：补丁删掉的声明仍被引用，拒绝打包" }
  Write-Host "== 0b/3 悬空引用闸门通过"
}
Write-Host "== 1/3 winres（图标 / DPI 清单 / 版本资源）"
  # FileVersion 保持四段数字；产品名/版权等字符串来自 winres json，便于与官方版区分。
  $json = if ($WinresJson) { $WinresJson } else { Join-Path $Upstream 'build\windows\winres.json' }
  & go run github.com/tc-hib/go-winres@v0.3.3 make --in $json --arch amd64 --out rsrc `
    --file-version "$FileVersion" --product-version "$FileVersion"
  if ($LASTEXITCODE -ne 0) { throw "winres 失败（exit $LASTEXITCODE）" }

  # Atoll 仅通过 `magpie.exe web --addr ... --no-open` 启动，不安装到系统 PATH、也不需要
  # 独立的终端等待器 magpie.com（省略 comlauncher 可省 1.81 MB）；同时以 atoll_noartifacts
  # 跳过已移除 Artifacts 功能的离岸 JS/字体嵌入（仅保留 README 用 mermaid.js.gz，再省 ~2.5 MB）。
  $buildTags = 'production,atoll_noartifacts'
  if (Test-Path (Join-Path $Upstream 'build\assetpack')) {
    Write-Host "== 2/3 assets-pack（压缩 UI / 数据 / chat 资源）"
    & go run ./build/assetpack internal/gui/assets internal/gui/assets.zip
    if ($LASTEXITCODE -ne 0) { throw "assetpack 失败（exit $LASTEXITCODE）" }
    if (Test-Path (Join-Path $Upstream 'build\datapack')) {
      & go run ./build/datapack
      if ($LASTEXITCODE -ne 0) { throw "datapack 失败（exit $LASTEXITCODE）" }
    }
    if (Test-Path (Join-Path $Upstream 'build\chatpack')) {
      & go run ./build/chatpack internal/gateway/chatpage/chat-demo-v0.1.1.zip internal/gateway/chatpage/chat-demo.packed.zip
      if ($LASTEXITCODE -ne 0) { throw "chatpack 失败（exit $LASTEXITCODE）" }
    }
    $buildTags = 'production,packedassets,grpcnotrace,atoll_noartifacts'
  }

  # 上游 v0.1.8xxx 起提供 build/leandeps.sh 等价机制：把 Wails 复制到临时 .leandeps，
  # 去掉会触发 reflect.MethodByName 保留全量导出方法的 getMethods，单 exe 立减 ~10-15 MB。
  $modfileArgs = @()
  $leanDir = Join-Path $Upstream '.leandeps'
  if (Test-Path (Join-Path $Upstream 'build\leandeps.sh')) {
    Write-Host "== 2c/3 leandeps（剥离 Wails reflect 死方法保留，减重 ~10+ MB）"
    $wailsSrc = (& go list -m -f '{{.Dir}}' github.com/wailsapp/wails/v3).Trim()
    if (-not $wailsSrc -or -not (Test-Path $wailsSrc)) {
      & go mod download github.com/wailsapp/wails/v3 | Out-Null
      $wailsSrc = (& go list -m -f '{{.Dir}}' github.com/wailsapp/wails/v3).Trim()
    }
    if (-not $wailsSrc -or -not (Test-Path $wailsSrc)) { throw "leandeps: 找不到 Wails 模块目录" }
    if (Test-Path $leanDir) { Remove-Item $leanDir -Recurse -Force }
    New-Item -ItemType Directory -Force -Path $leanDir | Out-Null
    Copy-Item -Path $wailsSrc -Destination (Join-Path $leanDir 'wails') -Recurse -Force
    Get-ChildItem (Join-Path $leanDir 'wails') -Recurse -File | ForEach-Object { $_.IsReadOnly = $false }
    $bindFile = Join-Path $leanDir 'wails\pkg\application\bindings.go'
    $bindText = Get-Content $bindFile -Raw
    $needle = 'func getMethods(value any) ([]*BoundMethod, error) {'
    if (-not $bindText.Contains($needle)) { throw "leandeps: $bindFile 签名变化，请核对上游 build/leandeps.sh" }
    $stub = "// magpie (build/leandeps.sh): magpie binds no services, and reflect`n// here keeps every exported method of every type in the binary.`nfunc getMethods(value any) ([]*BoundMethod, error) {`n`treturn nil, fmt.Errorf(`"this build of magpie binds no services: %T`", value)`n}`n`nfunc getMethodsReflect(value any) ([]*BoundMethod, error) {"
    $bindText = $bindText.Replace($needle, $stub)
    [IO.File]::WriteAllText($bindFile, $bindText, (New-Object System.Text.UTF8Encoding($false)))
    Copy-Item (Join-Path $Upstream 'go.mod') (Join-Path $leanDir 'go.mod') -Force
    Copy-Item (Join-Path $Upstream 'go.sum') (Join-Path $leanDir 'go.sum') -Force
    Add-Content (Join-Path $leanDir 'go.mod') "`nreplace github.com/wailsapp/wails/v3 => ./.leandeps/wails" -Encoding utf8
    $modfileArgs = @("-modfile=$($leanDir)\go.mod")
  }

  Write-Host "== 3/3 主 exe（-tags $buildTags，windowsgui）"
  & go build @modfileArgs -tags $buildTags -trimpath `
    -ldflags "-s -w -X runtime.godebugDefault=profstackdepth=20 -X main.version=$VersionTag -H windowsgui" -o $Out .
  if ($LASTEXITCODE -ne 0) { throw "主 exe 构建失败（exit $LASTEXITCODE）" }
}
finally {
  Remove-Item (Join-Path $Upstream '.leandeps') -Recurse -Force -ErrorAction SilentlyContinue
  Remove-Item (Join-Path $Upstream 'rsrc_windows_*.syso') -Force -ErrorAction SilentlyContinue
  Remove-Item (Join-Path $Upstream 'internal/update/launcher-*.com') -Force -ErrorAction SilentlyContinue
  Remove-Item (Join-Path $Upstream 'internal/gui/assets.zip') -Force -ErrorAction SilentlyContinue
  Remove-Item (Join-Path $Upstream 'internal/gateway/chatpage/chat-demo.packed.zip') -Force -ErrorAction SilentlyContinue
  Pop-Location
}

$item = Get-Item $Out
$hash = (Get-FileHash $Out -Algorithm SHA256).Hash.ToLower()
Write-Host ""
Write-Host "BUILT  : $($item.FullName)"
Write-Host "BYTES  : $($item.Length)"
Write-Host "MB     : $([math]::Round($item.Length / 1MB, 2))"
Write-Host "SHA256 : $hash"
Write-Host "VER    : $VersionTag / FileVersion=$FileVersion / Product=$ProductName"
[pscustomobject]@{ Path = $item.FullName; Bytes = $item.Length; Sha256 = $hash; Version = $VersionTag; FileVersion = $FileVersion } |
  ConvertTo-Json -Compress | Set-Content (Join-Path (Split-Path -Parent $Out) 'last-build.json') -Encoding utf8