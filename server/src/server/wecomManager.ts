/**
 * 企业微信自建应用机器人运行时（微信RT 服务端接入层）。
 *
 * 与 QQ 版 botManager 的差异：
 *  - QQ：SDK 长连接网关收消息；
 *  - 企业微信：企业微信服务器把加密消息回调到本站 /api/wecom/callback，
 *    本站解密后落库；主动发消息走 message/send + access_token。
 *
 * 落库、会话、联系人、手表 /api/watch/* 全部复用 repo.ts —— 因此对手表端零改动。
 *
 * 凭证（每个网页用户独立一套，存 settings，加密）：
 *  - wecom_creds: { corpId, secretEnc, agentId, token, encodingAESKey, receiveId, plaintext }
 *  - bot_platform: "qq" | "wecom"（默认 qq，未配置时兼容旧行为）
 */
import {
  convId,
  delSetting,
  ensureConversation,
  findMessageByQQId,
  getContact,
  getConversation,
  getMessage,
  getSetting,
  setSetting,
  touchConversation,
  updateConversationIdentity,
  updateMessageStatus,
  upsertContact,
  insertMessage,
  setMessageQQId,
  type Scope,
} from "./repo";
import { bus } from "@/lib/bus";
import { log } from "@/lib/logger";
import { decryptSecret, encryptSecret, maskSecret } from "@/lib/secret";
import type { AttachmentMeta } from "@/db/schema";
import { parseWecomMessage, type WecomMessage } from "./wecomXml";
import { decryptMessage, verifySignature } from "./wecomCrypt";

const QYAPI = "https://qyapi.weixin.qq.com/cgi-bin";

export interface WecomCreds {
  corpId: string;
  secret: string;
  agentId: string;
  token: string;
  encodingAESKey: string;
  /** 明文模式（不加密回调），默认 false = 安全模式 */
  plaintext: boolean;
}

export interface WecomStatus {
  platform: "wecom";
  status: "disconnected" | "connected" | "error";
  connected: boolean;
  hasCredentials: boolean;
  corpId: string | null;
  agentId: string | null;
  lastError: string | null;
  /** 回调地址：企业微信后台需配置成这个 URL */
  callbackUrl: string | null;
  // ↓ 与 QQ StatusPayload 对齐的兼容字段，确保门面层类型统一、手表/Web 无感知
  bot: { id: string; username: string } | null;
  appId: string | null;
  lastSyncAt: number | null;
  syncing: boolean;
  receive: boolean;
}

interface TokenCache {
  token: string;
  expiresAt: number;
}

const globalForWecom = globalThis as typeof globalThis & {
  __wecomTokens?: Map<string, TokenCache>;
};
function tokenCache(): Map<string, TokenCache> {
  if (!globalForWecom.__wecomTokens) globalForWecom.__wecomTokens = new Map();
  return globalForWecom.__wecomTokens;
}

// ── 平台选择 ─────────────────────────────────────────────────────────────

export type BotPlatform = "qq" | "wecom" | "bridge";

export async function currentPlatform(userId: string): Promise<BotPlatform> {
  const p = await getSetting(userId, "bot_platform");
  if (p === "wecom" || p === "bridge") return p;
  return "qq";
}

export async function setPlatform(userId: string, platform: BotPlatform): Promise<void> {
  await setSetting(userId, "bot_platform", platform);
}

// ── 凭证 ─────────────────────────────────────────────────────────────────

export async function loadCreds(userId: string): Promise<WecomCreds | null> {
  const raw = await getSetting(userId, "wecom_creds");
  if (!raw) return null;
  try {
    const p = JSON.parse(raw) as {
      corpId: string;
      secretEnc: string;
      agentId: string;
      token: string;
      encodingAESKey: string;
      plaintext?: boolean;
    };
    return {
      corpId: p.corpId,
      secret: decryptSecret(p.secretEnc),
      agentId: p.agentId,
      token: p.token,
      encodingAESKey: p.encodingAESKey,
      plaintext: !!p.plaintext,
    };
  } catch {
    return null;
  }
}

export async function saveCreds(userId: string, creds: WecomCreds): Promise<void> {
  await setSetting(
    userId,
    "wecom_creds",
    JSON.stringify({
      corpId: creds.corpId.trim(),
      secretEnc: encryptSecret(creds.secret.trim()),
      agentId: String(creds.agentId).trim(),
      token: creds.token.trim(),
      encodingAESKey: creds.encodingAESKey.trim(),
      plaintext: !!creds.plaintext,
    }),
  );
  await setPlatform(userId, "wecom");
}

export async function clearCreds(userId: string): Promise<void> {
  await delSetting(userId, "wecom_creds");
  // 平台切回 qq，避免残留
  await delSetting(userId, "bot_platform");
}

