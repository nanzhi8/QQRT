import { appError } from "@/lib/errors";
import { fail, ok, readJson, requireUser } from "@/server/httpUtil";
import { parseConversationId } from "@/server/repo";
import { sendTyping } from "@/server/platformManager";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 手表端「正在输入中」提示。
 *
 * QQ 开放平台 input_notify 仅支持 C2C 私聊，群聊会被平台拒绝，
 * 因此仅对私聊会话发送；群聊直接返回 typing=false（不是错误）。
 * 该能力纯提示，失败不影响消息收发，一律返回成功避免手表端报错。
 */
export async function POST(req: Request) {
  try {
    const user = await requireUser(req);
    const b = await readJson<{ conversationId?: string }>(req);
    const parsed = String(b.conversationId || "").trim() ? parseConversationId(String(b.conversationId).trim()) : null;
    if (!parsed || (parsed.scope !== "c2c" && parsed.scope !== "group")) {
      throw appError("INVALID_REQUEST", "无效的会话 ID", "");
    }
    const typing = await sendTyping(user.id, parsed.scope, parsed.peerId);
    return ok({ typing });
  } catch (e) {
    return fail(e);
  }
}
