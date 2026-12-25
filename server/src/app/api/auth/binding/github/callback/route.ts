/**
 * GitHub OAuth 回调：用 code 真实换取 access_token，读回真实账号后写入 users.github。
 *
 * 这是「真实验证」的核心：code 由 GitHub 在用户亲自登录后签发，服务端无法伪造，
 * 也无法通过填写表单绕过。state 里携带发起时的 userId（非 cookie），因此即使
 * 跨站重定向丢失登录态，也能把绑定准确写回发起授权的那个账号。
 */
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { ensureSchema } from "@/db/bootstrap";
import { users } from "@/db/schema";
import { publicOriginOf } from "@/server/httpUtil";
import {
  consumeOAuthState,
  exchangeGithubCode,
  fetchGithubLogin,
  getGithubOAuthConfig,
  githubCallbackUrl,
  markGithubVerified,
} from "@/server/githubOAuth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DAY_MS = 24 * 3600 * 1000;

/** 跳回控制台，把结果通过 URL 参数交给前端展示（不在这里渲染 HTML，保持页面自包含）。 */
function redirectHome(req: Request, params: Record<string, string>): Response {
  const base = publicOriginOf(req) || new URL(req.url).origin;
  const u = new URL("/", base);
  for (const [k, v] of Object.entries(params)) if (v) u.searchParams.set(k, v);
  return Response.redirect(u.toString(), 302);
}

export async function GET(req: Request) {
  try {
    await ensureSchema();
    const sp = new URL(req.url).searchParams;
    const code = sp.get("code") || "";
    const state = sp.get("state") || "";
    const oauthError = sp.get("error") || "";
    const sharecode = sp.get("sharecode") || "";

    // 先消费 state（一次性），拿到发起用户与 sharecode
    const saved = await consumeOAuthState(state);
    const back = (extra: Record<string, string>) => redirectHome(req, { sharecode, ...extra });

    if (oauthError || !code) {
      return back({ bindGithubErr: oauthError ? `GitHub 授权被拒绝：${oauthError}` : "授权回调缺少 code" });
    }
    if (!saved) {
      return back({ bindGithubErr: "授权状态已失效或超时，请重新发起授权" });
    }

    const cfg = await getGithubOAuthConfig();
    if (!cfg.configured) {
      return back({ sharecode: saved.sharecode, bindGithubErr: "GitHub OAuth 尚未配置" });
    }

    const token = await exchangeGithubCode(code, cfg.clientId, cfg.clientSecret, githubCallbackUrl(req));
    const gh = await fetchGithubLogin(token);

    await db
      .update(users)
      .set({
        github: gh.login,
        bindDeadline: sql`(COALESCE(${users.bindDeadline}, (EXTRACT(EPOCH FROM now()) * 1000)::bigint + ${3650 * DAY_MS}))`,
      })
      .where(eq(users.id, saved.userId));
    await markGithubVerified(saved.userId, gh.login);

    return back({ sharecode: saved.sharecode, bindGithubOk: gh.login });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "授权失败，请重试";
    const sp = new URL(req.url).searchParams;
    return redirectHome(req, { sharecode: sp.get("sharecode") || "", bindGithubErr: msg });
  }
}
