# MiniSkydive 插件适配器

MiniSkydive 插件把 Windows 客户端的会话控制条贴到 Atoll 主岛胶囊底部。插件不会复制 MiniSkydive 的模型或语音资源，运行前需要本机已有 MiniSkydive Windows x64 安装目录。

## 开发预览

```powershell
node tools/stage-development.mjs --out C:\Temp\atoll-miniskydive-stage --sdk D:\Atoll\sdk --only miniskydive
```

然后以 Atoll 调试版启动，并把 `ATOLL_DEV_PLUGINS` 指向生成的目录。插件会优先读取 `MINISKYDIVE_ROOT`，接着尝试 `%LOCALAPPDATA%\Programs\MiniSkydive` 和 `%LOCALAPPDATA%\MiniSkydive`。

## Windows 客户端要求

适配器调用客户端的无窗口模式和本地控制通道。

```text
windows/miniskydive_win.py --headless --control-port <loopback-port>
```

控制通道只监听 `127.0.0.1`，每个连接发送一行 JSON。插件使用 `status`、`text`、`stop`、`live.toggle` 和 `quit`，不会把控制端口暴露到局域网。

Windows 采集器复用一个 `mss` 会话，避免每帧重新创建设备上下文。需要重新生成 Windows 安装包时，在 MiniSkydive 仓库执行现有的打包脚本。
