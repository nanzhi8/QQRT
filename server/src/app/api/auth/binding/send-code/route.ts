/** 给邮箱发送绑定验证码（FormSubmit 免注册发信；首次需邮箱主人点激活链接）。支持任意合法邮箱。 */
import { ensureSchema } from "@/db/bootstrap";
import { appError } from "@/lib/errors";
import { assertSameOrigin, fail, ok, readJson, requireUser } from "@/server/httpUtil";
import { canSend, saveCode } from "@/server/bindCode";
import { mailConfigured, newVerifyCode, normalizeQqEmail, sendVerifyCode } from "@/server/mailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    await ensureSchema();
    assertSameOrigin(req);
    const u = await requireUser(req);
    const { email } = await readJson<{ email?: string }>(req);
    const mail = normalizeQqEmail(String(email || ""));
    if (!mail) {
      throw appError("INVALID_REQUEST", "邮箱格式不正确", "请填写正确的邮箱地址（如 name@example.com，全角＠已自动转半角）");
    }
    if (!mailConfigured()) {
      throw appError("UNKNOWN_ERROR", "邮件发送未配置", "请联系管理员配置邮件服务（QQRT_MAIL_API_KEY 或 QQRT_SMTP_USER/PASS）");
    }
    const gate = await canSend(u.id, mail);
    if (!gate.ok) {
      throw appError("RATE_LIMIT", `发送过于频繁，请 ${gate.waitSec} 秒后再试`, "同一邮箱 60 秒内只能发送一次验证码");
    }
    const code = newVerifyCode();
    const result = await sendVerifyCode(mail, code);
    if (!result.sent) {
      throw appError("NETWORK_ERROR", "验证码发送失败", result.message || "请稍后重试");
    }
    await saveCode(u.id, mail, code);
    // 明文回显仅用于本地开发排障；生产托管环境不返回验证码，避免绕过邮箱所有权验证。
    const devEcho = process.env.NODE_ENV !== "production" && process.env.QQRT_DEV_ECHO_CODE === "1";
    return ok({
      sent: true,
      email: mail,
      expiresIn: 300,
      needsActivation: result.needsActivation,
      hint: result.needsActivation ? "首次使用请到邮箱点击 FormSubmit 的激活链接，激活后再点一次发送验证码" : "",
      ...(devEcho ? { devCode: code } : {}),
    });
  } catch (e) {
    return fail(e);
  }
}
