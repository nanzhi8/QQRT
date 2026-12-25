# QQRT 4.14.51 更新说明

基线：4.14.50 精简体积版（保持瘦身成果，RPK 约 973KB）
打包：AIOT 官方 `CompileMode.PRODUCTION` RELEASE，`4.14.51 / 151`

## 聊天记录富媒体展开（本次核心）

长按 `[聊天记录]` 消息 →「查看聊天记录」，浮层内现在**真实渲染**子消息内容，不再只显示一行文字提示：

1. **图片真实显示**：由服务端代理下载并压成 ≤360px/≤100KB 安全 JPEG 显示；点击图片进入 Viewer 放大（≤480px 专用图），支持双击放大/缩小与拖动平移。
2. **视频真实显示**：显示视频首帧封面；点击封面进入 Viewer 逐帧播放（按 0.6s/帧、动图 10fps，≤90 帧、≤240px），沿用现有逐帧交互。
3. **Markdown 真实渲染**：正文按加粗、删除线、高亮、行内代码、emoji 短代码、列表、标题与 @分色分段渲染（span 样式/颜色）。
4. **文件显示文件名**：文件块显示 `[文件] 文件名 · 大小`，不再只提示 `[文件]`。
5. **内嵌聊天记录可打开**：条目内嵌的关联消息/二级卡片显示为「▸ [内嵌聊天记录] 标题」按钮，点开进入下级浮层并带「‹ 返回上级」，支持多层（最深 3 层）。
6. **自己合并转发也带媒体**：多选纯图片/视频/文件/聊天记录卡片合并转发时，不再要求必须有文字，附件 URL、类型、文件名与内嵌记录一并打包落库。

### 服务端改动
- 新增 `src/server/forwardMedia.ts`：聊天记录远程媒体代理（SSRF 内网拦截、20MB/15s 限流、按 URL 哈希磁盘缓存、ffmpeg 转 ≤480px JPEG 与逐帧序列）。
- 新增 `src/app/api/watch/forward-media/route.ts`：`?m=image|cover|seq|frame&url=...&p=&f=`。
- 重写 `src/app/api/watch/forward/route.ts`：返回结构化 `blocks`（text / image / video / file / forward），同时保留 `sender/text/hint` 平铺字段兼容旧版手表。
- 增强 `src/server/botManager.ts` 的 `parseForwardFromJson()`：兼容 `attachments`、`msg_elements`、条目自身 URL 字段、内嵌卡片 JSON 与 `nested` 递归（深度 ≤3）。
- 增强 `src/app/api/watch/forward-send/route.ts`：允许纯媒体/内嵌记录合并转发，校验并落库 `attachments`、`msgType`、`nested`。

### 前端改动
- `Chat/index.js`：合并转发打包附件与内嵌记录；`applyForwardItems()` 解析 blocks；聊天记录展开浮层按块渲染 MD 分段、图片、视频封面、文件名、内嵌入口与返回上级（新增样式均用 inline style，`$app_style$` 与 4.14.41 基线仍逐字节一致）。
- `Viewer/index.js`：逐帧播放支持 `forward-media?m=seq` 的帧地址（`m=frame&f=`）。

## 校验结果
- AIOT RELEASE `4.14.51/151`，589/589 文件 SHA-256 通过；14/14 ESM 语法检查通过；12/12 页面样式表与 4.14.41 基线语义一致。
- 静态 vnode 校验覆盖：MD 加粗/高亮/emoji 短代码、真实图片与视频封面节点、点击放大/逐帧跳转、文件文件名、内嵌记录打开与返回上级、自己合并转发纯图片附件。
- 服务端 `tsc --noEmit` 通过，**4.14.51 已重新上线**（`next build --webpack`，网关自动拉起）。实测：
  - `POST /api/watch/forward-send` 写入含 MD/图片/文件/内嵌记录的卡片 → `GET /api/watch/forward` 返回 4 条结构化 `blocks`（text/image/file/forward）；
  - `GET /api/watch/forward-media?m=image&url=...` 返回 200、`image/jpeg`、4740 字节、128×128（≤360px/≤100KB）；
  - `?url=http://127.0.0.1:...` 触发 SSRF 拦截；
  - `/api/watch/bot-info`、`/__health`（19 个 AstrBot 实例全部恢复）均 200。
