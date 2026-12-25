import { ensureSchema } from "@/db/bootstrap";
import { getSessionUserFromRequest, isBindOverdue, isBound } from "@/lib/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { asc, ne } from "drizzle-orm";
import { fail, ok } from "@/server/httpUtil";
import { statusPayload } from "@/server/platformManager";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DAY_MS = 24 * 3600 * 1000;

/**
 * 用户列表（仅管理员）。
 * 附带两类绑定情况：
 *  - QQ 机器人：hasBot / connected / botName / appId / lastSyncAt；
 *  - 外部账号（GitHub / QQ 邮箱，强制绑定二选一）：
 *    externalBound / github / qqEmail / bindDeadline / daysLeft / overdue / required。
 * 只返回掩码后的 AppID，绝不返回 AppSecret。
 */
export async function GET(req: Request) {
  try {
    await ensureSchema();
    const admin = await getSessionUserFromRequest(req);
    if (!admin || admin.username !== "admin") return fail(new Error("请先使用管理员账号登录"), 401);
    const rows = await db
      .select({
        id: users.id,
        username: users.username,
        createdAt: users.createdAt,
        github: users.github,
        qqEmail: users.qqEmail,
        bindDeadline: users.bindDeadline,
      })
      .from(users)
      .where(ne(users.username, "admin"))
      .orderBy(asc(users.createdAt));

    const list = [];
    for (const row of rows) {
      let bound = {
        hasBot: false,
        connected: false,
        botName: null as string | null,
        appId: null as string | null,
        lastSyncAt: null as number | null,
      };
      try {
        const st = await statusPayload(row.id);
        bound = {
          hasBot: st.hasCredentials,
          connected: st.connected,
          botName: st.bot?.username ?? null,
          appId: st.appId ?? null,
          lastSyncAt: st.lastSyncAt,
        };
      } catch {
        /* 单个账号状态读取失败不影响列表 */
      }
      const deadline = row.bindDeadline || null;
      list.push({
        ...row,
        ...bound,
        // 外部账号绑定状态：是否已完成 GitHub / QQ 邮箱二选一绑定。
        externalBound: isBound(row as never),
        daysLeft: deadline ? Math.max(0, Math.ceil((deadline - Date.now()) / DAY_MS)) : null,
        overdue: isBindOverdue(row as never),
        // admin 账号不强制绑定（此处已排除 admin，保留字段便于前端统一判断）。
        required: row.username !== "admin",
      });
    }
    return ok({ users: list });
  } catch (e) {
    return fail(e);
  }
}
