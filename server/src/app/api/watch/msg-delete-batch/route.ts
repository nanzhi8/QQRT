import { fail, ok, requireUser } from "@/server/httpUtil";
import { removeInboundCache, removeOutboundMedia } from "@/server/media";
import { deleteMessageById, refreshConversationPreview } from "@/server/repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_IDS = 100;

/**
 * 手表多选删除：一次请求删除多条本地消息（含对应媒体缓存）。
 * 与单条 msg-delete 逻辑一致，逐条处理、单条失败不影响其它。
 * body: { messageIds: string[] }
 * 返回: { deleted, total, failed }
 */
export async function POST(req: Request) {
  try {
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as { messageIds?: string[] };
    const ids = Array.isArray(body.messageIds)
      ? Array.from(new Set(body.messageIds.map(String).filter(Boolean))).slice(0, MAX_IDS)
      : [];
    if (!ids.length) return fail(new Error("缺少消息 ID"), 400);

    const touchedConversations = new Set<string>();
    let deleted = 0;
    for (const messageId of ids) {
      try {
        const row = await deleteMessageById(user.id, messageId);
        if (!row) continue;
        if (row.direction === "out") {
          for (const att of row.attachments as Array<{ localId?: string }>) {
            if (att.localId) removeOutboundMedia(att.localId);
          }
        } else {
          for (let index = 0; index < (row.attachments as unknown[]).length; index += 1) {
            removeInboundCache(row.id, index);
          }
        }
        touchedConversations.add(row.conversationId);
        deleted += 1;
      } catch {
        // 单条删除失败不影响其它消息
      }
    }
    for (const cid of touchedConversations) {
      await refreshConversationPreview(user.id, cid).catch(() => {});
    }
    return ok({ ok: true, deleted, total: ids.length, failed: ids.length - deleted });
  } catch (e) {
    return fail(e);
  }
}
