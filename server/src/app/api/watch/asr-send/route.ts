import { transcribeAudio } from "@/server/asr";
import { sendMedia, sendText } from "@/server/platformManager";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { outPathFor } from "@/server/media";
import { parseConversationId, type Scope } from "@/server/repo";
import { watchMessageJson } from "@/server/watch";
import type { MessageRow } from "@/db/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

/**
 * 一步完成「语音 → 文字 → 发到 QQ 会话」。
 *
 * 输入 localId 来自 /api/watch/upload。默认只发识别后的文字消息；
 * includeVoice=true 时会先发原始语音，再发文字（适合想同时保留语音的场景）。
 */
export async function POST(req: Request) {
  try {
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      conversationId?: string;
      localId?: string;
      fileName?: string;
      contentType?: string;
      replyTo?: string | null;
      includeVoice?: boolean;
    };

    const conversationId = String(body.conversationId || "").trim();
    const localId = String(body.localId || "").trim();
    if (!conversationId) return fail(new Error("缺少会话 ID"), 400);
    if (!localId) return fail(new Error("缺少上传文件 ID"), 400);
    const parsed = parseConversationId(conversationId);
    if (!parsed) return fail(new Error("会话 ID 无效"), 400);
    const localPath = outPathFor(localId);
    if (!localPath) return fail(new Error("上传文件不存在或已过期"), 400);

    const asr = await transcribeAudio(localPath, {
      fileName: body.fileName || localId,
      contentType: body.contentType,
    });

    if (body.includeVoice) {
      await sendMedia(user.id, parsed.scope as Scope, parsed.peerId, {
        localPath,
        localId,
        fileName: body.fileName || localId,
        contentType: body.contentType || "application/octet-stream",
        kind: "voice",
        replyTo: body.replyTo ?? null,
      });
    }

    const message = await sendText(user.id, parsed.scope as Scope, parsed.peerId, {
      text: asr.text,
      replyTo: body.replyTo ?? null,
      mentions: [],
    });

    return ok({
      text: asr.text,
      provider: asr.provider,
      engine: asr.engine ?? null,
      durationMs: asr.durationMs,
      message: watchMessageJson(message as unknown as MessageRow),
    });
  } catch (e) {
    return fail(e);
  }
}
