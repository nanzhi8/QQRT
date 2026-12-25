# QQRT 手表端 4.14.51（客户端发布包内容）

- 包名：`com.qqrt.band`
- 版本：`4.14.51`（`versionCode: 151`）
- 构建：`aiot-toolkit@2.0.5` 官方 `CompileMode.PRODUCTION` RELEASE（`META-INF/build.txt` 时间戳 `2026-12-25T11:01:34Z`）

## 目录说明

- `client/`（本目录）：来自 `QQRT_4.14.51_完整源码.tar` 的 `client/` 原样内容，即 RPK 解包后的模块树：
  - 各页面目录（`Chat/`、`Home/`、`Login/`、`Viewer/`、`BotInfo/`、`Bots/`、`Group/` 等）的 `index.js` 为 AIoT 工具链编译后的页面模块（`export default function ...`）。
  - `app.js`、`manifest.json`、`manifest-watch.json`、`common/`（图标、QQ 表情、贴纸资源）、`Ime/`、`components/` 等完整保留。
- `../client-readable/`：与 `client/` 一一对应的美化（prettier 格式化）版本，变量与模块结构未再改动，**便于检索和阅读逻辑**。
  - 注意：4.14.51 发布压缩包未附带未编译的 `.ux` 原工程，因此这里提供的是编译后可读模块，而非单文件 `.ux` 源码。
  - `watch/` 目录是仓库早期（4.0 版）的小米 Vela `.ux` 重写工程，版本基线与 4.14.51 不同。

## 更新内容

见仓库根目录 [`QQRT_4.14.51_更新说明.md`](../QQRT_4.14.51_更新说明.md)（核心：聊天记录富媒体展开的图片/视频封面/逐帧/文件/嵌套卡片展示）。

## 许可

本目录与 `client-readable/` 均按 **GNU Affero General Public License v3.0 only（AGPL-3.0-only）** 发布，全文见仓库根目录 [`LICENSE`](../LICENSE)。第三方表情素材（如内置 QQ 表情 / twemoji）遵循其原有许可（CC-BY 4.0）。