export async function statusPayload(userId: string, baseUrl?: string, sharecode?: string): Promise<WecomStatus> {
  const creds = await loadCreds(userId);
  const err = await getSetting(userId, "wecom_last_error");
  // 发布平台反代要求所有请求带 sharecode，回调 URL 也必须带上，否则企业微信推送会被网关 403 拦截。
  const extra = sharecode ? `&sharecode=${encodeURIComponent(sharecode)}` : "";
  return {
    platform: "wecom",
    status: creds ? (err ? "error" : "connected") : "disconnected",
    connected: !!creds,
    hasCredentials: !!creds,
    corpId: creds ? maskSecret(creds.corpId, 4) : null,
    agentId: creds?.agentId ?? null,
    lastError: err || null,
    callbackUrl: creds && baseUrl ? `${baseUrl.replace(/\/+$/, "")}/api/wecom/callback?u=${userId}${extra}` : null,
    bot: creds ? { id: creds.agentId, username: "微信RT 机器人" } : null,
    appId: creds ? maskSecret(creds.corpId, 4) : null,
    lastSyncAt: null,
    syncing: false,
    receive: !!creds,
  };
}

// ── access_token ─────────────────────────────────────────────────────────

export async function getAccessToken(userId: string, force = false): Promise<string> {
  const creds = await loadCreds(userId);
  if (!creds) throw new Error("尚未配置企业微信应用凭证");
  const cached = tokenCache().get(userId);
  if (!force && cached && cached.expiresAt > Date.now() + 60_000) return cached.token;

  const url = `${QYAPI}/gettoken?corpid=${encodeURIComponent(creds.corpId)}&corpsecret=${encodeURIComponent(creds.secret)}`;
  const resp = await fetch(url, { signal: AbortSignal.timeout(12_000) });
  const data = (await resp.json()) as { errcode?: number; errmsg?: string; access_token?: string; expires_in?: number };
  if (data.errcode && data.errcode !== 0) {
    const msg = `获取 access_token 失败：${data.errcode} ${data.errmsg || ""}`;
    await setSetting(userId, "wecom_last_error", msg);
    throw new Error(msg);
  }
  if (!data.access_token) throw new Error("获取 access_token 失败：未返回 token");
  tokenCache().set(userId, {
    token: data.access_token,
    expiresAt: Date.now() + Math.max(60, (data.expires_in || 7200) - 120) * 1000,
  });
  await delSetting(userId, "wecom_last_error");
  return data.access_token;
}

// ── 主动发消息 ───────────────────────────────────────────────────────────

async function sendBody(userId: string, body: Record<string, unknown>): Promise<{ msgid?: string }> {
  const token = await getAccessToken(userId);
  const resp = await fetch(`${QYAPI}/message/send?access_token=${encodeURIComponent(token)}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15_000),
  });
  const data = (await resp.json()) as { errcode?: number; errmsg?: string; msgid?: string };
  if (data.errcode && data.errcode !== 0) {
    // token 过期则强制刷新重试一次
    if (data.errcode === 42001 || data.errcode === 40014 || data.errcode === 42007) {
      const fresh = await getAccessToken(userId, true);
      const resp2 = await fetch(`${QYAPI}/message/send?access_token=${encodeURIComponent(fresh)}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(15_000),
      });
      const d2 = (await resp2.json()) as { errcode?: number; errmsg?: string; msgid?: string };
      if (d2.errcode && d2.errcode !== 0) throw new Error(`发送失败：${d2.errcode} ${d2.errmsg || ""}`);
      return d2;
    }
    throw new Error(`发送失败：${data.errcode} ${data.errmsg || ""}`);
  }
  return data;
}

export interface WecomSendOptions {
  text: string;
  replyTo?: string | null;
  mentions?: Array<{ openid: string; name?: string | null }>;
}

/** 发送文本。peerId = 企业成员 userid。企业微信自建应用不支持主动 @，mentions 仅本地展示。 */
export async function sendText(userId: string, scope: Scope, peerId: string, opts: WecomSendOptions) {
  const creds = await loadCreds(userId);
  if (!creds) throw new Error("尚未配置企业微信应用凭证");
  const text = (opts.text || "").trim();
  if (!text) throw new Error("消息内容不能为空");

  const conversationId = convId(scope, peerId);
  const displayText = text;
  const message = (
    await insertMessage({
      userId,
      conversationId,
      scope,
      peerId,
      direction: "out",
      senderId: creds.agentId,
      senderName: "机器人",
      msgType: "text",
      text: displayText,
      status: "sending",
      createdAt: Date.now(),
    })
  ).row;
  emitMessage(userId, message.id, conversationId);
  await touchConversation(userId, conversationId, { lastMessageAt: Date.now(), lastPreview: displayText });

  void (async () => {
    try {
      const sent = await sendBody(userId, {
        touser: peerId,
        msgtype: "text",
        agentid: Number(creds.agentId) || creds.agentId,
        text: { content: text },
      });
      if (sent.msgid) await setMessageQQId(userId, message.id, sent.msgid);
      const ok = await updateMessageStatus(userId, message.id, "sent", null);
      if (ok) emitMessage(userId, ok.id, conversationId);
    } catch (e) {
      const failed = await updateMessageStatus(userId, message.id, "failed", e instanceof Error ? e.message : String(e));
      if (failed) emitMessage(userId, failed.id, conversationId);
    }
  })();
  return message;
}

