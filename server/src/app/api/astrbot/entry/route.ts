import { createHmac } from "node:crypto";
import { ensureSchema } from "@/db/bootstrap";
import { requireUser, fail, ok } from "@/server/httpUtil";
import { getSetting } from "@/server/repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const KEY = "astrbot_credential";

/**
 * 生成进入「该账号专属 AstrBot WebUI」的签名跳转地址。
 * 网关用同一把 ASTRBOT_GATEWAY_KEY 验签，取出 userId 路由到对应实例。
 */
export async function GET(req: Request) {
  try {
    await ensureSchema();
    const user = await requireUser(req);
    const secret = process.env.ASTRBOT_GATEWAY_KEY;
    if (!secret) return fail(new Error("服务端未配置 ASTRBOT_GATEWAY_KEY"), 500);
    const cred = await getSetting(user.id, KEY);
    if (!cred) return fail(new Error("请先设置 AstrBot 凭据（输入 QQRT 密码）"), 403);

    const exp = Date.now() + 5 * 60 * 1000;
    const payload = `${user.id}.${exp}`;
    const sig = createHmac("sha256", secret).update(payload).digest("hex");
    // 网关入口路径；同源，网关会接收 /__astrbot/enter
    return ok({ url: `/__astrbot/enter?uid=${encodeURIComponent(user.id)}&exp=${exp}&sig=${sig}` });
  } catch (e) {
    return fail(e);
  }
}
