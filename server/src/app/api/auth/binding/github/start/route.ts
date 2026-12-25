/** 发起 GitHub OAuth 授权：校验登录态后，302 跳转到 github.com 让用户亲自登录授权。 */
import { appError } from "@/lib/errors";
import { ensureSchema } from "@/db/bootstrap";
import { fail, requireUser } from "@/server/httpUtil";
import {
  createOAuthState,
  getGithubOAuthConfig,
  githubAuthorizeUrl,
  githubCallbackUrl,
} from "@/server/githubOAuth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    await ensureSchema();
    const user = await requireUser(req);
    const cfg = await getGithubOAuthConfig();
    if (!cfg.configured) {
      throw appError(
        "INVALID_REQUEST",
        "GitHub OAuth 尚未配置",
        "请联系管理员在控制台绑定卡片填写 Client ID 与 Client Secret",
      );
    }
    const sp = new URL(req.url).searchParams;
    const sharecode = sp.get("sharecode") || "";
    const state = await createOAuthState(user.id, sharecode);
    const authorize = githubAuthorizeUrl(cfg.clientId, githubCallbackUrl(req), state);
    return Response.redirect(authorize, 302);
  } catch (e) {
    return fail(e);
  }
}
