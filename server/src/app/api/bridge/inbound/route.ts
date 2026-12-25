/**
 * AstrBot 插件 → QQRT 服务端的入站消息端点（教程架构）。
 *
 * 鉴权：机器对机器，请求头 X-API-Key = 该账号 bridge 配置里的 inboundToken；
 *      账号归属由 body.qqrt_user_id 指定（每套 AstrBot 只服务一个账号）。
 * 幂等：以 messageId 为 qqMessageId 去重，网关重推不重复入库。
 */
import { ensureSchema } from "@/db/bootstrap";
import { fail, ok, nodeRuntime } from "@/server/httpUtil";
import {
  getBridgeConfig,
  ingestBridgeMessage,
  verifyInboundToken,
  type BridgeInboundMessage,
} from "@/server/bridge";
import type { Scope } from "@/server/repo";

export const { runtime, dynamic } = nodeRuntime;

interface InboundBody {
  qqrt_user_id?: string;
  direction?: string;
  scope?: string;
  peer_id?: string;
  sender_id?: string;
  sender_name?: string;
  text?: string;
  message_id?: string;
}

export async function POST(req: Request) {
  try {
    await ensureSchema();
    let body: InboundBody;
    try {
      body = (await req.json()) as InboundBody;
    } catch {
      return fail(new Error("invalid json"), 400);
    }

    const userId = String(body.qqrt_user_id || "").trim();
    if (!userId) return fail(new Error("missing qqrt_user_id"), 400);

    // 该账号必须启用 bridge 且令牌匹配。
    const cfg = await getBridgeConfig(userId);
    if (!cfg.enabled) return fail(new Error("bridge disabled for this account"), 403);
    const supplied = req.headers.get("x-api-key") || "";
    if (!(await verifyInboundToken(userId, supplied))) {
      return fail(new Error("unauthorized"), 401);
    }

    const scope = String(body.scope || "") as Scope;
    if (scope !== "c2c" && scope !== "group") return fail(new Error("invalid scope"), 400);

    const msg: BridgeInboundMessage = {
      direction: body.direction === "out" ? "out" : "in",
      scope,
      peerId: String(body.peer_id || ""),
      senderId: String(body.sender_id || "") || undefined,
      senderName: String(body.sender_name || "") || undefined,
      text: String(body.text || "") || undefined,
      messageId: String(body.message_id || "") || undefined,
    };
    const result = await ingestBridgeMessage(userId, msg);
    if (!result.ok) return fail(new Error("invalid message"), 400);
    return ok({ accepted: true, duplicate: Boolean(result.duplicate) });
  } catch (e) {
    return fail(e);
  }
}
