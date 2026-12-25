import { and, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { contacts, settings, users, type MessageRow } from "@/db/schema";
import { bus } from "@/lib/bus";
import { convId, ensureConversation, insertMessage, touchConversation, upsertContact } from "./repo";
import { watchMessageJson } from "./watch";

/**
 * 同服务器机器人好友：同一台 QQRT 服务上，不同账号各自绑定一个 QQ 机器人。
 * 设置页可列出这些机器人，添加后双方互聊，并显示对方机器人真实头像。
 *
 * 会话用 `c2c:serverbot:<对方 userId>` 与 QQ 普通会话隔离；
 * 消息由服务端直接投递到双方本地库（不走 QQ 网关，因为两个机器人之间
 * 不存在 QQ 好友关系），并通过 bus 唤醒对方手表长轮询。
 */

export const BOT_KIND = "bot";
export const BOT_PREFIX = "serverbot:";

export interface BotFriend {
  /** 对方服务器账号 ID（会话 peerId = serverbot:<userId>） */
  userId: string;
  /** 对方登录账号名 */
  username: string;
  /** 对方 QQ 机器人 ID */
  botId: string;
  /** 显示名：机器人昵称优先，回落账号名 */
  name: string;
  /** 对方机器人真实头像 URL（由 /api/watch/avatar 代理给手表） */
  avatar: string | null;
  /** 我是否已添加对方 */
  added: boolean;
  /** 已添加时对应的私聊会话 ID */
  cid: string | null;
}

interface BotInfo {
  id?: string;
  username?: string;
  avatar?: string;
}

async function botInfoOf(userId: string): Promise<BotInfo | null> {
  const rows = await db
    .select({ value: settings.value })
    .from(settings)
    .where(and(eq(settings.userId, userId), eq(settings.key, "botInfo")))
    .limit(1);
  if (!rows[0]?.value) return null;
  try {
    return JSON.parse(rows[0].value) as BotInfo;
  } catch {
    return null;
  }
}

export function botConvId(peerUserId: string): string {
  return convId("c2c", BOT_PREFIX + peerUserId);
}

export function parseBotPeerId(peerId: string): string | null {
  if (!peerId.startsWith(BOT_PREFIX)) return null;
  const uid = peerId.slice(BOT_PREFIX.length).trim();
  return uid || null;
}

/** 列出同一服务器上其他已绑定机器人的账号。 */
export async function listServerBots(userId: string): Promise<BotFriend[]> {
  const [infoRows, userRows, myBots] = await Promise.all([
    db.select({ userId: settings.userId, value: settings.value }).from(settings).where(eq(settings.key, "botInfo")),
    db.select({ id: users.id, username: users.username }).from(users).where(ne(users.id, userId)),
    db
      .select({ openid: contacts.openid, avatar: contacts.avatar })
      .from(contacts)
      .where(and(eq(contacts.userId, userId), eq(contacts.kind, BOT_KIND))),
  ]);

  const usernameMap = new Map(userRows.map((u) => [u.id, u.username]));
  const addedMap = new Map(myBots.map((c) => [c.openid, c.avatar || ""]));

  const out: BotFriend[] = [];
  for (const row of infoRows) {
    if (row.userId === userId) continue;
    let info: BotInfo | null = null;
    try {
      info = JSON.parse(row.value) as BotInfo;
    } catch {
      continue;
    }
    const botId = String(info?.id || "").trim();
    const username = String(usernameMap.get(row.userId) || "").trim();
    if (!botId && !username) continue;
    const name = String(info?.username || botId || username || "机器人").slice(0, 24);
    // contacts 里既存服务器账号 ID（用于头像代理 /api/watch/avatar?o=<userId>），
    // 也存机器人 ID 地址，确保任一口径都能拿到真实头像。
    const avatar = (addedMap.get(row.userId) || info?.avatar || null) ?? null;
    const added = addedMap.has(row.userId);
    out.push({
      userId: row.userId,
      username,
      botId,
      name,
      avatar,
      added,
      cid: added ? botConvId(row.userId) : null,
    });
  }
  out.sort((a, b) => Number(b.added) - Number(a.added) || a.name.localeCompare(b.name));
  return out;
}

/** 添加 / 移除同服务器机器人好友（双向建立会话与头像缓存）。 */
export async function setBotFriend(
  userId: string,
  peerUserId: string,
  add: boolean,
): Promise<{ added: boolean; cid: string | null; name: string; avatar: string | null }> {
  if (!peerUserId || peerUserId === userId) throw new Error("无效的机器人账号");
  const [peerInfo, peerUser] = await Promise.all([
    botInfoOf(peerUserId),
    db.select({ username: users.username }).from(users).where(eq(users.id, peerUserId)).limit(1),
  ]);
  if (!peerInfo && !peerUser[0]) throw new Error("该机器人不存在");
  const myInfo = await botInfoOf(userId);
  const myUser = await db.select({ username: users.username }).from(users).where(eq(users.id, userId)).limit(1);

  const peerName = String(peerInfo?.username || peerUser[0]?.username || "机器人").slice(0, 24);
  const peerAvatar = peerInfo?.avatar || null;
  const myName = String(myInfo?.username || myUser[0]?.username || "机器人").slice(0, 24);
  const myAvatar = myInfo?.avatar || null;
  const cid = botConvId(peerUserId);
  const reverseCid = botConvId(userId);

  if (add) {
    await Promise.all([
      upsertContact(userId, BOT_KIND, peerUserId, { name: peerName, avatar: peerAvatar }),
      upsertContact(peerUserId, BOT_KIND, userId, { name: myName, avatar: myAvatar }),
      ensureConversation(userId, { id: cid, scope: "c2c", peerId: BOT_PREFIX + peerUserId, title: peerName, avatar: peerAvatar }),
      ensureConversation(peerUserId, { id: reverseCid, scope: "c2c", peerId: BOT_PREFIX + userId, title: myName, avatar: myAvatar }),
    ]);
    return { added: true, cid, name: peerName, avatar: peerAvatar };
  }

  const myRows = await db
    .select()
    .from(contacts)
    .where(and(eq(contacts.userId, userId), eq(contacts.kind, BOT_KIND), eq(contacts.openid, peerUserId)))
    .limit(1);
  const peerRows = await db
    .select()
    .from(contacts)
    .where(and(eq(contacts.userId, peerUserId), eq(contacts.kind, BOT_KIND), eq(contacts.openid, userId)))
    .limit(1);
  // 只删好友标记，不删会话与历史消息
  if (myRows[0]) {
    await db.delete(contacts).where(and(eq(contacts.userId, userId), eq(contacts.kind, BOT_KIND), eq(contacts.openid, peerUserId)));
  }
  if (peerRows[0]) {
    await db.delete(contacts).where(and(eq(contacts.userId, peerUserId), eq(contacts.kind, BOT_KIND), eq(contacts.openid, userId)));
  }
  return { added: false, cid: null, name: peerName, avatar: peerAvatar };
}

/** 同服务器机器人之间本地直投一条文本消息，双方会话与手表实时轮询同时更新。 */
export async function deliverBotMessage(
  userId: string,
  cid: string,
  text: string,
): Promise<{ row: MessageRow; peerNotified: boolean }> {
  const peerId = cid.slice("c2c:".length);
  const peerUserId = parseBotPeerId(peerId);
  if (!peerUserId) throw new Error("无效的机器人会话");
  const [myContact, peerContact, myInfo] = await Promise.all([
    db.select().from(contacts).where(and(eq(contacts.userId, userId), eq(contacts.kind, BOT_KIND), eq(contacts.openid, peerUserId))).limit(1),
    db.select().from(contacts).where(and(eq(contacts.userId, peerUserId), eq(contacts.kind, BOT_KIND), eq(contacts.openid, userId))).limit(1),
    botInfoOf(userId),
  ]);
  if (!myContact[0] || !peerContact[0]) throw new Error("请先添加对方为同服务器好友");

  const now = Date.now();
  const senderName = String(myInfo?.username || myContact[0].name || "机器人").slice(0, 24);
  const senderId = String(myInfo?.id || BOT_PREFIX + userId);
  const reverseCid = botConvId(userId);
  const preview = text.slice(0, 60);
  const myCid = botConvId(peerUserId);

  const { row } = await insertMessage({
    userId,
    conversationId: myCid,
    scope: "c2c",
    peerId,
    direction: "out",
    senderId,
    senderName,
    msgType: "text",
    text,
    status: "sent",
    createdAt: now,
  });
  await touchConversation(userId, myCid, { lastMessageAt: now, lastPreview: preview });

  const inbound = await insertMessage({
    userId: peerUserId,
    conversationId: reverseCid,
    scope: "c2c",
    peerId: BOT_PREFIX + userId,
    direction: "in",
    senderId,
    senderName,
    msgType: "text",
    text,
    status: "sent",
    createdAt: now + 1,
  });
  await touchConversation(peerUserId, reverseCid, { lastMessageAt: now + 1, lastPreview: preview, incrUnread: true });
  bus.emit(peerUserId, "message", { message: watchMessageJson(inbound.row) });
  return { row, peerNotified: true };
}
