import { and, count, desc, eq, max, min } from "drizzle-orm";
import { db } from "@/db";
import { contacts, conversations, friendEvents, messages } from "@/db/schema";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { parseConversationId, upsertContact } from "@/server/repo";
import { getMember, getUserInfo } from "@/server/qqGroup";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 手表端「个人资料」。
 *   GET /api/watch/profile?c=<conversationId>&o=<openid>
 *
 * 数据全部来自本地库（联系人缓存 + 消息统计），不强制调用 QQ 接口：
 * 群成员详情需要 11253 白名单，普通机器人调不通，不能让资料页因此打不开。
 * 能调通时顺带补上「进群时间 / 群身份」，调不通就静默降级。
 */
export async function GET(req: Request) {
  try {
    const user = await requireUser(req);
    const url = new URL(req.url);
    const cid = String(url.searchParams.get("c") || "").trim();
    const openid = String(url.searchParams.get("o") || "").trim();
    if (!openid) return fail(new Error("缺少成员 ID"), 400);

    const parsed = cid ? parseConversationId(cid) : null;
    const isGroup = parsed?.scope === "group";
    const groupOpenid = isGroup ? parsed!.peerId : "";

    // 1) 联系人缓存（群成员 / 好友）
    const rows = await db
      .select()
      .from(contacts)
      .where(and(eq(contacts.userId, user.id), eq(contacts.openid, openid)))
      .limit(4);
    let contact =
      rows.find((r) => (isGroup ? r.kind === "member" : r.kind === "friend")) ?? rows[0] ?? null;

    // 官方「获取用户基本信息」(GET /v2/users/{openid}/info，2026-11-16 新增)：
    // 私聊/好友在缓存缺头像或缺昵称时，在线补全一次并写回 contacts。
    // 群成员不走这里（群内头像/昵称走消息事件的 author.avatar / member_nickname）。
    // 无好友关系(40184001)、无权限、限流等一律静默降级，不影响资料页打开。
    let liveContactChanged = false;
    if (!isGroup && openid && (!contact?.avatar || !contact?.name)) {
      try {
        const info = (await getUserInfo(user.id, openid)) as {
          username?: string;
          avatar?: string;
        } | null;
        if (info && (info.avatar || info.username)) {
          const saved = await upsertContact(user.id, "friend", openid, {
            name: info.username ?? undefined,
            avatar: info.avatar ?? undefined,
          });
          contact = saved;
          liveContactChanged = true;
        }
      } catch {
        /* 40184001 无好友关系 / 限流 / 无权限：静默降级 */
      }
    }
    void liveContactChanged;

    // 2) 我在这个会话里跟他说过多少话（收/发分开 + 首次互动时间）
    const stat = await db
      .select({
        n: count(),
        last: max(messages.createdAt),
        first: min(messages.createdAt),
      })
      .from(messages)
      .where(and(eq(messages.userId, user.id), eq(messages.conversationId, cid), eq(messages.senderId, openid)))
      .limit(1);
    const outStat = await db
      .select({ n: count() })
      .from(messages)
      .where(
        and(
          eq(messages.userId, user.id),
          eq(messages.conversationId, cid),
          eq(messages.direction, "out"),
        ),
      )
      .limit(1);

    // 2b) 好友来源：好友申请事件里的场景码 / 短码 / 成为好友时间
    let friendScene: string | null = null;
    let friendAt: number | null = null;
    if (!isGroup) {
      const ev = await db
        .select({ scene: friendEvents.scene, shortCode: friendEvents.shortCode, eventTime: friendEvents.eventTime })
        .from(friendEvents)
        .where(and(eq(friendEvents.userId, user.id), eq(friendEvents.openid, openid)))
        .orderBy(desc(friendEvents.eventTime))
        .limit(1);
      friendScene = ev[0]?.scene ?? null;
      friendAt = Number(ev[0]?.eventTime ?? 0) || null;
      void friendAt;
    }

    // 3) 最近一条他发的消息（昵称兜底 + 预览）
    const lastMsg = await db
      .select({ senderName: messages.senderName, text: messages.text, createdAt: messages.createdAt })
      .from(messages)
      .where(and(eq(messages.userId, user.id), eq(messages.conversationId, cid), eq(messages.senderId, openid)))
      .orderBy(desc(messages.seq))
      .limit(1);

    // 4) 群成员详情（可选，无权限时静默跳过）
    let role: string | null = null;
    let joinTime: string | null = null;
    if (isGroup) {
      try {
        const m = (await getMember(user.id, groupOpenid, openid)) as {
          member_role?: string;
          joined_at?: string;
          nick?: string;
        };
        role = m?.member_role ?? null;
        joinTime = m?.joined_at ?? null;
      } catch {
        /* 11253 / 非管理员 / 不在群：都不影响资料页展示 */
      }
    }

    // 5) 私聊会话本身也存了备注名，优先级高于缓存昵称
    let remark: string | null = null;
    if (!isGroup && parsed) {
      const conv = await db
        .select({ remark: conversations.remark, title: conversations.title })
        .from(conversations)
        .where(and(eq(conversations.userId, user.id), eq(conversations.id, cid)))
        .limit(1);
      remark = conv[0]?.remark || conv[0]?.title || null;
    }

    const name =
      remark ||
      contact?.name ||
      lastMsg[0]?.senderName ||
      "用户" + openid.slice(-6);

    return ok({
      openid,
      name: String(name).slice(0, 24),
      avatar: contact?.avatar ?? null,
      kind: contact?.kind ?? (isGroup ? "member" : "friend"),
      isGroup,
      role,
      joinTime,
      remark: remark ? String(remark).slice(0, 24) : null,
      msgCount: Number(stat[0]?.n ?? 0),
      outCount: Number(outStat[0]?.n ?? 0),
      inCount: Number(stat[0]?.n ?? 0),
      firstAt: Number(stat[0]?.first ?? 0) || null,
      lastAt: Number(stat[0]?.last ?? 0) || null,
      lastText: lastMsg[0]?.text ? String(lastMsg[0].text).slice(0, 60) : null,
      friendScene,
      friendAt,
    });
  } catch (e) {
    return fail(e);
  }
}
