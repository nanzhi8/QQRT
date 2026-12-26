import { and, asc, desc, eq, gt, sql } from "drizzle-orm";
import { db } from "@/db";
import { conversations, messages, type MessageRow } from "@/db/schema";
import { markRead } from "./repo";
import { bus } from "@/lib/bus";
import { watchMediaKind } from "./watchMedia";
import { dedupeAdjacentMentions } from "./mentionText";
import { statusPayload } from "./platformManager";

/**
 * 手表端数据视图：把服务端完整数据裁剪成 240x240 设备能高效消费的轻量 JSON，
 * 并给附件挂上手表专用媒体地址（图片/语音走 media，视频走 video 清单）。
 */

export interface WatchAttachment {
  /** #13 text：手表可直接阅读的纯文本；file：其余暂不支持预览的类型。 */
  kind: "image" | "video" | "audio" | "text" | "file";
  contentType: string;
  filename?: string | null;
  /** 文件字节数，手表端在文件气泡上显示「文件名 · 大小」。 */
  size?: number | null;
  /** 图片/语音：处理后的相对 URL；视频：分段清单相对 URL。 */
  watchUrl: string | null;
  /** 图片原始宽高（手表端按此比例排版；拿不到时为 null，客户端退回 1:1） */
  width?: number | null;
  height?: number | null;
  asrText?: string | null;
  /** 视频多帧缩略图相对 URL（等间距抽 4 帧拼成一张雪碧图，手表做视频封面预览）。 */
  framesUrl?: string | null;
  /** 视频逐帧序列清单相对 URL（整段抽帧，手表 Viewer 逐帧播放）。 */
  seqUrl?: string | null;
}

export interface WatchMessage {
  seq: number;
  id: string;
  conversationId: string;
  scope: string;
  direction: string;
  senderName: string | null;
  /** 发送者 openid（群成员标识，用于取头像 / 打开资料页） */
  senderOpenid: string | null;
  /** 发送者头像绝对 URL（路由层按 contacts 批量补，拿不到为 null） */
  senderAvatar?: string | null;
  msgType: string;
  text: string | null;
  status: string;
  createdAt: number;
  replyPreview: string | null;
  /** 被引用消息的本地 id（出站引用才有，用于手表端跳转） */
  replyId: string | null;
  replySender: string | null;
  /** 文件引用时的文件名与消息类型，用于引用条和详情浮层 */
  replyFilename?: string | null;
  replyMsgType?: string | null;
  /** 这条入站消息引用（回复）的是不是我发的消息 */
  replyToMe?: boolean;
  attachments: WatchAttachment[];
  /** 按钮消息的按钮定义（手表端渲染成可点的按钮条） */
  keyboardButtons?: Array<{ id: string; label: string; data: string }>;
  /** 入站消息里的 @ 提及（手表端 @自己 红色、@别人 蓝色并可点开资料） */
  atList?: Array<{ name: string; openid: string; isMe: boolean; raw: string }>;
}

export interface WatchConversation {
  id: string;
  scope: string;
  peerId: string;
  title: string;
  unread: number;
  lastPreview: string;
  lastMessageAt: number;
  /** 未读事件红标（首页第二行文字前展示）：新文件 / 新公告 / 有人@我 / 有人回复我 / @全体成员 */
  eventTags: string[];
}

