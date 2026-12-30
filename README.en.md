<div align="center">

<p>
  <a href="README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-key-zh-en-dark.png"><img src="assets/readme/config-key-zh-en-light.png" alt="中文" height="40"></picture></a>
  <a href="README.en.md"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-key-en-en-dark.png"><img src="assets/readme/config-key-en-en-light.png" alt="English" height="40"></picture></a>
  <a href="docs/developers/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-key-start-en-dark.png"><img src="assets/readme/config-key-start-en-light.png" alt="Developer guide" height="40"></picture></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-hero-en-dark.png">
  <img src="assets/readme/config-hero-en-light.png" alt="Atoll Plugins & Configuration: Official plugins, config guides & release packages" width="1448">
</picture>

<p>
  <a href="https://github.com/Fish-under-sea/Atoll-Plugins/releases/tag/v3.0.1"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-stat-version-en-dark.png"><img src="assets/readme/config-stat-version-en-light.png" alt="VERSION: 3.0.1 (Feishu 3.0.1 / Clash 3.0.1 / Magpie 3.0.1)" width="23%"></picture></a>
  <a href="#plugins"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-stat-desktop-en-dark.png"><img src="assets/readme/config-stat-desktop-en-light.png" alt="PLUGINS: 3 independent plugins" width="23%"></picture></a>
  <a href="#packages"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-stat-mail-en-dark.png"><img src="assets/readme/config-stat-mail-en-light.png" alt="PACKAGES: 3 npm single packages" width="23%"></picture></a>
  <a href="https://github.com/Fish-under-sea/Atoll"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-stat-channels-en-dark.png"><img src="assets/readme/config-stat-channels-en-light.png" alt="HOST API: 1, Atoll 3.0.0+" width="23%"></picture></a>
</p>

<p><img src="https://img.shields.io/badge/Node.js-24.14%2B-8fd6a0?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white&amp;labelColor=5a544a" alt="Node.js 24.14+"> <img src="https://img.shields.io/badge/Adapter%20License-MIT-8fd6a0?style=flat-square&amp;labelColor=5a544a" alt="Adapter License MIT"> <img src="https://img.shields.io/badge/mihomo-GPL--3.0-f08a5d?style=flat-square&amp;labelColor=5a544a" alt="Bundled mihomo License GPL-3.0"> <img src="https://img.shields.io/badge/Feishu-3.0.1-8fd6a0?style=flat-square&amp;labelColor=5a544a" alt="Feishu 3.0.1"> <img src="https://img.shields.io/badge/Clash-3.0.1-8fd6a0?style=flat-square&amp;labelColor=5a544a" alt="Clash 3.0.1"> <img src="https://img.shields.io/badge/Magpie-3.0.1-8fd6a0?style=flat-square&amp;labelColor=5a544a" alt="Magpie 3.0.1"></p>
<p><strong>Atoll Plugins &amp; Configuration</strong><br>Official Atoll plugins, configuration guides, and release packages; install on demand, isolated per plugin.</p>

<p>
  <a href="#get-started"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-key-download-en-dark.png"><img src="assets/readme/config-key-download-en-light.png" alt="Downloads" height="40"></picture></a>
  <a href="https://github.com/Fish-under-sea/Atoll-Plugins/releases/tag/v3.0.1"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-key-release-en-dark.png"><img src="assets/readme/config-key-release-en-light.png" alt="Changelog" height="40"></picture></a>
  <a href="https://github.com/Fish-under-sea/Atoll-Plugins/issues"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/config-key-issues-en-dark.png"><img src="assets/readme/config-key-issues-en-light.png" alt="Issues" height="40"></picture></a>
</p>

</div>

<h2 id="intro"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/section-intro-dark.png"><img src="assets/readme/section-intro-light.png" alt="INTRO" width="100%"></picture></h2>

This repository hosts the three official plugins for Atoll along with configuration guides, `.atoll-plugin` archives, and release notes. Download standard `.atoll-plugin` archives and import them on the Atoll **Plugins** page, or fetch single-plugin archives from npm.

