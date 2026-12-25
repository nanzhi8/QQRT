/**
 * 邮件发送：优先 FormSubmit.co（免注册免配置），其余作为备用。
 *
 * FormSubmit 机制：向 https://formsubmit.co/ajax/{收件邮箱} POST 表单内容，
 * 该邮箱首次使用会收到 "Activate Form" 激活邮件，用户点链接激活后，
 * 提交内容（含验证码）才真正转发到邮箱——点激活链接即证明邮箱所有权。
 *
 * 备用：Brevo REST API（QQRT_MAIL_API_KEY）、QQ 邮箱 SMTP（QQRT_SMTP_USER/PASS）。
 */
import nodemailer from "nodemailer";

/** 是否启用某个发信通道。FormSubmit 默认启用（无需任何配置）。 */
export function mailConfigured(): boolean {
  return true; // FormSubmit 免配置，始终可用
}

/** 生成 6 位数字验证码。 */
export function newVerifyCode(): string {
  const n = Math.floor(Math.random() * 1000000);
  return String(n).padStart(6, "0");
}

/**
 * 规范化邮箱：全角字符转半角、去掉所有空白、统一小写。
 * 中文输入法下用户常打出全角 ＠ / 全角数字，肉眼看是对的但正则不匹配，
 * 导致「输入内容正确却提示格式错误」。这里先归一化再校验。
 */
export function normalizeEmail(raw: string): string {
  let s = String(raw || "");
  // 全角 ASCII（U+FF01–U+FF5E）映射到半角
  s = s.replace(/[\uFF01-\uFF5E]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
  s = s.replace(/\u3000/g, " "); // 全角空格
  s = s.replace(/\s+/g, ""); // 去掉所有空白（含复制粘贴带入的空格/换行）
  return s.toLowerCase();
}

/**
 * 规范化邮箱；合法返回标准化地址，否则返回空串。
 * 放开此前的 @qq.com 限制，接受任意合法邮箱（Gmail / 163 / Outlook / 企业邮箱等）。
 * 校验规则：本地部分允许字母数字与常见符号，域名至少一个点、每段不以 - 结尾。
 */
export function normalizeQqEmail(raw: string): string {
  const s = normalizeEmail(raw);
  return /^[a-z0-9_!#$%&'*+/=?^{|}~.-]+@[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(s) ? s : "";
}

/** FormSubmit 发信。返回 { sent, needsActivation, message }。 */
async function sendViaFormSubmit(
  to: string,
  code: string,
): Promise<{ sent: boolean; needsActivation: boolean; message: string }> {
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(to)}`;
  const origin = process.env.QQRT_PUBLIC_ORIGIN || "https://qqrt-chat-server.app.workbuddy.host";
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: origin,
      Referer: origin + "/",
    },
    body: JSON.stringify({
      _subject: "QQRT 账号绑定验证码",
      _captcha: "false",
      _template: "box",
      "验证码": code,
      "说明": "你的 QQRT 账号绑定验证码是 " + code + "，有效期 5 分钟。如非本人操作请忽略。",
    }),
  });
  const text = await res.text().catch(() => "");
  let data: { success?: string; message?: string } = {};
  try {
    data = JSON.parse(text);
  } catch {
    // 非 JSON：按失败处理
  }
  const success = String(data.success || "").toLowerCase() === "true";
  const needsActivation = /activation|activate form|confirm/i.test(data.message || "");
  return {
    sent: success || needsActivation, // 两种都算"已提交"：激活邮件也是真发出去的
    needsActivation,
    message: data.message || text.slice(0, 200),
  };
}

/** Brevo REST API 发信（备用）。 */
async function sendViaBrevo(to: string, code: string): Promise<void> {
  const key = process.env.QQRT_MAIL_API_KEY as string;
  const from = process.env.QQRT_MAIL_FROM || "noreply@qqrt.local";
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "Content-Type": "application/json", "api-key": key },
    body: JSON.stringify({
      sender: { name: "QQRT", email: from },
      to: [{ email: to }],
      subject: "QQRT 账号绑定验证码",
      htmlContent: `<div style="font-family:sans-serif;padding:16px">验证码：<b style="font-size:28px;letter-spacing:6px">${code}</b><br>有效期 5 分钟。</div>`,
    }),
  });
  if (!res.ok) throw new Error(`Brevo 发信失败（HTTP ${res.status}）：${(await res.text()).slice(0, 200)}`);
}

/** 统一发信入口。FormSubmit 返回额外状态供接口提示用户。 */
export async function sendVerifyCode(
  to: string,
  code: string,
): Promise<{ sent: boolean; needsActivation: boolean; message: string }> {
  if (process.env.QQRT_MAIL_API_KEY) {
    await sendViaBrevo(to, code);
    return { sent: true, needsActivation: false, message: "已通过 Brevo 发送" };
  }
  return sendViaFormSubmit(to, code);
}
