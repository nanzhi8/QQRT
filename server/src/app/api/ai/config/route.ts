/** 用户自己的 AI 配置（AstrBot 或 OpenAI 兼容接口，多租户隔离：每人一套，密钥加密）。 */
import { ensureSchema } from "@/db/bootstrap";
import { fail, ok, readJson, requireUser, nodeRuntime } from "@/server/httpUtil";
import { clearAiConfig, getAiConfig, maskConfig, setAiConfig, todayUsage, type AiConfig } from "@/server/ai";

export const { runtime, dynamic } = nodeRuntime;

export async function GET(req: Request) {
  try {
    await ensureSchema();
    const user = await requireUser(req);
    const cfg = await getAiConfig(user.id);
    const usedToday = await todayUsage(user.id);
    return ok({ config: maskConfig(cfg), usedToday });
  } catch (e) {
    return fail(e);
  }
}

export async function POST(req: Request) {
  try {
    await ensureSchema();
    const user = await requireUser(req);
    const body = await readJson<Record<string, unknown>>(req);
    const current = await getAiConfig(user.id);

    // 只覆盖显式给出的字段；apiKey 留空表示「不改」（避免每次保存都要重填密钥）。
    const cfg: AiConfig = {
      enabled: body.enabled === undefined ? current.enabled : Boolean(body.enabled),
      provider: body.provider === undefined ? current.provider : (String(body.provider) === "openai" ? "openai" : "astrbot"),
      baseUrl: body.baseUrl === undefined ? current.baseUrl : String(body.baseUrl || current.baseUrl),
      apiKey: body.apiKey === undefined ? current.apiKey : String(body.apiKey || ""),
      mode: body.mode === undefined ? current.mode : (String(body.mode) === "bridge" ? "bridge" : "native"),
      model: body.model === undefined ? current.model : String(body.model || ""),
      openaiBaseUrl: body.openaiBaseUrl === undefined ? current.openaiBaseUrl : String(body.openaiBaseUrl || current.openaiBaseUrl),
      openaiApiKey: body.openaiApiKey === undefined ? current.openaiApiKey : String(body.openaiApiKey || ""),
      openaiModel: body.openaiModel === undefined ? current.openaiModel : String(body.openaiModel || current.openaiModel),
      systemPrompt: body.systemPrompt === undefined ? current.systemPrompt : String(body.systemPrompt || ""),
      dailyQuota:
        body.dailyQuota === undefined ? current.dailyQuota : Math.max(0, Math.floor(Number(body.dailyQuota) || 0)),
      scopeMode: body.scopeMode === undefined ? current.scopeMode : (String(body.scopeMode) as AiConfig["scopeMode"]),
      onlyMention: body.onlyMention === undefined ? current.onlyMention : Boolean(body.onlyMention),
    };

    // 校验地址：必须是 http(s)，防止 SSRF 到 file:// 之类的协议。只校验当前启用的后端。
    if (cfg.enabled) {
      const check = (raw: string, label: string) => {
        let u: URL;
        try {
          u = new URL(raw);
        } catch {
          return `${label}地址格式不正确（应形如 http://127.0.0.1:6185 或 https://api.openai.com/v1）`;
        }
        if (u.protocol !== "http:" && u.protocol !== "https:") return `${label}地址只支持 http/https`;
        return "";
      };
      if (cfg.provider === "openai") {
        const err = check(cfg.openaiBaseUrl, "OpenAI 兼容接口");
        if (err) return fail(new Error(err), 400);
      } else {
        const err = check(cfg.baseUrl, "AstrBot");
        if (err) return fail(new Error(err), 400);
      }
    }

    await setAiConfig(user.id, cfg);
    const saved = await getAiConfig(user.id);
    return ok({ config: maskConfig(saved), usedToday: await todayUsage(user.id) });
  } catch (e) {
    return fail(e);
  }
}

/** 清空配置（连密钥一起删除）。 */
export async function DELETE(req: Request) {
  try {
    await ensureSchema();
    const user = await requireUser(req);
    await clearAiConfig(user.id);
    return ok({ config: maskConfig(await getAiConfig(user.id)), usedToday: 0 });
  } catch (e) {
    return fail(e);
  }
}
