/**
 * 平台门面层：对手表 /api/watch/* 与 Web 端统一接口，内部按用户配置的
 * 平台（bot_platform = qq | wecom | bridge）分发：
 *   - qq     → botManager（服务端自己用 Node SDK 连 QQ，旧架构）
 *   - wecom  → wecomManager（企业微信）
 *   - bridge → bridge（AstrBot 接管 QQ 连接，服务端仅中转，教程架构）
 *
 * 这样路由层无需感知平台差异，手表 RPK 也无需任何改动。
 */
import * as qq from "./botManager";
import * as wx from "./wecomManager";
import * as bridge from "./bridge";
import type { Scope } from "./repo";

// 无需分发、各平台行为一致或 bridge 下优雅降级的函数：直接透传 QQ 实现。
// bridge 模式下这些多为本地操作（重命名/已读/预览），或会返回空结果，不影响手表。
export const disconnect = qq.disconnect;
export const setReceive = qq.setReceive;
export const ensureBoot = qq.ensureBoot;
export const decideJoinRequest = qq.decideJoinRequest;
export const displayTitleForGroup = qq.displayTitleForGroup;
export const sync = qq.sync;
export const listGroupMembers = qq.listGroupMembers;
export const renameConversation = qq.renameConversation;
export const sendCommand = qq.sendCommand;
export const uploadImageMaterial = qq.uploadImageMaterial;
export const previewOf = qq.previewOf;
export const resendFailed = qq.resendFailed;
export const recallMessage = qq.recallMessage;

/** 富文本：bridge 模式降级为纯文本发送。 */
export async function sendRichText(userId: string, scope: Scope, peerId: string, opts: qq.SendRichTextOptions) {
  const platform = await wx.currentPlatform(userId);
  if (platform === "bridge") {
    const text = typeof (opts as { markdown?: unknown }).markdown === "object"
      ? String(((opts as { markdown?: { content?: string } }).markdown?.content) || "")
      : String((opts as { text?: string }).text || "");
    return bridge.bridgeOutboundText(userId, scope, peerId, text || "（富文本消息）");
  }
  return qq.sendRichText(userId, scope, peerId, opts);
}

/** 媒体：bridge 模式降级为发送占位文本（AstrBot 主动发媒体需先上传附件，后续可扩展）。 */
export async function sendMedia(userId: string, scope: Scope, peerId: string, opts: qq.SendMediaOptions) {
  const platform = await wx.currentPlatform(userId);
  if (platform === "bridge") {
    const name = String((opts as { filename?: string }).filename || "附件");
    return bridge.bridgeOutboundText(userId, scope, peerId, `[${name}]（媒体转发待 AstrBot 附件能力接入）`);
  }
  return qq.sendMedia(userId, scope, peerId, opts);
}

// requireBot 保持同步透传（路由层依赖其同步签名）；bridge 模式下它会抛 GATEWAY_ERROR，
// 但调用方都在 try/catch 里做了「未连接只用缓存」的降级处理，不影响手表。
export const requireBot = qq.requireBot;

/**
 * 「正在输入中」提示：QQ input_notify 仅支持 C2C，且 bridge 模式下 AstrBot
 * 未暴露 typing 端点，统一 no-op 返回 false（手表端不会报错）。
 */
export async function sendTyping(userId: string, scope: Scope, peerId: string): Promise<boolean> {
  const platform = await wx.currentPlatform(userId);
  if (platform === "wecom" || platform === "bridge") return false;
  return qq.sendTyping(userId, scope, peerId);
}

// 类型透传（供路由 import type 使用）
export type BotStatus = qq.BotStatus;
export type SendTextOptions = qq.SendTextOptions;

/** 统一状态：各平台返回兼容的字段子集（admin/users、手表、Web 都只读这些字段）。 */
export interface UnifiedStatus {
  status: string;
  connected: boolean;
  hasCredentials: boolean;
  bot: { id: string; username: string; avatar?: string } | null;
  appId: string | null;
  lastSyncAt: number | null;
  [key: string]: unknown;
}
export async function statusPayload(userId: string): Promise<UnifiedStatus> {
  const platform = await wx.currentPlatform(userId);
  if (platform === "wecom") return (await wx.statusPayload(userId)) as unknown as UnifiedStatus;
  if (platform === "bridge") {
    const cfg = await bridge.getBridgeConfig(userId);
    const connected = cfg.enabled && !!cfg.pluginUrl;
    return {
      status: connected ? "connected" : "disconnected",
      connected,
      hasCredentials: cfg.enabled && !!cfg.pluginToken,
      bot: { id: "astrbot-bridge", username: cfg.botName || "QQ 助手" },
      appId: null,
      lastSyncAt: null,
      platform: "bridge",
      pluginUrl: cfg.pluginUrl,
    };
  }
  return (await qq.statusPayload(userId)) as unknown as UnifiedStatus;
}

/**
 * 统一发文本。按平台分发。门面把 QQ 的 SendTextOptions 转成微信参数。
 */
export async function sendText(userId: string, scope: Scope, peerId: string, opts: qq.SendTextOptions) {
  const platform = await wx.currentPlatform(userId);
  if (platform === "wecom") {
    return wx.sendText(userId, scope, peerId, {
      text: opts.text,
      replyTo: opts.replyTo,
      mentions: opts.mentions,
    });
  }
  if (platform === "bridge") {
    return bridge.bridgeOutboundText(userId, scope, peerId, opts.text);
  }
  return qq.sendText(userId, scope, peerId, opts);
}

/** 连接：bridge 模式由 /api/bridge/config 管理，这里返回当前状态。 */
export async function connect(userId: string, appIdInput?: string, appSecretInput?: string) {
  const platform = await wx.currentPlatform(userId);
  if (platform === "wecom") return wx.statusPayload(userId);
  if (platform === "bridge") return statusPayload(userId);
  return qq.connect(userId, appIdInput, appSecretInput);
}