function emitMessage(userId: string, messageId: string, conversationId: string): void {
  void Promise.all([getMessage(userId, messageId), getConversation(userId, conversationId)])
    .then(([message, conversation]) => {
      if (message) bus.emit(userId, "message", { message, conversation });
    })
    .catch(() => {});
}

// ── 上传临时素材（图片/语音/文件）─────────────────────────────────────────

async function uploadMedia(userId: string, bytes: Buffer, filename: string, contentType: string): Promise<string> {
  const token = await getAccessToken(userId);
  const type = contentType.startsWith("image/")
    ? "image"
    : contentType.includes("amr") || contentType.includes("audio")
      ? "voice"
      : "file";
  const boundary = `----wecom${Date.now()}${Math.floor(Math.random() * 1e6)}`;
  const head = Buffer.from(
    `--${boundary}\r\nContent-Disposition: form-data; name="media"; filename="${filename.replace(/"/g, "")}"\r\n` +
      `Content-Type: ${contentType}\r\n\r\n`,
    "utf8",
  );
  const tail = Buffer.from(`\r\n--${boundary}--\r\n`, "utf8");
  const body = Buffer.concat([head, bytes, tail]);
  const resp = await fetch(`${QYAPI}/media/upload?access_token=${encodeURIComponent(token)}&type=${type}`, {
    method: "POST",
    headers: { "content-type": `multipart/form-data; boundary=${boundary}` },
    body: new Uint8Array(body),
    signal: AbortSignal.timeout(30_000),
  });
  const data = (await resp.json()) as { errcode?: number; errmsg?: string; media_id?: string };
  if (data.errcode && data.errcode !== 0) throw new Error(`上传素材失败：${data.errcode} ${data.errmsg || ""}`);
  if (!data.media_id) throw new Error("上传素材失败：未返回 media_id");
  return data.media_id;
}

/** 发送图片（先下载远程 URL → 上传临时素材 → 发 image）。 */
export async function sendImage(userId: string, scope: Scope, peerId: string, url: string): Promise<void> {
  const creds = await loadCreds(userId);
  if (!creds) throw new Error("尚未配置企业微信应用凭证");
  const resp = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  const bytes = Buffer.from(await resp.arrayBuffer());
  const ct = resp.headers.get("content-type") || "image/png";
  const mediaId = await uploadMedia(userId, bytes, `img.${ct.includes("png") ? "png" : "jpg"}`, ct);
  await sendBody(userId, {
    touser: peerId,
    msgtype: "image",
    agentid: Number(creds.agentId) || creds.agentId,
    image: { media_id: mediaId },
  });
}

// ── 接收回调 ─────────────────────────────────────────────────────────────

/**
 * 处理企业微信回调（已解密的明文 XML/JSON）。
 * userId 通过回调 URL 的 ?u= 传入，实现多用户隔离。
 */
export async function handleCallback(userId: string, plainBody: string): Promise<{ ok: boolean; reply?: string }> {
  const msg = parseWecomMessage(plainBody);
  if (!msg) return { ok: false };
  if (msg.msgType === "event") {
    // 订阅/取消订阅等事件：记录为系统消息（可选），这里先忽略
    log.debug(`[wecom] event ${msg.event} from ${msg.fromUserName}`);
    return { ok: true };
  }
  await ingestInbound(userId, msg);
  return { ok: true };
}

/** 安全模式：验签 + 解密 + 入库。明文模式：直接入库。 */
export async function handleEncryptedCallback(
  userId: string,
  body: string,
  query: { msg_signature?: string; timestamp?: string; nonce?: string; echostr?: string },
): Promise<{ ok: boolean; echo?: string; reply?: string }> {
  const creds = await loadCreds(userId);
  if (!creds) return { ok: false };

  // URL 验证：GET echostr
  if (query.echostr) {
    if (creds.plaintext) return { ok: true, echo: query.echostr };
    if (!query.msg_signature || !query.timestamp || !query.nonce) return { ok: false };
    const echostr = decryptMessage(query.echostr, creds.encodingAESKey, creds.corpId);
    return { ok: true, echo: echostr };
  }

  let plain = body;
  if (!creds.plaintext) {
    // 从 body 提取 <Encrypt>
    const enc = /<Encrypt\s*>(?:<!\[CDATA\[([\s\S]*?)\]\]>|([\s\S]*?))<\/Encrypt\s*>/i.exec(body);
    const encrypt = (enc?.[1] ?? enc?.[2] ?? "").trim();
    if (!encrypt) return { ok: false };
    if (!query.msg_signature || !query.timestamp || !query.nonce) return { ok: false };
    if (!verifySignature(creds.token, query.msg_signature, query.timestamp, query.nonce, encrypt)) {
      return { ok: false };
    }
    plain = decryptMessage(encrypt, creds.encodingAESKey, creds.corpId);
  }

  const result = await handleCallback(userId, plain);
  return { ok: result.ok, reply: result.reply };
}

