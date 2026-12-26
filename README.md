# QQRT · 手表端 QQ 机器人客户端

QQRT 是一套运行在 Vela 智能手表上的 QQ 机器人客户端与配套服务端，基于 `@tencent-connect/qqbot-nodejs@1.0.4` 官方 SDK 直连 QQ，使用 AIOT 官方工具链 `CompileMode.PRODUCTION` 打包为 RELEASE 签名 RPK。客户端 UI 严格锁定 **4.14.41 原版基线**，各页面 `$app_style$` 与基线逐字节一致，后续版本只增加真实可用功能，不改动视觉风格。

## 核心能力

- **会话与消息**：登录、会话列表、未读角标、多浮标定位（文件/公告/@我/@全体/有人回复我）、长按菜单与多选操作条、批量删除与撤回、消息复读与连续发送、恒 `+1` 点击复读浮标。
- **富媒体**：多图竖排自适应、双击放大与缩小平移、四档清晰度（120P–480P）、GIF/视频逐帧播放、真实 QQ 表情与 Markdown 真实渲染、@ 彩色高亮与点击资料、合并转发聊天记录展开（图片/视频/文件/内嵌记录递归打开）。
- **复制与引用**：单条复制、逐字/词部分复制（可切按句）、AI 总结、翻译、引用条详情与文件名预览、回复提醒与跳转高亮。
- **4.14.54 新增**：图片与快捷语「最近使用」（最多 5 条）；快捷语修改、多选删除、合并单条发送、逐条发送；图片多选删除、合并单条发送、逐条发送；输入草稿按会话持久化，切页或重启可恢复，发送后清空。
- **AI 与机器人**：机器人信息页、AI 回复建议与自定义上下文、AstrBot 或自建 OpenAI 兼容接口；AstrBot 实例按需启动与空闲回收，不占用常驻内存。

## 目录与构建

```
client/           手表端 4.14.54（versionCode 154）发布包解包内容（页面模块 + manifest + 资源）
client-readable/  手表端 4.14.54 对应的 JS 美化可读版
server/           Next.js 16 + PGlite 服务端源码（4.14.54）
docs/             使用文档、部署说明
QQRT_4.14.54_更新说明.md
```

`client/` 为快应用页面源码，`server/` 为 Next.js + PGlite 服务端，`docs/` 为说明与部署文档。打包使用 `@aiot-toolkit/aiotpack@2.0.5`，重建 `META-INF/CERT` 内 SHA-256 清单并保留正式签名，安装可覆盖同签名旧版。服务端接口位于 `/api/watch/*`，网关通过 Cookie 分发 QQRT 控制台与用户专属 AstrBot 实例。

## 使用提示

若使用自建 AI，请在控制台「AI 配置」选择 OpenAI 兼容并确认平台为 `qq`，此时收发消息与 AstrBot 完全解耦；若需接入真实 QQ 长连接，建议将常驻账号加入 `AB_PINNED_USERS` 白名单。

## 许可

AGPL-3.0 —— 见 [LICENSE](./LICENSE)。（手表端与服务端源码均以 GNU Affero General Public License v3.0 发布；第三方表情素材仍为 CC-BY 4.0。）

第三方素材：`client/common/emoji/` 等内置表情图来自 [emoji-datasource-twitter](https://github.com/jdecked/twemoji)（CC-BY 4.0）。
