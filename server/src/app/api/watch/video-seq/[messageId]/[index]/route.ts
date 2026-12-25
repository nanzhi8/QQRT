import { appError } from "@/lib/errors";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { getMessage } from "@/server/repo";
import { isAnimatedAtt, processWatchVideoSeq, watchMediaKind } from "@/server/watchMedia";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

/**
 * 手表视频「逐帧序列」清单：从整段视频等间隔抽取多帧独立图片，返回帧数与建议播放间隔。
 * 手表端拿到清单后按 0..count-1 逐帧请求 video-frame 接口，形成逐帧播放动画。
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
    if (watchMediaKind(att) !== "video" && !isAnimatedAtt(att)) throw appError("INVALID_REQUEST", "该附件不支持逐帧播放", "");

    const seq = await processWatchVideoSeq(message, idx, att);
    return ok({ seq });
  } catch (e) {
    return fail(e, 404);
  }
}