/** 从一批入站消息中提取首页红标；顺序固定、同类去重。 */
export function extractEventTags(
  list: Array<{
    msgType?: string | null;
    text?: string | null;
    attachments?: Array<{ contentType?: string; filename?: string | null }> | null;
    /** 入站消息的引用信息（判断「有人回复我」） */
    replyToMe?: boolean;
    replySenderId?: string | null;
    replySenderName?: string | null;
  }>,
  botId = "",
  botName = "",
): string[] {
  let file = false;
  let announce = false;
  let atMe = false;
  let atAll = false;
  let replyToMe = false;
  const cleanBotName = botName.replace(/^@/, "").trim();
  for (const m of list) {
    const mt = String(m.msgType || "");
    const text = String(m.text || "");
    const atts = Array.isArray(m.attachments) ? m.attachments : [];
    if (mt === "file" || atts.some((a) => a && String(a.contentType || "") === "file" && !/\.(jpe?g|png|gif|webp|mp4|mov)$/i.test(String(a.filename || "")))) {
      file = true;
    }
    if (mt === "announce" || /^\s*[【\[]群公告[】\]]/.test(text)) announce = true;
    if (/@全体成员|@everyone|<@everyone|<qqbot-at-everyone/i.test(text)) atAll = true;
    if (botId && text.includes(botId)) {
      const escId = botId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (new RegExp(`<@!?${escId}>|<qqbot-at-user\\s+id=["']${escId}["']`, "i").test(text)) atMe = true;
    }
    if (cleanBotName) {
      const esc = cleanBotName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (new RegExp(`@${esc}(?![\\w\\u4e00-\\u9fa5])`, "i").test(text)) atMe = true;
    }
    // 有人引用（回复）了我发的消息
    if (m.replyToMe) {
      replyToMe = true;
    } else if (m.replySenderId || m.replySenderName) {
      const byId = !!(botId && m.replySenderId && m.replySenderId === botId);
      const byName = !!(cleanBotName && m.replySenderName && m.replySenderName.replace(/^@/, "").trim() === cleanBotName);
      if (byId || byName) replyToMe = true;
    }
  }
  const out: string[] = [];
  if (file) out.push("[有新文件]");
  if (announce) out.push("[有新公告]");
  if (atMe) out.push("[有人@我]");
  if (replyToMe) out.push("[有人回复我]");
  if (atAll) out.push("[@全体成员]");
  return out;
}

function forwardTitle(raw: string | null): string | null {
  if (!raw) return null;
  try {
    const card = JSON.parse(raw) as { title?: string };
    return card.title || "[聊天记录]";
  } catch {
    return "[聊天记录]";
  }
}

export function watchMessageJson(message: MessageRow): WatchMessage {
  const attachments: WatchAttachment[] = (message.attachments ?? []).map((att, index) => {
    const kind = watchMediaKind(att);
    // 每种类型落到各自的端点：视频走分段清单、文本走文本抽取、其余走媒体。
    // 手表端虽会自行拼 URL，但这里必须给出**正确**的地址，避免任何一处误用。
    const base =
      kind === "video"
        ? `/api/watch/video/${message.id}/${index}`
        : kind === "text"
          ? `/api/watch/text/${message.id}/${index}`
          : `/api/watch/media/${message.id}/${index}`;
    return {
      kind,
      contentType: att.contentType,
      filename: att.filename ?? null,
      size: att.size ?? null,
      watchUrl: kind === "file" ? null : base,
      width: att.width ?? null,
      height: att.height ?? null,
      asrText: att.asrText ?? null,
      framesUrl: kind === "video" ? `/api/watch/video-frames/${message.id}/${index}` : null,
      seqUrl: kind === "video" ? `/api/watch/video-seq/${message.id}/${index}` : null,
    };
  });

  // 兜底去重：历史库里可能已存了「@某人 @某人」的重复文本（人站时网关重复传），
  // 输出给手表前再合并一次，避免改数据库（PGlite 强杀易损坏）。
  const rawText = message.msgType === "forward" ? forwardTitle(message.text) : message.text;
  const text = dedupeAdjacentMentions(rawText);

  const reply = (message.reply as {
    preview?: string;
    senderName?: string | null;
    senderId?: string | null;
    toMe?: boolean;
    localId?: string;
    filename?: string | null;
    msgType?: string | null;
  } | null) ?? null;

  const kb = message.msgType === "keyboard"
    ? ((message.attachments as unknown as Array<Record<string, unknown>> | null) ?? []).find((a) => a && a.kind === "keyboard")
    : null;
  const keyboardButtons = kb && Array.isArray(kb.buttons)
    ? (kb.buttons as Array<Record<string, unknown>>).map((b) => ({
        id: String(b.id ?? ""),
        label: String(b.label ?? ""),
        data: String(b.data ?? ""),
      }))
    : [];

  return {
    seq: message.seq,
    id: message.id,
    conversationId: message.conversationId,
    scope: message.scope,
    direction: message.direction,
    senderName: message.senderName,
    senderOpenid: message.senderId ?? null,
    msgType: message.msgType,
    text,
    status: message.status,
    createdAt: message.createdAt,
    replyPreview: reply?.preview ?? null,
    replyId: reply?.localId ?? null,
    replySender: reply?.senderName ?? null,
    replyFilename: reply?.filename ?? null,
    replyMsgType: reply?.msgType ?? null,
    replyToMe: reply?.toMe ?? false,
    attachments,
    keyboardButtons,
  };
}

