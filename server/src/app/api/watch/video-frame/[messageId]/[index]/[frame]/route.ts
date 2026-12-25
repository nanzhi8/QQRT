import fs from "node:fs";
import { Readable } from "node:stream";
import { appError } from "@/lib/errors";
import { fail, requireUser } from "@/server/httpUtil";
import { getMessage } from "@/server/repo";
import { isAnimatedAtt, processWatchVideoSeq, watchMediaKind, watchVideoSeqFramePath } from "@/server/watchMedia";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

/**
 * 手表视频逐帧序列中的单帧 JPEG（frame 从 0 开始）。
 * 首次请求会触发整段抽帧落盘，之后命中缓存。
 */
export async function GET(req: Request, { params }: { params: Promise<{ messageId: string; index: string; frame: string }> }) {
  try {
    const user = await requireUser(req);
    const { messageId, index, frame } = await params;
    const idx = Number(index);
    const fi = Number(frame);
    if (!Number.isInteger(idx) || idx < 0) throw appError("INVALID_REQUEST", "无效的附件序号", "");
    if (!Number.isInteger(fi) || fi < 0) throw appError("INVALID_REQUEST", "无效的帧序号", "");

    const message = await getMessage(user.id, messageId);
    if (!message) throw appError("INVALID_REQUEST", "消息不存在", "");
    const att = message.attachments[idx];
    if (!att) throw appError("INVALID_REQUEST", "附件不存在", "");
    if (watchMediaKind(att) !== "video" && !isAnimatedAtt(att)) throw appError("INVALID_REQUEST", "该附件不支持逐帧播放", "");

    const seq = await processWatchVideoSeq(message, idx, att);
    if (fi >= seq.count) throw appError("INVALID_REQUEST", "帧序号越界", "");
    const framePath = watchVideoSeqFramePath(message, idx, fi);
    const body = Readable.toWeb(fs.createReadStream(framePath)) as ReadableStream<Uint8Array>;
    return new Response(body, {
      headers: {
        "Content-Type": "image/jpeg",
        "Content-Length": String(fs.statSync(framePath).size),
        "Cache-Control": "public, max-age=31536000, immutable",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (e) {
    return fail(e, 404);
  }
}
