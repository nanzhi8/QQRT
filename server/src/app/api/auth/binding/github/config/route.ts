/** GitHub OAuth 配置：管理员保存 Client ID/Secret，并获取需登记到 GitHub 的回调地址。 */
import { appError } from "@/lib/errors";
import { ensureSchema } from "@/db/bootstrap";
import { assertSameOrigin, fail, ok, readJson, requireUser } from "@/server/httpUtil";
import {
  getGithubOAuthConfig,
  githubCallbackUrl,
  setGithubOAuthConfig,
} from "@/server/githubOAuth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function requireAdmin(req: Request) {
  const u = await requireUser(req);
  if (u.username !== "admin") throw appError("PERMISSION_DENIED", "仅管理员可配置 GitHub OAuth", "请使用管理员账号");
  return u;
}

/** 所有人可查看配置状态（凭证脱敏），仅用于前端决定是否显示「一键授权」按钮。 */
export async function GET(req: Request) {
  try {
    await ensureSchema();
    await requireUser(req);
    const cfg = await getGithubOAuthConfig();
    const u = await requireUser(req);
    return ok({
      githubOAuth: {
        configured: cfg.configured,
        source: cfg.source,
        // 仅显示 Client ID 前后各 4 位；Secret 永不回显
        clientIdMasked: cfg.clientId
          ? cfg.clientId.slice(0, 4) + "…" + cfg.clientId.slice(-4)
          : "",
        callbackUrl: githubCallbackUrl(req),
      },
      isAdmin: u.username === "admin",
    });
  } catch (e) {
    return fail(e);
  }
}

/** 管理员保存凭证。 */
export async function POST(req: Request) {
  try {
    await ensureSchema();
    assertSameOrigin(req);
    await requireAdmin(req);
    const { clientId, clientSecret } = await readJson<{ clientId?: string; clientSecret?: string }>(req);
    const id = String(clientId || "").trim();
    const sec = String(clientSecret || "").trim();
    if (!id || !sec) {
      throw appError("INVALID_REQUEST", "Client ID 和 Client Secret 都要填写", "两者缺一不可");
    }
    await setGithubOAuthConfig(id, sec);
    return ok({ githubOAuth: { configured: true, source: "admin", callbackUrl: githubCallbackUrl(req) } });
  } catch (e) {
    return fail(e);
  }
}
