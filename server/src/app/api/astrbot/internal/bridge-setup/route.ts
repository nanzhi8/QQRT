import { createHash, timingSafeEqual } from "node:crypto";
import { ensureSchema } from "@/db/bootstrap";
import { setBridgeConfig } from "@/server/bridge";
import { setSetting } from "@/server/repo";
import { fail, ok, readJson } from "@/server/httpUtil";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 网关专用：为某账号自动配置 bridge 参数（每账号独立 AstrBot 实例创建时调用）。
 * 鉴权：X-Gateway-Key（与 ASTRBOT_GATEWAY_KEY 常量时间比较）。
 */
function authorized(key: string | null): boolean {
  const expected = process.env.ASTRBOT_GATEWAY_KEY;
  if (!expected || !key) return false;
  const a = createHash("sha256").update(key).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

interface Body {
  userId?: string;
  inboundToken?: string;
  pluginUrl?: string;
  pluginToken?: string;
  botName?: string;
}

export async function POST(req: Request) {
  try {
    if (!authorized(req.headers.get("x-gateway-key"))) return fail(new Error("未授权"), 401);
    await ensureSchema();
    const b = await readJson<Body>(req);
    const userId = String(b.userId || "").trim();
    if (!userId) return fail(new Error("缺少 userId"), 400);
    if (!b.inboundToken || !b.pluginToken) return fail(new Error("缺少令牌"), 400);

    await setBridgeConfig(userId, {
      enabled: true,
      inboundToken: String(b.inboundToken),
      pluginUrl: String(b.pluginUrl || ""),
      pluginToken: String(b.pluginToken),
      botName: String(b.botName || "QQ 助手"),
    });
    // 切到 bridge 平台：出站由 AstrBot 插件发回 QQ，SDK 连接停用。
    await setSetting(userId, "bot_platform", "bridge");
    return ok({ configured: true });
  } catch (e) {
    return fail(e);
  }
}
