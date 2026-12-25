import { count, eq } from "drizzle-orm";
import { db } from "@/db";
import { contacts, conversations, messages } from "@/db/schema";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { statusPayload } from "@/server/platformManager";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 手表端「机器人信息页」数据源：大头像 + 名称 / ID / 状态 / 统计字段列表。
 * 手动刷新时前端重新请求本接口，所有字段实时从连接状态与本地库读取。
 */
export async function GET(req: Request) {
  try {
    const user = await requireUser(req);
    const st = await statusPayload(user.id).catch(() => null);
    const bot = st?.bot || null;
    const botId = String(bot?.id || user.id || "");
    const connected = !!st?.connected;
    const statusText = !st?.hasCredentials && !connected
      ? "未配置"
      : connected
        ? "在线 · 已连接"
        : st?.status === "connecting"
          ? "连接中"
          : "离线 · 未连接";

    const [msgStat, convRows, friendStat] = await Promise.all([
      db.select({ n: count() }).from(messages).where(eq(messages.userId, user.id)),
      db.select({ scope: conversations.scope }).from(conversations).where(eq(conversations.userId, user.id)),
      db.select({ n: count() }).from(contacts).where(eq(contacts.userId, user.id)),
    ]);

    let groups = 0;
    let dms = 0;
    for (const c of convRows) {
      if (c.scope === "group") groups++;
      else dms++;
    }

    return ok({
      id: botId,
      userId: user.id,
      name: String(bot?.username || user.username || "QQ 机器人").slice(0, 24),
      hasAvatar: !!bot?.avatar,
      avatar: bot?.avatar ? "/api/watch/avatar?o=" + encodeURIComponent(botId || user.id) + "&k=self" : "",
      status: String(st?.status || "disconnected"),
      statusText,
      connected,
      hasCredentials: !!st?.hasCredentials,
      receive: st?.receive !== false,
      syncing: !!st?.syncing,
      appId: st?.appId || null,
      lastSyncAt: Number(st?.lastSyncAt || 0) || null,
      lastError: st?.lastError ? String(st.lastError).slice(0, 120) : null,
      serverAt: Date.now(),
      groups,
      dms,
      contacts: Number(friendStat[0]?.n ?? 0),
      messages: Number(msgStat[0]?.n ?? 0),
    });
  } catch (e) {
    return fail(e);
  }
}