Each plugin stores its configuration and credentials in an isolated namespace (`~/.atoll/.atoll-plugin-*`), starts on demand, and never shares secrets across plugins. This repository publishes plugin packages only; desktop installers live in [Atoll](https://github.com/Fish-under-sea/Atoll).

Current release (`catalog/stable.json` is the single source of truth): Magpie **3.1.2**, Clash **3.1.0** (bundles FlClash's Concord v0.1.1+3 Rust core), and Feishu **3.0.1** (all require Atoll ≥ 3.0.0); see [3.1.2 Release Notes](docs/releases/3.1.2.md).

**Recent Releases** (showing the latest 3 releases; full history in [Release Notes](docs/releases) and [GitHub Releases](https://github.com/Fish-under-sea/Atoll-Plugins/releases))

- **3.1.2** · Fixed the `3.1.1` blank Library regression caused by removing `artifacts.js` while `client.js` still invoked `artifactsPage()` (`v0.1.8044+fish.58`), restoring sidebar folding and the three kept Library tabs (**Instructions / MCP servers / Skills**); unified cross-page UI copy and backend filtering across Settings Sync/Export/Import, Global Search, Plugins Built-in, MCP Market, Gateway API Keys, Disconnect dialog, Privacy copy, and 5-locale `i18n.js` (also resolving 2 duplicate routing i18n keys) with headless Chrome E2E verification passing at 0 exceptions / 0 console errors; Clash stays `3.1.0` and Feishu stays `3.0.1`. → [Notes](docs/releases/3.1.2.md)
- **3.1.1** · Magpie synced to upstream `v0.1.8044` (`fish.57`), Library slimmed down to only **Instructions / MCP servers / Skills**, all sponsor/partner ads and telemetry removed from Plugins Discover & Provider catalog, custom Obsidian Knowledge Vault & legacy NearToken host layer removed, OTel disabled by default, and packaging bloat fixed (`patches/`/`tools/`/`fixtures/` excluded), shrinking `magpie.atoll-plugin` from `63.2 MB` to **`54.2 MB`** (28 runtime files); Clash stays `3.1.0` and Feishu stays `3.0.1`. → [Notes](docs/releases/3.1.1.md)
- **3.1.0** · Magpie synced to upstream `v0.1.7154` (`fish.56`) with `packedassets,grpcnotrace` (124.7 MB exe), memory & Obsidian disabled by default (no writes while off, full managed cleanup on disable), and removal of `Artifacts`, `Claude plugins`, `RTK`, `billion-context`, and `context-mode`; Clash switched to FlClash's **Concord `v0.1.1+3`** Rust core (`geoip.metadb`, 24.8 MB archive); Feishu remains `3.0.1`. → [Notes](docs/releases/3.1.0.md)
- **3.0.1 and earlier** · See [Release Notes](docs/releases) and [GitHub Releases](https://github.com/Fish-under-sea/Atoll-Plugins/releases) (all historical release notes in `docs/releases/` remain intact).

> ⚠️ **3.0.0 is a major contract upgrade**: Official plugin IDs, data directories, `.atoll-plugin` archives, and the `window.Atoll` browser SDK require **Atoll ≥ 3.0.0**. When upgrading from 2.x, the Atoll 3.0.0 installer automatically migrates and verifies your existing data directories.

<h2 id="plugins"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/section-features-dark.png"><img src="assets/readme/section-features-light.png" alt="PLUGINS" width="100%"></picture></h2>

### Feishu Notifications

Feishu (Lark) group bot notification plugin supporting event filtering, message templates, and signature testing. Webhook URLs and signing secrets are stored in the plugin's encrypted credential store. Runs without a local daemon and displays "No autostart needed" on its Atoll card. Authors: WTStarMark, FISH.

<p align="center"><img src="assets/readme/feishu.png" width="760" alt="Feishu Notifications Plugin UI"></p>

### Clash Proxy

Desktop proxy controller built on FlClash's Rust core **Concord (`v0.1.1+3`)** with bundled `GeoSite.dat` and `geoip.metadb` rule databases. Supports multi-subscription validation and switching, proxy-group and node latency checks, Windows system-proxy and user environment-proxy (`HTTP_PROXY` / `HTTPS_PROXY` / `NO_PROXY`) lease management with self-healing watchdog, Windows TUN virtual adapter service management (`AtollClashTun`), and a dedicated Appearance page with 360° Fresnel liquid glass, Atoll theme/glass follow, and separate dark-mode font colors. Binds strictly to loopback addresses. Authors: Elysia395, FISH.

<p align="center"><img src="assets/readme/clash.png" width="760" alt="Clash Proxy Plugin UI"></p>

### Magpie Gateway

Standalone multi-model API gateway and native desktop console for providers, API keys, smart routing groups, usage analytics, and a streamlined Library (Instructions, MCP servers, and Skills) connecting local coding agents. Admin UI, model gateway, and Atoll embed proxy each run on dedicated loopback ports and share the Atoll card's autostart switch. Supports four-region 360° Fresnel liquid glass, Atoll theme/glass follow, custom wallpapers, and multi-level font tinting. Built-in extension pages ("Check-in & Relay Probe" and "Purge") are registered as npm specs and updated by Magpie itself. Authors: FISH, Jassdingk.

<p align="center"><img src="assets/readme/magpie.png" width="760" alt="Magpie Gateway Plugin UI"></p>

<h2 id="get-started"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/section-install-dark.png"><img src="assets/readme/section-install-light.png" alt="INSTALL" width="100%"></picture></h2>

Check your host version first: all 3.0.1 plugins (Feishu 3.0.1, Clash 3.0.1, Magpie 3.0.1) require **Atoll ≥ 3.0.0**.

**Option 1: Atoll Plugin Market (Recommended)**

1. Install [Atoll 3.0.1+](https://github.com/Fish-under-sea/Atoll/releases).
2. Open **Plugins → Check Updates**: the official catalog (`catalog/stable.json`) lists all three plugins—select and confirm installation.
3. Verify status after install, then configure accounts or subscriptions on each plugin page.

**Option 2: npm Single Packages**

1. Run `npm install @fish-under-sea/atoll-plugin-<plugin>@3.0.1` (see the package table below).
2. Run `npx @fish-under-sea/atoll-plugin-<plugin> --out C:/work/plugins` to copy the SHA-256-verified `.atoll-plugin` archive to a directory (refuses to overwrite existing files).
3. Import the `.atoll-plugin` file on the Atoll **Plugins** page.

| Plugin | GitHub Archive | npm Single Package |
| --- | --- | --- |
| Feishu 3.0.1 | [`feishu.atoll-plugin`](https://github.com/Fish-under-sea/Atoll-Plugins/releases/download/v3.0.1/feishu.atoll-plugin) | [`@fish-under-sea/atoll-plugin-feishu`](https://www.npmjs.com/package/@fish-under-sea/atoll-plugin-feishu/v/3.0.1) |
| Clash 3.1.0 | [`clash.atoll-plugin`](https://github.com/Fish-under-sea/Atoll-Plugins/releases/download/v3.1.0/clash.atoll-plugin) | [`@fish-under-sea/atoll-plugin-clash`](https://www.npmjs.com/package/@fish-under-sea/atoll-plugin-clash/v/3.1.0) |
| Magpie 3.1.2 | [`magpie.atoll-plugin`](https://github.com/Fish-under-sea/Atoll-Plugins/releases/download/v3.1.2/magpie.atoll-plugin) | [`@fish-under-sea/atoll-plugin-magpie`](https://www.npmjs.com/package/@fish-under-sea/atoll-plugin-magpie/v/3.1.2) |

<h2 id="packages"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/section-packages-dark.png"><img src="assets/readme/section-packages-light.png" alt="PACKAGES" width="100%"></picture></h2>

Each npm package contains a single verified `.atoll-plugin` archive and its copy CLI (`atoll-plugin-<plugin>`), runs no postinstall scripts, and never touches Atoll or OS settings. Requires **Node.js ≥ 24** and **Atoll ≥ 3.0.0**.

| npm Package | Version | CLI bin | Notes |
| --- | --- | --- | --- |
| `@fish-under-sea/atoll-plugin-feishu` | 3.0.1 | `atoll-plugin-feishu` | Bundles `feishu.atoll-plugin` |
| `@fish-under-sea/atoll-plugin-clash` | 3.1.0 | `atoll-plugin-clash` | Bundles `clash.atoll-plugin` & concord license |
| `@fish-under-sea/atoll-plugin-magpie` | 3.1.2 | `atoll-plugin-magpie` | Bundles `magpie.atoll-plugin` & Magpie license |

```powershell
npm install @fish-under-sea/atoll-plugin-clash@3.0.1
npx @fish-under-sea/atoll-plugin-clash --out C:/work/plugins
```

Replace `clash` with `feishu` or `magpie` for the other plugins.

<h2 id="development"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/section-develop-dark.png"><img src="assets/readme/section-develop-light.png" alt="DEVELOP" width="100%"></picture></h2>

Requires Node.js 24 and the SDK from a sibling `Atoll` checkout. Use separate output directories for dev staging, release archives, and npm packages.

```powershell
node tools/stage-development.mjs --out C:/work/preview-plugins --sdk ../Atoll/sdk --magpie C:/work/runtimes/magpie.exe --mihomo C:/work/runtimes/mihomo.exe
node tools/build-release.mjs --out C:/work/release-3.0.0 --sdk ../Atoll/sdk --magpie C:/work/runtimes/magpie.exe --mihomo C:/work/runtimes/mihomo.exe --version 3.0.0
node tools/build-npm-packages.mjs --dist C:/work/release-3.0.0/dist --out C:/work/npm-plugin-packages-3.0.0
node --test --test-isolation=none 'plugins/feishu/*.test.mjs' 'plugins/clash/*.test.mjs' 'plugins/magpie/*.test.mjs' 'shared/*.test.mjs' 'tools/*.test.mjs'
```

### Documentation

Reference docs live alongside code (currently written in Chinese):

| Document | Scope |
| --- | --- |
| [Plugin Developer Guide](docs/developers/README.md) | Repo boundaries, `plugin.json` schema, backend/browser SDK, hooks, and declarations |
| [Liquid Glass & Theme Hook](docs/developers/liquid-glass-hooks.md) | CSS variables, state attributes, `Atoll.theme` & `magpie.onGlass` JS hooks, fallbacks |
| [External Native Window Hook](docs/developers/native-window-hook.md) | External native windows, `file-drop`, `dock` geometry, and host `dialogs` API |
| [Autostart Button Hook](docs/developers/autostart-hook.md) | `behaviors.autostart` and `ATOLL_PLUGIN_AUTOSTART=1` behavioral contract |
| [Plugin Maintainer Guide](docs/maintainers/README.md) | Identity table, pinned upstream runtimes, release workflow, and dev staging |
| [Self-Built Magpie Guide](plugins/magpie/tools/README.md) | Patch manifest, build commands, version tags, and upstream rebase notes |
| [Check-in & Relay Probe](https://github.com/Fish-under-sea/magpie-checkin-relay-probe) | Host read/call bridge, preinstalled plugin styling switch, and embedded logos |
| [Provider Logo Sources](https://github.com/Fish-under-sea/magpie-checkin-relay-probe/tree/main/page/checkin/logos) | Attribution, cropping, and licensing for each vendor asset |
| [Release Notes](docs/releases/) | Per-version changelogs and verification records; latest is [3.1.2](docs/releases/3.1.2.md) |
| [Third-Party Notices](THIRD_PARTY_NOTICES.md) | Licenses and checksums for bundled runtimes (mihomo GPL-3.0, Magpie MIT, etc.) |
| [README Header Maintenance](assets/readme/MAINTAINING.md) | Header rendering pipeline, typography constraints, and asset rules |

<h2 id="thanks"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/section-thanks-dark.png"><img src="assets/readme/section-thanks-light.png" alt="THANKS" width="100%"></picture></h2>

These upstream projects power the plugins in this repository:

### [Magpie](https://github.com/yetone/magpie) · Model Gateway & Plugin Host

The foundation behind the Magpie plugin—provider registration, panel bridge, check-in/quota reading, and gateway routing all come from upstream. The `magpie.atoll-plugin` archive bundles a **self-compiled build** from upstream plus our cumulative patches. Full patch documentation lives in [plugins/magpie/tools/README.md](plugins/magpie/tools/README.md), with upstream attribution retained in `licenses/Magpie.txt`.

### [mihomo](https://github.com/MetaCubeX/mihomo) · Clash Core

The Clash plugin runs unmodified upstream `mihomo` (`v1.19.34`, GPL-3.0) Windows amd64 builds for routing, subscriptions, rules, and TUN; this repository provides only the Atoll adapter and UI. The full license is bundled in `licenses/mihomo.txt`.

### [Our Free Model](https://github.com/Ebony-Vinyl/dsh-our-free-model)

Upstream open-source base for a retired legacy plugin archived in `docs/archive/`, retained here for attribution compliance.

### License Boundary

The adapter code and release tooling in this repository are MIT-licensed. Release archives bundle third-party runtimes under their own licenses—refer to [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and each archive's `licenses/` directory for full terms.

<p align="center"><sub>Atoll Official Plugins · Three independent packages · Host API 1</sub></p>
