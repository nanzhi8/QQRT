/**
 * AstrBot Bridge 传输层（教程架构）。
 *
 * 架构：QQ 连接由用户自己部署的 AstrBot（按官方教程扫码接入）接管；
 * QQRT 服务端退居「消息中转 / 存储层」：
 *   - 入站：AstrBot 插件把 QQ 消息 HTTP POST 到 /api/bridge/inbound → 本模块入库 → 手表同步；
 *   - 出站：手表发消息 → 本模块 HTTP POST 到 AstrBot 插件 /qqrt/send → 发回 QQ。
 *
 * 多租户：每个 QQRT 账号对应一套独立 AstrBot。配置存 settings 表（key=bridge_config），
 * 令牌用 AES-256-GCM 加密。平台选择通过 settings.bot_platform = "bridge" 触发。
 */
import { createHash, timingSafeEqual } from "node:crypto";
import { getSetting, setSetting, delSetting, insertMessage, ensureConversation, touchConversation, findMessageByQQId, convId, getMessage, updateMessageStatus, type Scope } from "./repo";
import { encryptSecret, decryptSecret, maskSecret } from "@/lib/secret";
import { log } from "@/lib/logger";
import { bus } from "@/lib/bus";

const CONFIG_KEY = "bridge_config";

/** 用户可配置的桥接参数（token 在内存为明文，落库加密）。 */
export interface BridgeConfig {
  enabled: boolean;
  /** QQRT 服务端对 AstrBot 暴露的入站鉴权令牌（AstrBot 插件需填同样的值）。 */
  inboundToken: string;
  /** AstrBot 插件的出站 HTTP 地址，如 http://1.2.3.4:6190 */
  pluginUrl: string;
  /** AstrBot 插件出站令牌（X-API-Key）。 */
  pluginToken: string;
  /** 机器人显示名（手表端展示用）。 */
  botName: string;
}

interface StoredBridgeConfig {
  enabled: boolean;
  inboundTokenEnc: string;
  pluginUrl: string;
  pluginTokenEnc: string;
  botName: string;
}

export function defaultBridgeConfig(): BridgeConfig {
  return { enabled: false, inboundToken: "", pluginUrl: "", pluginToken: "", botName: "QQ 助手" };
}

export async function getBridgeConfig(userId: string): Promise<BridgeConfig> {
  const raw = await getSetting(userId, CONFIG_KEY);
  if (!raw) return defaultBridgeConfig();
  try {
    const s = JSON.parse(raw) as Partial<StoredBridgeConfig>;
    let inboundToken = "";
    if (s.inboundTokenEnc) {
      try { inboundToken = decryptSecret(s.inboundTokenEnc); } catch { /* 忽略 */ }
    }
    let pluginToken = "";
    if (s.pluginTokenEnc) {
      try { pluginToken = decryptSecret(s.pluginTokenEnc); } catch { /* 忽略 */ }
    }
    return {
      enabled: Boolean(s.enabled),
      inboundToken,
      pluginUrl: String(s.pluginUrl || "").replace(/\/+$/, ""),
      pluginToken,
      botName: String(s.botName || "QQ 助手"),
    };
  } catch (e) {
    log.warn("bridge config parse failed", e);
    return defaultBridgeConfig();
  }
}

export async function setBridgeConfig(userId: string, cfg: BridgeConfig): Promise<BridgeConfig> {
  const stored: StoredBridgeConfig = {
    enabled: Boolean(cfg.enabled),
    inboundTokenEnc: cfg.inboundToken ? encryptSecret(cfg.inboundToken) : "",
    pluginUrl: String(cfg.pluginUrl || "").replace(/\/+$/, ""),
    pluginTokenEnc: cfg.pluginToken ? encryptSecret(cfg.pluginToken) : "",
    botName: String(cfg.botName || "QQ 助手"),
  };
  await setSetting(userId, CONFIG_KEY, JSON.stringify(stored));
  return getBridgeConfig(userId);
}

export async function clearBridgeConfig(userId: string): Promise<void> {
  await delSetting(userId, CONFIG_KEY);
}

/** 脱敏视图。 */
export function maskBridgeConfig(cfg: BridgeConfig): Record<string, unknown> {
  return {
    enabled: cfg.enabled,
    inboundTokenSet: Boolean(cfg.inboundToken),
    inboundTokenMasked: cfg.inboundToken ? maskSecret(cfg.inboundToken, 4) : "",
    pluginUrl: cfg.pluginUrl,
    pluginTokenSet: Boolean(cfg.pluginToken),
    pluginTokenMasked: cfg.pluginToken ? maskSecret(cfg.pluginToken, 4) : "",
    botName: cfg.botName,
  };
}

/** 会话预览文本（与 botManager.previewOf 行为一致，避免引入 SDK 副作用）。 */
function previewOf(msgType: string, text: string | null): string {
  if (msgType === "text" || msgType === "sticker") return text || "";
  if (msgType === "image") return "[图片]";
  if (msgType === "voice") return "[语音]";
  if (msgType === "video") return "[视频]";
  if (msgType === "file") return "[文件]";
  if (msgType === "forward") return "[聊天记录]";
  return text || "[消息]";
}