export async function listWatchConversations(userId: string): Promise<WatchConversation[]> {
  const rows = await db
    .select()
    .from(conversations)
    .where(eq(conversations.userId, userId))
    .orderBy(desc(conversations.lastMessageAt))
    .limit(100);
  const unreadTotal = rows.reduce((n, c) => n + (Number(c.unread) || 0), 0);
  const byConv = new Map<string, Array<{
    msgType: string;
    text: string | null;
    attachments: Array<{ contentType: string; filename?: string | null }>;
    replyToMe?: boolean;
    replySenderId?: string | null;
    replySenderName?: string | null;
  }>>();
  if (unreadTotal > 0) {
    const recent = await db
      .select({
        conversationId: messages.conversationId,
        msgType: messages.msgType,
        text: messages.text,
        attachments: messages.attachments,
        reply: messages.reply,
      })
      .from(messages)
      .where(and(eq(messages.userId, userId), eq(messages.direction, "in")))
      .orderBy(desc(messages.seq))
      .limit(Math.min(800, Math.max(100, unreadTotal * 2)));
    for (const r of recent) {
      const rp = (r.reply as { toMe?: boolean; senderId?: string | null; senderName?: string | null } | null) ?? {};
      const arr = byConv.get(r.conversationId) || [];
      arr.push({
        msgType: r.msgType,
        text: r.text,
        attachments: r.attachments || [],
        replyToMe: rp.toMe,
        replySenderId: rp.senderId,
        replySenderName: rp.senderName,
      });
      byConv.set(r.conversationId, arr);
    }
  }
  let botId = "";
  let botName = "";
  if (unreadTotal > 0) {
    try {
      const st = await statusPayload(userId);
      botId = String(st?.bot?.id || "").trim();
      botName = String(st?.bot?.username || "").trim();
    } catch {
      /* 降级：仅用 lastPreview 与 @全体成员 判定 */
    }
  }
  return rows.map((c) => {
    const unread = Number(c.unread) || 0;
    let eventTags: string[] = [];
    if (unread > 0) {
      const msgs = (byConv.get(c.id) || []).slice(0, Math.min(unread, 30));
      eventTags = extractEventTags(msgs, botId, botName);
      if (!eventTags.length && c.lastPreview) {
        eventTags = extractEventTags([{ msgType: "", text: c.lastPreview, attachments: [] }], botId, botName);
        if (/^\s*\[文件\]/.test(c.lastPreview)) eventTags = extractEventTags([{ msgType: "file", text: c.lastPreview }], botId, botName).concat(eventTags);
        if (/^\s*\[有新文件\]/.test(c.lastPreview)) eventTags.unshift("[有新文件]");
        if (/^\s*\[群公告\]/.test(c.lastPreview)) eventTags = Array.from(new Set(["[有新公告]", ...eventTags]));
      }
      eventTags = Array.from(new Set(eventTags));
    }
    return {
      id: c.id,
      scope: c.scope,
      peerId: c.peerId,
      title: c.remark || c.title || c.peerId,
      unread: c.unread,
      lastPreview: c.lastPreview,
      lastMessageAt: c.lastMessageAt,
      eventTags,
    };
  });
}

/** 拉取某会话中 seq > afterSeq 的消息（升序），用于手表轮询实时刷新。
 *
 * vc21 重大修复：afterSeq<=0（首载/校准）必须取**最新** limit 条。
 * 旧实现 `ORDER BY seq ASC LIMIT n` 取的是**最旧的** n 条——服务端自动清理
 * 使会话恒有 N 条（默认 32），消息总数一旦超过 limit，聊天页首载永远漏掉
 * 最新几条，且「home 列表有红点、点进聊天看不到/之前收发的消息消失」
 * （首载还会覆盖客户端已显示的新消息）。表现为用户实测：列表缩略字正常、
 * 聊天页内消息消失。afterSeq>0 保持 ASC 游标消费语义（顺序消费不跳消息）。
 */
export async function listWatchMessages(
  userId: string,
  conversationId: string,
  afterSeq: number,
  limit: number,
): Promise<WatchMessage[]> {
  const where = and(
    eq(messages.userId, userId),
    eq(messages.conversationId, conversationId),
    gt(messages.seq, afterSeq),
  );
  if (afterSeq > 0) {
    // 增量轮询：游标之后顺序消费（最旧的先回），绝不跳消息。
    const rows = await db.select().from(messages).where(where).orderBy(asc(messages.seq)).limit(limit);
    return rows.map(watchMessageJson);
  }
  // 首载/校准（after=0）：先 DESC 取最新 limit 条，再反转为升序返回。
  const rows = await db.select().from(messages).where(where).orderBy(desc(messages.seq)).limit(limit);
  rows.reverse();
  return rows.map(watchMessageJson);
}

