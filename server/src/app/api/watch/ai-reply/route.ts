import { ensureSchema } from "@/db/bootstrap";
import { appError } from "@/lib/errors";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { callAI, getAiConfig, hasQuota, recordUsage } from "@/server/ai";
import { getMessage, listMessages } from "@/server/repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 长按消息 → AI 回复（自定义上下文条数）。
 *
 * 取目标消息 + 它之前的最多 N 条（同会话）作为上下文，让 AI 用中文拟一条
 * 「我」可以发送的回复建议。只返回文本，不自动发出——由用户在手表上确认
 * 是否发送（复用现有发送流程）。
 *
 * body: { messageId, contextCount }
 * 返回: { text, contextCount }
 */
export async function POST(req: Request) {
  try {
    await ensureSchema();
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as { messageId?: string; contextCount?: number };
    const messageId = String(body.messageId || "").trim();
    const contextCount = Math.max(1, Math.min(40, Math.floor(Number(body.contextCount) || 5)));
    if (!messageId) throw appError("INVALID_REQUEST", "缺少消息 ID", "");

    const target = await getMessage(user.id, messageId);
    if (!target) throw appError("INVALID_REQUEST", "消息不存在", "");

    // 取目标消息之前的 N 条上下文（升序），再加上目标消息本身
    const before = await listMessages(user.id, target.conversationId, contextCount, target.seq ?? undefined);
    const rows = [...before.rows, target];

    const cfg = await getAiConfig(user.id);
    if (!cfg.enabled) {
      throw appError("INVALID_REQUEST", "请先在网页控制台配置你的 AI（AstrBot 或 OpenAI 兼容接口）", "设置→AI 配置");
    }
    if (!(await hasQuota(cfg, user.id))) {
      throw appError("RATE_LIMIT", "今日 AI 次数已用完", "明天再来或提高额度");
    }

    const who = (m: (typeof rows)[number]) =>
      m.direction === "out" ? "我" : String(m.senderName || "对方");
    const oneLine = (m: (typeof rows)[number]) => {
      const t = String(m.text || "").trim();
      const suffix = m.msgType === "forward" ? "[聊天记录]" : m.msgType !== "text" ? `[${m.msgType}]` : "";
      return `${who(m)}：${t || suffix}`.slice(0, 300);
    };
    const transcript = rows.map(oneLine).join("\n");

    const instruction =
      `下面是一段聊天记录，最后一条是别人刚发来的消息。请以「我」的身份，拟一条自然、简短的中文回复建议（1-3 句，口语化，符合上下文）。只输出回复内容，不要解释、不要引号。\n\n` +
      `聊天记录（最近 ${rows.length} 条）：\n${transcript}`;

    const result = await callAI(cfg, user.id, instruction, `aireply_${messageId}`);
    if (!result.ok || !result.text) {
      throw appError("GATEWAY_ERROR", result.error || "AI 回复失败", "请稍后重试");
    }
    await recordUsage({
      userId: user.id,
      conversationId: target.conversationId,
      scope: target.scope === "group" ? "group" : "c2c",
      ok: true,
      promptChars: instruction.length,
      replyChars: result.text.length,
      latencyMs: result.latencyMs,
    }).catch(() => {});

    return ok({ text: result.text.slice(0, 800), contextCount: rows.length });
  } catch (e) {
    return fail(e);
  }
}
