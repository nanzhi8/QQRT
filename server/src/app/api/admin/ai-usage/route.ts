/** 管理员：全平台 AstrBot AI 用量统计（每人每日 / 汇总）。 */
import { ensureSchema } from "@/db/bootstrap";
import { getSessionUserFromRequest } from "@/lib/auth";
import { db } from "@/db";
import { aiUsage, users } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";
import { fail, ok } from "@/server/httpUtil";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DAY_MS = 24 * 3600 * 1000;

export async function GET(req: Request) {
  try {
    await ensureSchema();
    const admin = await getSessionUserFromRequest(req);
    if (!admin || admin.username !== "admin") return fail(new Error("请先使用管理员账号登录"), 401);

    const url = new URL(req.url);
    const days = Math.min(30, Math.max(1, Number(url.searchParams.get("days")) || 7));
    const since = Date.now() - days * DAY_MS;

    // 汇总
    const [summary] = await db
      .select({
        calls: sql<number>`count(*)::int`,
        okCalls: sql<number>`coalesce(sum(case when ${aiUsage.ok} = 1 then 1 else 0 end),0)::int`,
        promptChars: sql<number>`coalesce(sum(${aiUsage.promptChars}),0)::int`,
        replyChars: sql<number>`coalesce(sum(${aiUsage.replyChars}),0)::int`,
        avgLatency: sql<number>`coalesce(avg(${aiUsage.latencyMs}),0)::int`,
      })
      .from(aiUsage)
      .where(sql`${aiUsage.createdAt} >= ${since}`);

    // 每个用户用量（近 N 天）
    const perUser = await db
      .select({
        userId: aiUsage.userId,
        username: users.username,
        calls: sql<number>`count(*)::int`,
        okCalls: sql<number>`coalesce(sum(case when ${aiUsage.ok} = 1 then 1 else 0 end),0)::int`,
        replyChars: sql<number>`coalesce(sum(${aiUsage.replyChars}),0)::int`,
        lastAt: sql<number>`max(${aiUsage.createdAt})::bigint`,
      })
      .from(aiUsage)
      .leftJoin(users, eq(aiUsage.userId, users.id))
      .where(sql`${aiUsage.createdAt} >= ${since}`)
      .groupBy(aiUsage.userId, users.username)
      .orderBy(desc(sql`count(*)`));

    // 今日用量
    const dayStart = new Date();
    dayStart.setHours(0, 0, 0, 0);
    const [today] = await db
      .select({ calls: sql<number>`count(*)::int` })
      .from(aiUsage)
      .where(sql`${aiUsage.createdAt} >= ${dayStart.getTime()}`);

    // 最近失败记录
    const recentErrors = await db
      .select({
        userId: aiUsage.userId,
        username: users.username,
        error: aiUsage.error,
        createdAt: aiUsage.createdAt,
      })
      .from(aiUsage)
      .leftJoin(users, eq(aiUsage.userId, users.id))
      .where(sql`${aiUsage.ok} = 0`)
      .orderBy(desc(aiUsage.createdAt))
      .limit(20);

    return ok({
      days,
      summary: summary ?? { calls: 0, okCalls: 0, promptChars: 0, replyChars: 0, avgLatency: 0 },
      todayCalls: today?.calls ?? 0,
      perUser,
      recentErrors,
    });
  } catch (e) {
    return fail(e);
  }
}
