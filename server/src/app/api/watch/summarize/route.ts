import { ensureSchema } from "@/db/bootstrap";
import { appError } from "@/lib/errors";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { callAI, getAiConfig, hasQuota, recordUsage } from "@/server/ai";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * AI 总结前 N 条消息（手表端「AI总结」）。
 * 复用用户自己的 AstrBot 配置与配额，不额外接第三方付费模型。
 *
 * body: { items: [{sender?, text}], question? }
 * 返回: { text }  —— 中文要点总结
 */
interface SummaryItem {
  sender?: string;
  text?: string;
}

export async function POST(req: Request) {
  try {
    await ensureSchema();
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as { items?: SummaryItem[]; question?: string };
    const raw = Array.isArray(body.items) ? body.items : [];
    const items = raw
      .slice(0, 40)
      .map((it) => ({ sender: String(it?.sender || "").slice(0, 24), text: String(it?.text || "").slice(0, 500) }))
      .filter((it) => it.text.trim());

    if (!items.length) throw appError("INVALID_REQUEST", "没有可总结的消息", "");

    const cfg = await getAiConfig(user.id);
    if (!cfg.enabled) {
      throw appError("INVALID_REQUEST", "请先在网页控制台配置你的 AI（AstrBot 或 OpenAI 兼容接口）", "设置→AI 配置");
    }
    if (!(await hasQuota(cfg, user.id))) {
      throw appError("RATE_LIMIT", "今日 AI 次数已用完", "明天再来或提高额度");
    }

    const transcript = items
      .map((it, i) => `${i + 1}. ${it.sender ? it.sender + "：" : ""}${it.text}`)
      .join("\n");
    const question = String(body.question || "").trim();
    const instruction = question
      ? `下面是一段聊天记录。请重点围绕这个问题总结：${question}\n\n聊天记录：\n${transcript}\n\n请用中文，简洁列要点。`
      : `下面是一段聊天记录。请用中文简洁总结要点（最多 8 条），保留关键的人名、时间、结论和待办。\n\n聊天记录：\n${transcript}`;

    const result = await callAI(cfg, user.id, instruction, `summary_${Date.now()}`);
    if (!result.ok || !result.text) {
      throw appError("GATEWAY_ERROR", result.error || "AI 总结失败", "请稍后重试");
    }
    await recordUsage({
      userId: user.id,
      conversationId: "watch:summary",
      scope: "c2c",
      ok: true,
      promptChars: instruction.length,
      replyChars: result.text.length,
      latencyMs: result.latencyMs,
    }).catch(() => {});

    return ok({ text: result.text.slice(0, 1500), count: items.length });
  } catch (e) {
    return fail(e);
  }
}
