/**
 * GitHub OAuth 真实身份核验。
 *
 * 为什么不用「账号 + 密码」：GitHub 早已禁止第三方用用户名密码调用 API，
 * 因此密码校验在服务端无法真实完成（只能假装）。OAuth Web Flow 是官方
 * 唯一正确的做法——用户在 github.com 亲自登录授权，服务端拿 code 换 token，
 * 再用 token 读回真实账号。整个过程无法被填表人伪造。
 *
 * 凭证来源优先级：环境变量 QQRT_GITHUB_CLIENT_ID / QQRT_GITHUB_CLIENT_SECRET
 *                > 管理员在控制台配置（存 settings 表 SYSTEM_USER_ID）。
 * 回调地址：{publicOrigin}/api/auth/binding/github/callback
 */
import crypto from "node:crypto";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { ensureSchema } from "@/db/bootstrap";
import { settings } from "@/db/schema";
import { publicOriginOf } from "@/server/httpUtil";

const SYSTEM_USER_ID = "__github_oauth__";
const KEY_CLIENT_ID = "gh_client_id";
const KEY_CLIENT_SECRET = "gh_client_secret";
const STATE_PREFIX = "gh_state_";
const VERIFY_PREFIX = "gh_verified_";
const STATE_TTL_MS = 10 * 60 * 1000;

export interface GithubOAuthConfig {
  clientId: string;
  clientSecret: string;
  configured: boolean;
  source: "env" | "admin" | "";
}

let settingsReady: Promise<void> | null = null;
function ready(): Promise<void> {
  if (!settingsReady) settingsReady = ensureSchema();
  return settingsReady;
}

/** 读取 OAuth 配置（环境变量优先，其次管理员界面配置）。 */
export async function getGithubOAuthConfig(): Promise<GithubOAuthConfig> {
  const envId = (process.env.QQRT_GITHUB_CLIENT_ID || "").trim();
  const envSecret = (process.env.QQRT_GITHUB_CLIENT_SECRET || "").trim();
  let clientId = envId;
  let clientSecret = envSecret;
  let source: "env" | "admin" | "" = envId && envSecret ? "env" : "";

  if (!clientId || !clientSecret) {
    await ready();
    const rows = await db.select().from(settings).where(eq(settings.userId, SYSTEM_USER_ID)).limit(300);
    const map = new Map(rows.map((r) => [r.key, r.value]));
    if (!clientId) clientId = (map.get(KEY_CLIENT_ID) || "").trim();
    if (!clientSecret) clientSecret = (map.get(KEY_CLIENT_SECRET) || "").trim();
    if (!source && clientId && clientSecret) source = "admin";
  }
  return { clientId, clientSecret, configured: !!(clientId && clientSecret), source };
}

/** 管理员保存 / 清空凭证。 */
export async function setGithubOAuthConfig(clientId: string, clientSecret: string): Promise<void> {
  await ready();
  const id = String(clientId || "").trim();
  const sec = String(clientSecret || "").trim();
  const rows = [
    { userId: SYSTEM_USER_ID, key: KEY_CLIENT_ID, value: id },
    { userId: SYSTEM_USER_ID, key: KEY_CLIENT_SECRET, value: sec },
  ];
  for (const row of rows) {
    await db
      .insert(settings)
      .values(row)
      .onConflictDoUpdate({ target: [settings.userId, settings.key], set: { value: row.value } });
  }
}

/** 对外回调地址（需与 GitHub OAuth App 里登记的 Authorization callback URL 完全一致）。 */
export function githubCallbackUrl(req: Request): string {
  const origin = publicOriginOf(req) || new URL(req.url).origin;
  return origin.replace(/\/+$/, "") + "/api/auth/binding/github/callback";
}

/** 生成授权跳转 URL。 */
export function githubAuthorizeUrl(clientId: string, callbackUrl: string, state: string): string {
  const u = new URL("https://github.com/login/oauth/authorize");
  u.searchParams.set("client_id", clientId);
  u.searchParams.set("redirect_uri", callbackUrl);
  u.searchParams.set("scope", "read:user");
  u.searchParams.set("state", state);
  return u.toString();
}

interface StatePayload {
  userId: string;
  sharecode: string;
  expiresAt: number;
}