/**
 * bug#20：跨会话全局增量 —— seq 是全表主键 identity（全局单调递增），
 * 因此首页可以用一个全局 seq 游标一次拉取**所有会话**的新消息，
 * 供「每 3 秒把所有聊天的消息一起同步」的全局轮询使用（按 afterSeq=0
 * 调用时路由层会改为返回 serverMaxSeq 以初始化游标，避免首拉全库）。
 */
export async function listWatchMessagesSince(
  userId: string,
  afterSeq: number,
  limit: number,
): Promise<WatchMessage[]> {
  const rows = await db
    .select()
    .from(messages)
    .where(and(eq(messages.userId, userId), gt(messages.seq, afterSeq)))
    .orderBy(asc(messages.seq))
    .limit(limit);
  return rows.map(watchMessageJson);
}

/** 当前用户全表最大 seq（游标初始化用；无消息返回 0）。 */
export async function maxWatchSeq(userId: string): Promise<number> {
  const rows = await db
    .select({ v: sql<number>`coalesce(max(${messages.seq}), 0)` })
    .from(messages)
    .where(eq(messages.userId, userId));
  return Number(rows[0]?.v || 0);
}


/**
 * 等待指定会话出现新消息或新状态变化。手表不能使用 WebSocket/SSE，因此这里
 * 把服务器端 EventEmitter 转换成一次性的 HTTP 长轮询：有事件立即返回，无事件
 * 最多等待 boundedWait（默认 20 秒）。客户端空闲期固定歇 3.1 秒再发起下一次，
 * 符合手表框架「轮询间隔 ≥3s」限制，同时比固定 3 秒轮询更省电、更接近实时。
 *
 * 双保险设计（缺一不可）：
 *  1. 事件唤醒 —— QQ 网关消息落库后 bus.emit，等待中的请求立刻返回（<1s，主路径）；
 *  2. 周期复查 —— 每 RE_CHECK_MS 主动查一次库。万一 bus 事件丢失（多进程部署、
 *     服务重启、非网关路径入库等），消息仍能在 RE_CHECK_MS 内到达，
 *     而不是死等到 20 秒超时才返回。
 * 对手表而言始终只有「一个」在途请求，不会违反 ≥3s 的轮询间隔限制。
 *
 * vc19（实时性极致优化）：
 *  - 返回值从 WatchMessage[] 改为 { messages, touched }。touched 表示 hold 期间
 *    该会话发生过 message 事件（含撤回/发送状态等 seq 不变的更新）。
 *  - 唤醒条件放宽：同会话 message 事件无论 seq 是否推进都唤醒（旧逻辑
 *    `seq <= afterSeq` 直接忽略，导致「撤回」要等下一轮 3.1s 轮询的 sync
 *    才可见，最坏 12s hold + 3.1s ≈ 15s）。唤醒后无新消息时 messages 为空、
 *    touched=true，客户端据此快速续拉一轮（带 sync 参数），撤回/状态可见性
 *    从最坏 ~15s 提速到 ~0.3s+RTT。
 */
const RE_CHECK_MS = 1_500;

