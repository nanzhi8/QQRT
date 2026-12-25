import { createHash, timingSafeEqual } from "node:crypto";
import { decryptSecret } from "@/lib/secret";
import { ensureSchema } from "@/db/bootstrap";
import { getSetting } from "@/server/repo";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { fail, ok, readJson } from "@/server/httpUtil";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const KEY = "astrbot_credential";

/**
 * 网关专用：按 userId 取该账号的 AstrBot 凭据（明文，仅内网 + 共享密钥）。
 * 鉴权：请求头 X-Gateway-Key 的 SHA-256 与环境变量 ASTRBOT_GATEWAY_KEY 的 SHA-256 常量时间比较。
 */
function authorized(key: string | null): boolean {
  const expected = process.env.ASTRBOT_GATEWAY_KEY;
  if (!expected || !key) return false;
  const a = createHash("sha256").update(key).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  try {
    if (!authorized(req.headers.get("x-gateway-key"))) return fail(new Error("未授权"), 401);
    await ensureSchema();
    const { userId } = await readJson<{ userId?: string }>(req);
    if (!userId) return fail(new Error("缺少 userId"), 400);
    const rows = await db.select({ id: users.id, username: users.username }).from(users).where(eq(users.id, userId)).limit(1);
    const user = rows[0];
    if (!user) return fail(new Error("用户不存在"), 404);
    const raw = await getSetting(userId, KEY);
    if (!raw) return fail(new Error("该账号尚未配置 AstrBot 凭据"), 404);
    const cred = JSON.parse(decryptSecret(raw)) as { username?: string; password?: string };
    return ok({ userId, username: cred.username || user.username, password: cred.password || "" });
  } catch (e) {
    return fail(e);
  }
}
