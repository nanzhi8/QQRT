import {
  clearCreds,
  loadCreds,
  saveCreds,
  setPlatform,
  statusPayload,
  testConnection,
  type WecomCreds,
} from "@/server/wecomManager";
import { assertSameOrigin, fail, ok, readJson, requireUser } from "@/server/httpUtil";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 企业微信回调必须使用公网可达域名。发布平台反代注入的 host 是内网沙箱域名
 * （*.sandbox.cloudstudio.club），企业微信无法访问，因此用固定公网域名。
 */
const PUBLIC_BASE = "https://qqrt-chat-server.app.workbuddy.host";
const PUBLIC_SHARECODE = "ZUYQNWMLWR";

function publicBaseUrl(_req: Request): string {
  return PUBLIC_BASE;
}

/** 回调 URL 必须带 sharecode 才能通过发布网关；网关会消费 query 里的 sharecode，故用固定值兜底。 */
function getSharecode(req: Request): string {
  try {
    return new URL(req.url).searchParams.get("sharecode") || PUBLIC_SHARECODE;
  } catch {
    return PUBLIC_SHARECODE;
  }
}

/** 读取当前用户的企业微信配置状态（含回调 URL 提示）。 */
export async function GET(req: Request) {
  try {
    const user = await requireUser(req);
    const baseUrl = publicBaseUrl(req);
    const sharecode = getSharecode(req);
    const status = await statusPayload(user.id, baseUrl, sharecode);
    const creds = await loadCreds(user.id);
    return ok({
      status,
      config: creds
        ? {
            corpId: creds.corpId,
            agentId: creds.agentId,
            token: creds.token ? "••••••" : "",
            encodingAESKey: creds.encodingAESKey ? "••••••" : "",
            plaintext: creds.plaintext,
          }
        : null,
    });
  } catch (e) {
    return fail(e);
  }
}

/** 保存凭证并切换平台到企业微信；可选 test=true 先连通性测试。 */
export async function POST(req: Request) {
  try {
    assertSameOrigin(req);
    const user = await requireUser(req);
    const body = await readJson<{
      corpId?: string;
      secret?: string;
      agentId?: string;
      token?: string;
      encodingAESKey?: string;
      plaintext?: boolean;
      test?: boolean;
    }>(req);
    const creds: WecomCreds = {
      corpId: (body.corpId || "").trim(),
      secret: (body.secret || "").trim(),
      agentId: (body.agentId || "").trim(),
      token: (body.token || "").trim(),
      encodingAESKey: (body.encodingAESKey || "").trim(),
      plaintext: !!body.plaintext,
    };
    if (!creds.corpId) throw new Error("请填写 CorpID");
    // 若已保存凭证且本次未传 secret，复用已保存的 secret（避免掩码被当真值）
    if (!creds.secret) {
      const saved = await loadCreds(user.id);
      if (saved?.secret) creds.secret = saved.secret;
    }
    if (!creds.secret) throw new Error("请填写应用 Secret");
    if (!creds.agentId) throw new Error("请填写 AgentID");
    if (!creds.plaintext && !creds.encodingAESKey) throw new Error("安全模式请填写 EncodingAESKey");

    if (body.test) {
      const t = await testConnection(creds);
      if (!t.ok) throw new Error(`连接测试失败：${t.error}`);
    }

    await saveCreds(user.id, creds);
    const sharecode = getSharecode(req);
    return ok({ status: await statusPayload(user.id, publicBaseUrl(req), sharecode) });
  } catch (e) {
    return fail(e);
  }
}

/** 切换回 QQ 平台（不删除企业微信凭证，便于切回）。 */
export async function PUT(req: Request) {
  try {
    assertSameOrigin(req);
    const user = await requireUser(req);
    const body = await readJson<{ platform?: string }>(req);
    const platform = body.platform === "wecom" ? "wecom" : "qq";
    await setPlatform(user.id, platform);
    return ok({ platform });
  } catch (e) {
    return fail(e);
  }
}

/** 清除企业微信凭证。 */
export async function DELETE(req: Request) {
  try {
    assertSameOrigin(req);
    const user = await requireUser(req);
    await clearCreds(user.id);
    return ok({ ok: true });
  } catch (e) {
    return fail(e);
  }
}