export async function waitForWatchMessages(
  userId: string,
  conversationId: string,
  afterSeq: number,
  limit: number,
  waitMs = 20_000,
): Promise<{ messages: WatchMessage[]; touched: boolean }> {
  const boundedWait = Math.min(Math.max(waitMs, 3_000), 20_000);
  return new Promise<{ messages: WatchMessage[]; touched: boolean }>((resolve) => {
    let done = false;
    let touched = false;
    let deadlineTimer: NodeJS.Timeout | null = null;
    let reCheckTimer: NodeJS.Timeout | null = null;
    let unsubscribe: (() => void) | null = null;

    const cleanup = () => {
      if (deadlineTimer) clearTimeout(deadlineTimer);
      if (reCheckTimer) clearTimeout(reCheckTimer);
      if (unsubscribe) unsubscribe();
      deadlineTimer = null;
      reCheckTimer = null;
      unsubscribe = null;
    };

    const finish = async () => {
      if (done) return;
      done = true;
      cleanup();
      try {
        resolve({ messages: await listWatchMessages(userId, conversationId, afterSeq, limit), touched });
      } catch {
        resolve({ messages: [], touched });
      }
    };

    unsubscribe = bus.subscribe((event) => {
      if (event.userId !== userId || event.type !== "message") return;
      const data = event.data as { message?: { conversationId?: string; seq?: number } } | null;
      if (data?.message?.conversationId !== conversationId) return;
      // vc19：同会话状态变化（撤回等，seq 不推进）也标记 touched 并唤醒；
      // 消息事件照常唤醒。唤醒后由 finish 查库决定返回内容。
      touched = true;
      void finish();
    });

    deadlineTimer = setTimeout(() => { void finish(); }, boundedWait);

    // 周期复查：兜住「bus 事件丢失」的情况。
    const scheduleReCheck = () => {
      if (done) return;
      reCheckTimer = setTimeout(() => {
        if (done) return;
        void listWatchMessages(userId, conversationId, afterSeq, limit)
          .then((rows) => {
            if (done) return;
            if (rows.length > 0) {
              done = true;
              cleanup();
              resolve({ messages: rows, touched });
              return;
            }
            scheduleReCheck();
          })
          .catch(() => { if (!done) scheduleReCheck(); });
      }, RE_CHECK_MS);
    };
    scheduleReCheck();

    // 订阅后再查一次，消除“查询完成到订阅建立之间”丢事件的竞态。
    void listWatchMessages(userId, conversationId, afterSeq, limit).then((rows) => {
      if (rows.length > 0) {
        done = true;
        cleanup();
        resolve({ messages: rows, touched });
      }
    }).catch(() => {});
  });
}

/**
 * 全局增量长轮询（首页用）：等待指定用户**任意会话**出现 seq > afterSeq 的新消息。
 * 与 waitForWatchMessages 同理，但监听范围扩展到该用户全部会话，并用全局
 * listWatchMessagesSince 拉取（不再限定单个会话）。
 *
 * 双保险同样适用：bus 事件唤醒（任意会话的 message 事件）+ 周期复查兜底。
 * 返回 { messages, touched }，touched 表示 hold 期间该用户收到过任意新消息事件。
 */
export async function waitForWatchMessagesSince(
  userId: string,
  afterSeq: number,
  limit: number,
  waitMs = 20_000,
): Promise<{ messages: WatchMessage[]; touched: boolean }> {
  const boundedWait = Math.min(Math.max(waitMs, 3_000), 20_000);
  return new Promise<{ messages: WatchMessage[]; touched: boolean }>((resolve) => {
    let done = false;
    let touched = false;
    let deadlineTimer: NodeJS.Timeout | null = null;
    let reCheckTimer: NodeJS.Timeout | null = null;
    let unsubscribe: (() => void) | null = null;

    const cleanup = () => {
      if (deadlineTimer) clearTimeout(deadlineTimer);
      if (reCheckTimer) clearTimeout(reCheckTimer);
      if (unsubscribe) unsubscribe();
      deadlineTimer = null;
      reCheckTimer = null;
      unsubscribe = null;
    };

    const finish = async () => {
      if (done) return;
      done = true;
      cleanup();
      try {
        resolve({ messages: await listWatchMessagesSince(userId, afterSeq, limit), touched });
      } catch {
        resolve({ messages: [], touched });
      }
    };

    unsubscribe = bus.subscribe((event) => {
      if (event.userId !== userId || event.type !== "message") return;
      // 任意会话的新消息都唤醒全局同步（首页要拉全部会话）。
      touched = true;
      void finish();
    });

    deadlineTimer = setTimeout(() => { void finish(); }, boundedWait);

    // 周期复查：兜住「bus 事件丢失」的情况（多进程 / 重启 / 非网关路径入库）。
    const scheduleReCheck = () => {
      if (done) return;
      reCheckTimer = setTimeout(() => {
        if (done) return;
        void listWatchMessagesSince(userId, afterSeq, limit)
          .then((rows) => {
            if (done) return;
            if (rows.length > 0) {
              done = true;
              cleanup();
              resolve({ messages: rows, touched });
              return;
            }
            scheduleReCheck();
          })
          .catch(() => { if (!done) scheduleReCheck(); });
      }, RE_CHECK_MS);
    };
    scheduleReCheck();

    // 订阅后再查一次，消除“查询完成到订阅建立之间”丢事件的竞态。
    void listWatchMessagesSince(userId, afterSeq, limit).then((rows) => {
      if (rows.length > 0) {
        done = true;
        cleanup();
        resolve({ messages: rows, touched });
      }
    }).catch(() => {});
  });
}

export async function markWatchRead(userId: string, conversationId: string): Promise<void> {
  await markRead(userId, conversationId);
}
