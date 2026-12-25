import { appError } from "@/lib/errors";
import { db } from "@/db";
import { messages } from "@/db/schema";
import { and, desc, eq } from "drizzle-orm";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { getMessage } from "@/server/repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 手表端「戳一戳」消息内容类型接口（QQ 官方 message_type=104 / nudge）。
 *
 * 官方仅在下发事件里带 nudge 字段，发送接口不支持 msg_type=104，
 * 因此这里提供接收内容的查询与结构化解析：
 *   GET /api/watch/poke?messageId=xxx          单条戳一戳详情
 *   GET /api/watch/poke?conversationId=xxx&limit=20  会话内戳一戳列表
 */

interface PokeItem {
  messageId: string;
  conversationId: string;
  messageType: 104;
  action: string;
  from: string;
  to: string;
  text: string;
  direction: string;
  createdAt: number;
}

function parsePokeText(text: string): { action: string; from: string; to: string } {
  const t = String(text || "").trim();
  // 入库可读文案格式：「<发起者> <动作> <接收者>」，动作默认「戳一戳」
  const m = t.match(/^(.+?)\s+(戳一戳|拍一拍|敲一敲|捏一捏|摸一摸|抱一抱|踹一踹|撅一撅|戳了戳|拍了拍)\s+(.+)$/);
  if (m) return { from: m[1], action: m[2], to: m[3] };
  return { from: "", action: "戳一戳", to: "" };
}

function toPokeItem(row: {
  id: string;
  conversationId: string;
  msgType: string;
  text: string | null;
  direction: string;
  createdAt: number;
}): PokeItem {
  const text = String(row.text || "").trim();
  const { action, from, to } = parsePokeText(text);
  return {
    messageId: row.id,
    conversationId: row.conversationId,
    messageType: 104,
    action,
    from,
    to,
    text,
    direction: row.direction,
    createdAt: row.createdAt,
  };
}

export async function GET(req: Request) {
  try {
    const user = await requireUser(req);
    const url = new URL(req.url);
    const messageId = url.searchParams.get("messageId") || "";
    const conversationId = url.searchParams.get("conversationId") || "";

    if (messageId) {
      const row = await getMessage(user.id, messageId);
      if (!row) throw appError("INVALID_REQUEST", "消息不存在", "");
      if (row.msgType !== "poke") throw appError("INVALID_REQUEST", "该消息不是戳一戳消息", "");
      return ok({ item: toPokeItem(row) });
    }

    if (conversationId) {
      const limit = Math.min(50, Math.max(1, Number(url.searchParams.get("limit")) || 20));
      const rows = await db
        .select()
        .from(messages)
        .where(
          and(
            eq(messages.userId, user.id),
            eq(messages.conversationId, conversationId),
            eq(messages.msgType, "poke"),
          ),
        )
        .orderBy(desc(messages.seq))
        .limit(limit);
      return ok({ items: rows.map(toPokeItem) });
    }

    throw appError("INVALID_REQUEST", "缺少 messageId 或 conversationId", "");
  } catch (e) {
    return fail(e, 404);
  }
}
