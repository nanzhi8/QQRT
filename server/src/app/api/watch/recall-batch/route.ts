import { recallMessage } from "@/server/platformManager";
import { recallGroupMessage } from "@/server/qqGroup";
import { db } from "@/db";
import { messages } from "@/db/schema";
import { and, eq, inArray } from "drizzle-orm";
import { fail, ok, requireUser } from "@/server/httpUtil";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_IDS = 100;

/**
 * 手表多选撤回：一次请求撤回多条消息。
 * 与单条 recall 判断一致：
 *  - 群聊里别人发的消息：走 DELETE 群消息接口（需管理员 / 2 分钟内）
 *  - 其余（自己发的 / 机器人发的）：走平台 recall
 * 逐条处理、单条失败不影响其它，返回成功/失败明细。
 * body: { messageIds: string[] }
 * 返回: { recalled, failed, total, failedIds }
 */
export async function POST(req: Request) {
  try {
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as { messageIds?: string[] };
    const ids = Array.isArray(body.messageIds)
      ? Array.from(new Set(body.messageIds.map(String).filter(Boolean))).slice(0, MAX_IDS)
      : [];
    if (!ids.length) return fail(new Error("缺少消息 ID"), 400);

    const rows = await db
      .select()
      .from(messages)
      .where(and(eq(messages.userId, user.id), inArray(messages.id, ids)));
    const byId = new Map(rows.map((r) => [r.id, r]));

    let recalled = 0;
    const failedIds: string[] = [];
    for (const messageId of ids) {
      try {
        const row = byId.get(messageId);
        if (!row) {
          failedIds.push(messageId);
          continue;
        }
        if (row.scope === "group" && row.direction === "in" && row.qqMessageId) {
          await recallGroupMessage(user.id, row.peerId, row.qqMessageId);
          await db.update(messages).set({ status: "recalled" }).where(eq(messages.id, messageId));
        } else {
          await recallMessage(user.id, messageId);
        }
        recalled += 1;
      } catch {
        failedIds.push(messageId);
      }
    }
    return ok({ ok: true, recalled, failed: failedIds.length, total: ids.length, failedIds });
  } catch (e) {
    return fail(e);
  }
}
