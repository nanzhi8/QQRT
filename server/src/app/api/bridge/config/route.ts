/** 用户的 AstrBot Bridge 配置（教程架构：AstrBot 接管 QQ 连接，服务端仅中转）。 */
import { ensureSchema } from "@/db/bootstrap";
import { appError } from "@/lib/errors";
import { fail, ok, readJson, requireUser, nodeRuntime } from "@/server/httpUtil";
import { setPlatform } from "@/server/wecomManager";
import {
  clearBridgeConfig,
  getBridgeConfig,
  maskBridgeConfig,
  setBridgeConfig,
  type BridgeConfig,
} from "@/server/bridge";

export const { runtime, dynamic } = nodeRuntime;

export async function GET(req: Request) {
  try {
    await ensureSchema();
    const user = await requireUser(req);
    return ok({ config: maskBridgeConfig(await getBridgeConfig(user.id)) });
  } catch (e) {
    return fail(e);
  }
}

export async function POST(req: Request) {
  try {
    await ensureSchema();
    const user = await requireUser(req);
    const body = await readJson<Record<string, unknown>>(req);
    const current = await getBridgeConfig(user.id);

    const cfg: BridgeConfig = {
      enabled: body.enabled === undefined ? current.enabled : Boolean(body.enabled),
      inboundToken: body.inboundToken === undefined ? current.inboundToken : String(body.inboundToken || ""),
      pluginUrl: body.pluginUrl === undefined ? current.pluginUrl : String(body.pluginUrl || "").replace(/\/+$/, ""),
      pluginToken: body.pluginToken === undefined ? current.pluginToken : String(body.pluginToken || ""),
      botName: body.botName === undefined ? current.botName : String(body.botName || "QQ 助手"),
    };

    // 校验插件地址协议，防 SSRF。
    if (cfg.pluginUrl) {
      let u: URL;
      try {
        u = new URL(cfg.pluginUrl);
      } catch {
        throw appError("INVALID_REQUEST", "AstrBot 插件地址格式不正确", "应形如 http://1.2.3.4:6190");
      }
      if (u.protocol !== "http:" && u.protocol !== "https:") {
        throw appError("INVALID_REQUEST", "插件地址只支持 http/https", "");
      }
    }

    await setBridgeConfig(user.id, cfg);
    // 保存即切换到 bridge 平台（除非用户显式传 keepPlatform=false）。
    if (body.keepPlatform !== false) await setPlatform(user.id, "bridge");
    return ok({ config: maskBridgeConfig(await getBridgeConfig(user.id)) });
  } catch (e) {
    return fail(e);
  }
}

/** 清空配置并切回 qq 平台。 */
export async function DELETE(req: Request) {
  try {
    await ensureSchema();
    const user = await requireUser(req);
    await clearBridgeConfig(user.id);
    await setPlatform(user.id, "qq");
    return ok({ config: maskBridgeConfig(await getBridgeConfig(user.id)) });
  } catch (e) {
    return fail(e);
  }
}
