import { createSession, isBindOverdue, loginUser } from "@/lib/auth";
import { authRateLimit } from "@/lib/rateLimit";
import { statusPayload } from "@/server/platformManager";
import { fail, ok } from "@/server/httpUtil";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 手表登录：使用网站内部账号换取 session token。
 * POST JSON（system.fetch）与 GET 查询参数（下载通道兜底）均支持。
 */
async function handle(req: Request, username: string | undefined, password: string | undefined) {
  try {
    if (!username || !password) {
      return fail(new Error("请输入用户名和密码"), 400);
    }
    authRateLimit(req, username);
    const user = await loginUser(username, password);
    // 强制绑定：逾期未绑定 GitHub 账号或 QQ 邮箱的账号禁止在手表端登录
    if (isBindOverdue(user)) {
      return fail(
        new Error("绑定限期已过，请先在网页控制台绑定 GitHub 账号或 QQ 邮箱后再登录手表"),
        403,
      );
    }
    const session = await createSession(user.id, "watch-rtos");
    const bot = await statusPayload(user.id).catch(() => null);
    return ok({ token: session.token, userId: user.id, username: user.username, bot });
  } catch (e) {
    return fail(e, 401);
  }
}

export async function POST(req: Request) {
  let username: string | undefined;
  let password: string | undefined;
  const ct = req.headers.get("content-type") || "";
  if (ct.includes("json")) {
    const body = (await req.json().catch(() => ({}))) as { username?: string; password?: string };
    username = body.username;
    password = body.password;
  } else {
    const url = new URL(req.url);
    username = url.searchParams.get("username") ?? undefined;
    password = url.searchParams.get("password") ?? undefined;
  }
  return handle(req, username, password);
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  return handle(req, url.searchParams.get("username") ?? undefined, url.searchParams.get("password") ?? undefined);
}
