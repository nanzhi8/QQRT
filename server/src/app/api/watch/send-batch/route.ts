import { appError } from "@/lib/errors";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { sendText } from "@/server/botManager";
import { parseConversationId } from "@/server/repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 消息连续发送（手表端「连发」）：把同一段文字连续发 N 次。
 * 逐条走统一 sendText 管线（和手动发送完全一致：落库 + QQ 平台发送），
 * 每条之间留小间隔，避免平台频率限制。
 *
 * body: { conversationId, text, count }
 * 返回: { sent, total }
 */
const MAX_COUNT = 30;
const GAP_MS = 400;

export async function POST(req: Request) {
  try {
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      conversationId?: string;
      text?: string;
      count?: number;
    };
    const conversationId = String(body.conversationId || "").trim();
    const text = String(body.text || "").trim();
    const count = Math.max(1, Math.min(MAX_COUNT, Math.floor(Number(body.count) || 1)));

    if (!conversationId) throw appError("INVALID_REQUEST", "缺少会话 ID", "");
    if (!text) throw appError("INVALID_REQUEST", "没有要发送的内容", "");
    const parsed = parseConversationId(conversationId);
    if (!parsed) throw appError("INVALID_REQUEST", "会话 ID 格式不正确", "");

    let sent = 0;
    for (let i = 0; i < count; i++) {
      await sendText(user.id, parsed.scope, parsed.peerId, { text });
      sent++;
      if (i < count - 1) await new Promise((r) => setTimeout(r, GAP_MS));
    }
    return ok({ sent, total: count });
  } catch (e) {
    return fail(e);
  }
}
