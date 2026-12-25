import { fail, ok, requireUser } from "@/server/httpUtil";
import { db } from "@/db";
import { conversations, messages } from "@/db/schema";
import { and, desc, eq, inArray, sql } from "drizzle-orm";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * P1 · 聊天记录全文搜索。
 * 手表首页输入关键词后跨会话搜索消息正文（text），服务端按 seq 倒序返回，
 * 并回填会话标题。仅查当前用户自己的数据；关键词做 LIKE 转义，避免 % _ \ 误匹配。
 * - q：关键词（1..40 字符），空则返回空结果。
 * - scope：可选 c2c / group，限定会话类型；@我 筛选在客户端基于 mentions 文本判断。
 * - limit：单页上限（1..60，默认 40）。
 */
export async function GET(req: Request) {
  try {
    const user = await requireUser(req);
    const url = new URL(req.url);
    const q = (url.searchParams.get("q") || "").trim().slice(0, 40);
    if (!q) return ok({ q: "", results: [], hits: 0 });
    const limit = Math.min(Math.max(Number(url.searchParams.get("limit") || 40) || 40, 1), 60);
    const scope = (url.searchParams.get("scope") || "").trim();
    const esc = q.replace(/[\\%_]/g, (m) => "\\" + m);
    const pat = "%" + esc + "%";

    const conds = [
      eq(messages.userId, user.id),
      sql`${messages.text} like ${pat} escape '\\'`,
    ];
    if (scope === "c2c" || scope === "group") conds.push(eq(messages.scope, scope));

    const rows = await db
      .select({
        id: messages.id,
        conversationId: messages.conversationId,
        scope: messages.scope,
        senderName: messages.senderName,
        text: messages.text,
        msgType: messages.msgType,
        direction: messages.direction,
        seq: messages.seq,
        createdAt: messages.createdAt,
      })
      .from(messages)
      .where(and(...conds))
      .orderBy(desc(messages.seq))
      .limit(limit);

    // 回填会话标题（remark 优先）。
    const ids = [...new Set(rows.map((r) => r.conversationId))];
    const titleMap = new Map<string, { title: string; scope: string }>();
    if (ids.length) {
      const cs = await db
        .select({ id: conversations.id, title: conversations.title, remark: conversations.remark, scope: conversations.scope })
        .from(conversations)
        .where(and(eq(conversations.userId, user.id), inArray(conversations.id, ids)));
      for (const c of cs) titleMap.set(c.id, { title: c.remark || c.title || c.id, scope: c.scope });
    }

    const results = rows.map((r) => {
      const c = titleMap.get(r.conversationId);
      const raw = String(r.text || "");
      // 命中片段：关键词前后各截一段，避免整段长文本挤满小屏。
      const ci = raw.toLowerCase().indexOf(q.toLowerCase());
      const from = Math.max(0, ci - 12);
      const snippet = (ci >= 0 ? raw.slice(from, ci + q.length + 18) : raw.slice(0, 40));
      return {
        id: r.id,
        conversationId: r.conversationId,
        scope: r.scope || (c && c.scope) || "c2c",
        title: (c && c.title) || r.conversationId,
        senderName: r.senderName || "",
        text: raw,
        snippet: (from > 0 ? "…" : "") + snippet + (ci + q.length + 18 < raw.length ? "…" : ""),
        msgType: r.msgType || "text",
        direction: r.direction || "in",
        seq: r.seq,
        createdAt: r.createdAt,
        mention: raw.indexOf("@") >= 0,
      };
    });
    return ok({ q, results, hits: results.length });
  } catch (e) {
    // 兜底不能用 401——手表把 401 当登录失效会踢回登录页。
    return fail(e);
  }
}
