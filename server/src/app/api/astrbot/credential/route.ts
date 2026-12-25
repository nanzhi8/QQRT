import { loginUser } from "@/lib/auth";
import { encryptSecret, decryptSecret, maskSecret } from "@/lib/secret";
import { ensureSchema } from "@/db/bootstrap";
import { requireUser } from "@/server/httpUtil";
import { getSetting, setSetting, delSetting } from "@/server/repo";
import { fail, ok, readJson } from "@/server/httpUtil";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const KEY = "astrbot_credential"; // 加密存储 { username, password } 的 JSON

/** 是否已配置 AstrBot 凭据（脱敏回显） */
export async function GET(req: Request) {
  try {
    await ensureSchema();
    const user = await requireUser(req);
    const raw = await getSetting(user.id, KEY);
    if (!raw) return ok({ configured: false, username: null });
    const cred = JSON.parse(decryptSecret(raw)) as { username?: string; password?: string };
    return ok({ configured: true, username: cred.username || user.username, passwordMasked: maskSecret(cred.password || "", 2) });
  } catch (e) {
    return fail(e);
  }
}

/**
 * 用 QQRT 账号密码设置 AstrBot 凭据。
 * 校验 password 与当前 QQRT 账号一致，通过后才加密存储（防止他人冒用已登录会话改密码）。
 */
export async function POST(req: Request) {
  try {
    await ensureSchema();
    const user = await requireUser(req);
    const { password } = await readJson<{ password?: string }>(req);
    if (!password) return fail(new Error("请输入 QQRT 账号密码"), 400);
    await loginUser(user.username, password); // 校验一致，错误则抛「用户名或密码错误」
    const payload = JSON.stringify({ username: user.username, password });
    await setSetting(user.id, KEY, encryptSecret(payload));
    return ok({ configured: true, username: user.username });
  } catch (e) {
    return fail(e);
  }
}

/** 清空凭据 */
export async function DELETE(req: Request) {
  try {
    await ensureSchema();
    const user = await requireUser(req);
    await delSetting(user.id, KEY);
    return ok({ configured: false });
  } catch (e) {
    return fail(e);
  }
}