/** 生成并保存一次性 state（绑定当前登录用户，防 CSRF / 防串号）。 */
export async function createOAuthState(userId: string, sharecode: string): Promise<string> {
  await ready();
  const state = crypto.randomBytes(24).toString("base64url");
  const payload: StatePayload = { userId, sharecode: sharecode || "", expiresAt: Date.now() + STATE_TTL_MS };
  await db
    .insert(settings)
    .values({ userId: SYSTEM_USER_ID, key: STATE_PREFIX + state, value: JSON.stringify(payload) })
    .onConflictDoUpdate({ target: [settings.userId, settings.key], set: { value: JSON.stringify(payload) } });
  return state;
}

/** 校验并消费 state（一次性；过期或不存在返回 null）。 */
export async function consumeOAuthState(state: string): Promise<StatePayload | null> {
  if (!state || state.length > 120) return null;
  await ready();
  const key = STATE_PREFIX + state;
  const rows = await db.select().from(settings).where(eq(settings.userId, SYSTEM_USER_ID)).limit(300);
  const row = rows.find((r) => r.key === key);
  if (!row) return null;
  await db.delete(settings).where(and(eq(settings.userId, SYSTEM_USER_ID), eq(settings.key, key)));
  try {
    const p = JSON.parse(row.value) as StatePayload;
    if (!p.userId || p.expiresAt < Date.now()) return null;
    return p;
  } catch {
    return null;
  }
}

/** 标记某用户已在本机完成 GitHub OAuth 核验（用于校验绑定接口）。 */
export async function markGithubVerified(userId: string, login: string): Promise<void> {
  await ready();
  await db
    .insert(settings)
    .values({
      userId: SYSTEM_USER_ID,
      key: VERIFY_PREFIX + userId,
      value: JSON.stringify({ login, at: Date.now() }),
    })
    .onConflictDoUpdate({ target: [settings.userId, settings.key], set: { value: JSON.stringify({ login, at: Date.now() }) } });
}

/** 校验 github 字段是否来自一次真实的 OAuth 授权（10 分钟内）。 */
export async function isGithubVerified(userId: string, login: string): Promise<boolean> {
  await ready();
  const rows = await db.select().from(settings).where(eq(settings.userId, SYSTEM_USER_ID)).limit(300);
  const row = rows.find((r) => r.key === VERIFY_PREFIX + userId);
  if (!row) return false;
  try {
    const p = JSON.parse(row.value) as { login?: string; at?: number };
    return p.login?.toLowerCase() === String(login || "").toLowerCase() && !!p.at && Date.now() - p.at < STATE_TTL_MS;
  } catch {
    return false;
  }
}

/** 用 authorization code 换 access_token（真实 POST GitHub）。 */
export async function exchangeGithubCode(
  code: string,
  clientId: string,
  clientSecret: string,
  callbackUrl: string,
): Promise<string> {
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "User-Agent": "qqrt-binding-verify",
    },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      redirect_uri: callbackUrl,
    }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    signal: (AbortSignal as any).timeout(15000),
  } as RequestInit);
  const text = await res.text().catch(() => "");
  let data: { access_token?: string; token_type?: string; scope?: string; error?: string; error_description?: string } = {};
  try {
    data = JSON.parse(text);
  } catch {
    // GitHub 偶发返回 form-urlencoded，兜底解析
    const params = new URLSearchParams(text);
    data = {
      access_token: params.get("access_token") || undefined,
      scope: params.get("scope") || undefined,
      error: params.get("error") || undefined,
      error_description: params.get("error_description") || undefined,
    };
  }
  if (data.error || !data.access_token) {
    throw new Error(`GitHub 授权失败：${data.error_description || data.error || "未取得 access_token"}`);
  }
  return data.access_token;
}

/** 用 access_token 读取真实 GitHub 账号（真实 GET api.github.com/user）。 */
export async function fetchGithubLogin(accessToken: string): Promise<{ login: string; id: number }> {
  const res = await fetch("https://api.github.com/user", {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${accessToken}`,
      "User-Agent": "qqrt-binding-verify",
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    signal: (AbortSignal as any).timeout(15000),
  } as RequestInit);
  if (!res.ok) throw new Error(`读取 GitHub 账号信息失败（HTTP ${res.status}）`);
  const data = (await res.json()) as { login?: string; id?: number };
  if (!data.login) throw new Error("GitHub 未返回账号信息");
  return { login: data.login, id: Number(data.id) || 0 };
}