/** 常量时间比较 token，防时序攻击。 */
function tokenEqual(a: string, b: string): boolean {
  if (!a || !b) return false;
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

/** 校验入站请求携带的 X-API-Key。 */
export async function verifyInboundToken(userId: string, supplied: string): Promise<boolean> {
  const cfg = await getBridgeConfig(userId);
  if (!cfg.enabled) return false;
  if (!cfg.inboundToken) return false; // 未设置令牌一律拒绝（比旧的"留空放行"更安全）
  return tokenEqual(supplied, cfg.inboundToken);
}

/** 由外部调用方（入站路由）传入的归一消息。 */
export interface BridgeInboundMessage {
  direction: "in" | "out";
  scope: Scope;
  peerId: string;
  senderId?: string;
  senderName?: string;
  text?: string;
  messageId?: string;
}

/**
 * 把一条 AstrBot 转发的 QQ 消息入库并唤醒手表。
 * 不依赖任何 QQ SDK；幂等键为 messageId（qqMessageId）。
 */
export async function ingestBridgeMessage(userId: string, msg: BridgeInboundMessage): Promise<{ ok: boolean; duplicate?: boolean }> {
  if (msg.scope !== "c2c" && msg.scope !== "group") return { ok: false };
  const peerId = String(msg.peerId || "").trim();
  if (!peerId) return { ok: false };

  if (msg.messageId) {
    const dup = await findMessageByQQId(userId, msg.messageId);
    if (dup) return { ok: true, duplicate: true };
  }

  const conversationId = convId(msg.scope, peerId);
  const cfg = await getBridgeConfig(userId);
  // direction=out 表示这是 bot 自己发出的 AI 回复：在 QQRT 侧仍按"发出的消息"存，
  // sender 显示为机器人；direction=in 是用户消息。
  const senderId = msg.direction === "out" ? (msg.senderId || "bot") : (msg.senderId || peerId);
  const senderName = msg.direction === "out"
    ? (msg.senderName || cfg.botName || "AI 助手")
    : (msg.senderName || (msg.scope === "group" ? "群成员" : "QQ 好友"));

  const { row, duplicate } = await insertMessage({
    userId,
    qqMessageId: msg.messageId ?? null,
    conversationId,
    scope: msg.scope,
    peerId,
    direction: msg.direction,
    senderId,
    senderName,
    msgType: "text",
    text: msg.text || null,
    status: "sent",
    createdAt: Date.now(),
  });
  if (duplicate) return { ok: true, duplicate: true };

  await ensureConversation(userId, { id: conversationId, scope: msg.scope, peerId, title: peerId });
  const conv = await touchConversation(userId, conversationId, {
    lastMessageAt: Date.now(),
    lastPreview: previewOf("text", msg.text || null),
    incrUnread: msg.direction === "in",
  });

  bus.emit(userId, "message", { message: row, conversation: conv });
  log.debug(`bridge inbound ${msg.direction} ${msg.scope} from ${peerId}`);
  return { ok: true };
}

export interface BridgeSendResult {
  ok: boolean;
  messageId?: string;
  error?: string;
}

/** 通过 AstrBot 插件主动发消息到 QQ。 */
export async function sendBridgeText(
  userId: string,
  scope: Scope,
  peerId: string,
  text: string,
): Promise<BridgeSendResult> {
  const cfg = await getBridgeConfig(userId);
  if (!cfg.enabled || !cfg.pluginUrl) {
    return { ok: false, error: "AstrBot 桥接未配置或未启用" };
  }
  const url = `${cfg.pluginUrl}/qqrt/send`;
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (cfg.pluginToken) headers["X-API-Key"] = cfg.pluginToken;
    const resp = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({ scope, peer_id: peerId, text }),
      signal: AbortSignal.timeout(35_000),
    });
    const raw = await resp.text();
    if (!resp.ok) return { ok: false, error: `AstrBot 插件 HTTP ${resp.status}: ${raw.slice(0, 200)}` };
    let json: Record<string, unknown> = {};
    try { json = JSON.parse(raw); } catch { /* 空响应按成功处理 */ }
    if (json && json.ok === false) return { ok: false, error: String(json.error || "插件返回失败") };
    return { ok: true, messageId: typeof json.message_id === "string" ? json.message_id : undefined };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

/**
 * Bridge 模式的出站发送：本地先落 sending，再走 HTTP 转发，成功后回填状态。
 * 返回插入的消息行，供路由层立即回给手表（与 SDK 模式行为一致）。
 */
export async function bridgeOutboundText(
  userId: string,
  scope: Scope,
  peerId: string,
  text: string,
): Promise<import("@/db/schema").MessageRow> {
  const conversationId = convId(scope, peerId);
  const cfg = await getBridgeConfig(userId);
  const { row } = await insertMessage({
    userId,
    conversationId,
    scope,
    peerId,
    direction: "out",
    senderId: "bot",
    senderName: cfg.botName || "AI 助手",
    msgType: "text",
    text,
    status: "sending",
    createdAt: Date.now(),
  });
  bus.emit(userId, "message", { message: row, conversation: await touchConversation(userId, conversationId, { lastMessageAt: Date.now(), lastPreview: text }) });

  void (async () => {
    try {
      const result = await sendBridgeText(userId, scope, peerId, text);
      if (result.ok) {
        // 回填平台消息 ID 与 sent 状态，手表端 status 回显才会从"正在发送"变为已送达。
        if (result.messageId) {
          const { setMessageQQId } = await import("./repo");
          await setMessageQQId(userId, row.id, result.messageId);
        }
        await updateMessageStatus(userId, row.id, "sent");
        const updated = await getMessage(userId, row.id);
        if (updated) bus.emit(userId, "message", { message: updated });
        await touchConversation(userId, conversationId, { lastMessageAt: Date.now(), lastPreview: text });
      } else {
        await updateMessageStatus(userId, row.id, "failed", result.error);
        const updated = await getMessage(userId, row.id);
        if (updated) bus.emit(userId, "message", { message: updated });
      }
    } catch (e) {
      log.warn("bridge outbound failed", e);
    }
  })();
  return row;
}
