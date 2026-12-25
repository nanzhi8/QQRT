import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { ensureSchema } from "@/db/bootstrap";
import { users } from "@/db/schema";
import { isBindOverdue, isBound } from "@/lib/auth";
import { appError } from "@/lib/errors";
import { assertSameOrigin, fail, ok, readJson, requireUser } from "@/server/httpUtil";
import { clearCode, verifyCode } from "@/server/bindCode";
import { normalizeQqEmail } from "@/server/mailer";
import { isGithubVerified } from "@/server/githubOAuth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DAY_MS = 24 * 3600 * 1000;

function statusOf(user: {
  username: string;
  github: string | null;
  qqEmail: string | null;
  bindDeadline: number | null;
}) {
  const bound = isBound(user as never);
  const deadline = user.bindDeadline || null;
  const daysLeft = deadline ? Math.max(0, Math.ceil((deadline - Date.now()) / DAY_MS)) : null;
  return {
    bound,
    github: user.github || "",
    qqEmail: user.qqEmail || "",
    deadline,
    daysLeft,
    overdue: isBindOverdue(user as never),
    // admin 不强制
    required: user.username !== "admin",
  };
}

/** 查询当前账号的强制绑定状态。 */
export async function GET(req: Request) {
  try {
    await ensureSchema();
    const u = await requireUser(req);
    const rows = await db
      .select({ username: users.username, github: users.github, qqEmail: users.qqEmail, bindDeadline: users.bindDeadline })
      .from(users)
      .where(eq(users.id, u.id))
      .limit(1);
    if (!rows[0]) throw appError("AUTH_ERROR", "账号不存在", "请重新登录");
    return ok({ binding: statusOf(rows[0]) });
  } catch (e) {
    return fail(e);
  }
}

/**
 * 绑定邮箱（需验证码）。支持任意合法邮箱。
 *
 * GitHub 绑定不再走本接口「填用户名」——那可以被随便填一个公开账号冒充。
 * GitHub 必须经过 /api/auth/binding/github/start 的官方 OAuth 授权，
 * 回调会真实写库；若仍从本接口传 github，必须是刚完成 OAuth 的账号才放行。
 */
export async function POST(req: Request) {
  try {
    await ensureSchema();
    assertSameOrigin(req);
    const u = await requireUser(req);
    const { github, qqEmail, code } = await readJson<{ github?: string; qqEmail?: string; code?: string }>(req);
    const gh = String(github || "").trim();
    const mailRaw = String(qqEmail || "");
    const mail = normalizeQqEmail(mailRaw);
    const codeStr = String(code || "").trim();

    // 原始填了邮箱但归一化后为空 = 格式非法，必须明确报错，不能当成"没填"跳过。
    if (mailRaw.trim() && !mail) {
      throw appError("INVALID_REQUEST", "邮箱格式不正确", "请填写正确的邮箱地址（如 name@example.com，全角＠已自动转半角）");
    }
    if (!gh && !mail) {
      throw appError("INVALID_REQUEST", "请绑定 GitHub 账号或 QQ 邮箱", "二者至少完成一项真实验证");
    }

    if (gh) {
      // 必须是一次真实完成的 OAuth 授权（回调时打标），否则拒绝「手填冒充」。
      if (!(await isGithubVerified(u.id, gh))) {
        throw appError(
          "PERMISSION_DENIED",
          "GitHub 账号必须通过官方授权绑定",
          "请点击「用 GitHub 授权绑定」按钮，在 github.com 登录后自动完成",
        );
      }
    }
    if (mail) {
      const vr = await verifyCode(u.id, mail, codeStr);
      if (!vr.ok) throw appError("INVALID_REQUEST", vr.reason || "验证码校验失败", "请先发送验证码并正确填写");
    }

    // 只更新本次实际完成的绑定项：gh 为空时绝不动 github 字段，
    // 避免「只绑邮箱」把 OAuth 已绑定的 GitHub 清空。
    const setFields: Record<string, unknown> = {
      bindDeadline: sql`(COALESCE(${users.bindDeadline}, (EXTRACT(EPOCH FROM now()) * 1000)::bigint + ${3650 * DAY_MS}))`,
    };
    if (gh) setFields.github = gh;
    if (mail) setFields.qqEmail = mail;
    await db.update(users).set(setFields).where(eq(users.id, u.id));
    if (mail) await clearCode(u.id, mail);

    const fresh = await db
      .select({ username: users.username, github: users.github, qqEmail: users.qqEmail, bindDeadline: users.bindDeadline })
      .from(users)
      .where(eq(users.id, u.id))
      .limit(1);
    return ok({ binding: statusOf(fresh[0] || { username: u.username, github: gh || null, qqEmail: mail || null, bindDeadline: u.bindDeadline }) });
  } catch (e) {
    return fail(e);
  }
}