async function ingestInbound(userId: string, msg: WecomMessage): Promise<void> {
  const peerId = msg.fromUserName || "unknown";
  const conversationId = convId("c2c", peerId);
  const createdAt = (msg.createTime || Math.floor(Date.now() / 1000)) * 1000;

  if (msg.msgId) {
    const dup = await findMessageByQQId(userId, msg.msgId);
    if (dup) return;
  }

  // 名称解析：优先通讯录接口（user/get），失败退回 userid
  let senderName: string | null = null;
  try {
    const cached = await getContact(userId, "user", peerId);
    senderName = cached?.name ?? null;
    if (!senderName) {
      const token = await getAccessToken(userId);
      const r = await fetch(`${QYAPI}/user/get?access_token=${encodeURIComponent(token)}&userid=${encodeURIComponent(peerId)}`, {
        signal: AbortSignal.timeout(8_000),
      });
      const info = (await r.json()) as { errcode?: number; name?: string; avatar?: string };
      if (info.errcode === 0 && info.name) {
        senderName = info.name;
        await upsertContact(userId, "user", peerId, { name: info.name, avatar: info.avatar || undefined });
        bus.emit(userId, "contact", await getContact(userId, "user", peerId));
      }
    }
  } catch {
    /* 通讯录权限未开通时静默降级 */
  }

  let msgType = "text";
  let text: string | null = msg.content || null;
  const attachments: AttachmentMeta[] = [];

  switch (msg.msgType) {
    case "text":
      msgType = "text";
      break;
    case "image":
      msgType = "image";
      if (msg.picUrl) attachments.push({ url: msg.picUrl, contentType: "image/jpeg" });
      text = null;
      break;
    case "voice":
      msgType = "voice";
      // 企业微信语音为 amr，需下载转 wav；此处先给出可下载 mediaId 占位
      text = "[语音]";
      break;
    case "video":
      msgType = "video";
      text = "[视频]";
      break;
    case "file":
      msgType = "file";
      text = "[文件]";
      break;
    default:
      msgType = "text";
  }

  const { row, duplicate } = await insertMessage({
    userId,
    qqMessageId: msg.msgId || null,
    conversationId,
    scope: "c2c",
    peerId,
    direction: "in",
    senderId: peerId,
    senderName,
    msgType,
    text,
    attachments,
    status: "sent",
    createdAt,
  });
  if (duplicate) return;

  await ensureConversation(userId, { id: conversationId, scope: "c2c", peerId, title: senderName || "微信好友" });
  const conv = await touchConversation(userId, conversationId, {
    lastMessageAt: Math.max(createdAt, Date.now()),
    lastPreview: previewOf(msgType, text),
    incrUnread: true,
  });
  if (senderName && conv && (!conv.title || conv.title === "微信好友" || conv.title === peerId)) {
    const updated = await updateConversationIdentity(userId, conversationId, { title: senderName });
    if (updated) bus.emit(userId, "conversation", updated);
  }
  bus.emit(userId, "message", { message: row, conversation: conv });
  log.debug(`[wecom] inbound from ${peerId} (${msgType})`);
}

function previewOf(msgType: string, text: string | null): string {
  switch (msgType) {
    case "image": return "[图片]";
    case "video": return "[视频]";
    case "voice": return "[语音]";
    case "file": return "[文件]";
    default: return text || "";
  }
}

/** 连接测试：用凭证换取 access_token，成功即视为已连接。 */
export async function testConnection(creds: WecomCreds): Promise<{ ok: boolean; error?: string }> {
  try {
    const url = `${QYAPI}/gettoken?corpid=${encodeURIComponent(creds.corpId)}&corpsecret=${encodeURIComponent(creds.secret)}`;
    const resp = await fetch(url, { signal: AbortSignal.timeout(12_000) });
    const data = (await resp.json()) as { errcode?: number; errmsg?: string; access_token?: string };
    if (data.errcode && data.errcode !== 0) return { ok: false, error: `${data.errcode} ${data.errmsg || ""}` };
    return data.access_token ? { ok: true } : { ok: false, error: "未返回 access_token" };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}
