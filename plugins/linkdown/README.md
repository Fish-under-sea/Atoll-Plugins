# 链接下载

Atoll 插件适配层，调用两个本机 sidecar：

- `service/pan-engine.exe`：网盘分享、磁力、Telegram 等下载队列。
- `service/link-core.exe`：上游视频解析/下载核心的无头构建。
- `service/ffmpeg/`：gpl-shared 构建的 `ffmpeg.exe`、`ffprobe.exe` 和运行库。

适配层、页面和测试使用 MIT；sidecar 保留上游 GPL-3.0 许可，发行包内附
`licenses/linkdown-gpl.txt`、`licenses/ffmpeg-gpl.txt` 和对应源码说明。

构建与开发步骤见 `tools/README.md`，上游锁定见 `UPSTREAM.md`。
