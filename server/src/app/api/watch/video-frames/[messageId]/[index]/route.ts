import fs from "node:fs";
import { Readable } from "node:stream";
import { appError } from "@/lib/errors";
import { fail, requireUser } from "@/server/httpUtil";
import { getMessage } from "@/server/repo";
import { processWatchVideoFrames, watchMediaKind } from "@/server/watchMedia";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

/**
 * 手表视频「多帧缩略图」：等间距抽 4 帧横向拼成一张 320x80 的雪碧图。
 * 手表聊天页用它作为视频封面预览，结果按 messageId-index 落盘缓存。
 */
export async function GET(req: Request, { params }: { params: Promise<{ messageId: string; index: string }> }) {
  try {
    const user = await requireUser(req);
    const { messageId, index } = await params;
    const idx = Number(index);
    if (!Number.isInteger(idx) || idx < 0) throw appError("INVALID_REQUEST", "无效的附件序号", "");

    const message = await getMessage(user.id, messageId);
    if (!message) throw appError("INVALID_REQUEST", "消息不存在", "");
    const att = message.attachments[idx];
    if (!att) throw appError("INVALID_REQUEST", "附件不存在", "");
    if (watchMediaKind(att) !== "video") throw appError("INVALID_REQUEST", "该附件不是视频", "");

    const frames = await processWatchVideoFrames(message, idx, att);
    const body = Readable.toWeb(fs.createReadStream(frames.path)) as ReadableStream<Uint8Array>;
    return new Response(body, {
      headers: {
        "Content-Type": frames.contentType,
        "Content-Length": String(fs.statSync(frames.path).size),
        "Cache-Control": "public, max-age=31536000, immutable",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (e) {
    return fail(e, 404);
  }
}
