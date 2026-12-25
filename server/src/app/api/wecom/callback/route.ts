import { handleEncryptedCallback } from "@/server/wecomManager";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 企业微信自建应用回调入口（公网可达，无需登录）。
 *
 * 配置方法：在企业微信管理后台 → 应用 → 接收消息 → 设置 API 接收，
 *   URL  填  https://<你的域名>/api/wecom/callback?u=<网页账号userId>
 *   Token / EncodingAESKey 与服务端配置保持一致。
 * ?u= 用于多用户隔离：每个网页账号绑定自己的企业微信应用，回调 URL 带各自 userId。
 *
 * GET  = 企业微信验证 URL（回显解密后的 echostr）
 * POST = 接收消息/事件（安全模式需解密）
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const userId = (url.searchParams.get("u") || "").trim();
  const q = {
    msg_signature: url.searchParams.get("msg_signature") || undefined,
    timestamp: url.searchParams.get("timestamp") || undefined,
    nonce: url.searchParams.get("nonce") || undefined,
    echostr: url.searchParams.get("echostr") || undefined,
  };
  if (!userId || !q.echostr) return new Response("invalid", { status: 400 });
  const res = await handleEncryptedCallback(userId, "", q);
  if (!res.ok || !res.echo) return new Response("verify failed", { status: 403 });
  return new Response(res.echo, { status: 200, headers: { "content-type": "text/plain" } });
}

export async function POST(req: Request) {
  const url = new URL(req.url);
  const userId = (url.searchParams.get("u") || "").trim();
  const q = {
    msg_signature: url.searchParams.get("msg_signature") || undefined,
    timestamp: url.searchParams.get("timestamp") || undefined,
    nonce: url.searchParams.get("nonce") || undefined,
  };
  if (!userId) return new Response("missing u", { status: 400 });
  const body = await req.text();
  const res = await handleEncryptedCallback(userId, body, q);
  // 企业微信要求 5 秒内响应；失败也回 200 避免平台重试风暴，仅记录。
  return new Response(res.reply || "success", {
    status: 200,
    headers: { "content-type": "text/plain" },
  });
}
