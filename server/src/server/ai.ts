/**
 * AI 集成层：支持两种可切换后端。
 *
 *  1) AstrBot（provider="astrbot"）：文本转发到用户自己部署的 AstrBot HTTP API，
 *     两种子模式 native（POST /api/v1/chat）与 bridge（POST /qqrt/chat）。
 *  2) OpenAI 兼容接口（provider="openai"）：任何实现 Chat Completions 协议的服务
 *     ——OpenAI / DeepSeek / 通义 / Kimi / 本地 Ollama / vLLM 等——填 API 地址、
 *     Key、模型名即可调用（POST {baseUrl}/chat/completions，Bearer 认证）。
 *
 * 用户各自的地址 / Key / 模型都独立配置、加密存储，互不干扰。
 *
 * 设计原则：
 *  - 任何失败都降级为静默跳过（不影响正常收发消息），只在用量表里记一条失败记录；
 *  - 配额按「每用户每日调用次数」限制，超出直接跳过；
 *  - 所有配置读写走 settings 表（复用现有加密工具），不引入新依赖；
 *  - 统一入口 callAI() 按 provider 分派，老调用方 callAstrBot 行为不变。
 */
import { and, eq, gte, sql } from "drizzle-orm";
import { db } from "@/db";
import { aiUsage } from "@/db/schema";
import { getSetting, setSetting, delSetting } from "./repo";
import { decryptSecret, encryptSecret, maskSecret } from "@/lib/secret";
import { log } from "@/lib/logger";
import { newId } from "@/lib/auth";

const CONFIG_KEY = "ai_config";
const DEFAULT_BASE_URL = "http://127.0.0.1:6185";
const DEFAULT_MODEL = ""; // 空 = 用 AstrBot 当前会话默认模型
const DEFAULT_OPENAI_BASE_URL = "https://api.openai.com/v1";
const DEFAULT_OPENAI_MODEL = "gpt-4o-mini";
const DEFAULT_DAILY_QUOTA = 200;

/** 哪些会话启用 AI 自动回复。 */
export type AiScopeMode = "off" | "c2c" | "group" | "all";

/** 后端模式：原生 AstrBot OpenAPI，或 QQRT 桥接插件端点。 */
export type AiBackendMode = "native" | "bridge";

/** AI 提供方：用户自建 AstrBot，或任意 OpenAI 兼容接口。 */
export type AiProvider = "astrbot" | "openai";

export interface AiConfig {
  enabled: boolean;
  /** 当前启用的 AI 提供方。老配置缺省视为 astrbot。 */
  provider: AiProvider;
  baseUrl: string;
  apiKey: string; // 明文（仅内存中短暂存在），落库前加密 —— AstrBot 用
  mode: AiBackendMode;
  model: string;
  /** OpenAI 兼容接口配置（provider=openai 时使用）。 */
  openaiBaseUrl: string;
  openaiApiKey: string; // 明文，落库前加密
  openaiModel: string;
  systemPrompt: string;
  dailyQuota: number;
  scopeMode: AiScopeMode;
  /** 群聊里是否仅在 @机器人 时才回复（QQ 官方 API 群里通常只收到 @ 消息）。 */
  onlyMention: boolean;
}

interface StoredAiConfig {
  enabled: boolean;
  provider?: AiProvider;
  baseUrl: string;
  apiKeyEnc: string;
  mode: AiBackendMode;
  model: string;
  openaiBaseUrl?: string;
  openaiApiKeyEnc?: string;
  openaiModel?: string;
  systemPrompt: string;
  dailyQuota: number;
  scopeMode: AiScopeMode;
  onlyMention: boolean;
}

export function defaultAiConfig(): AiConfig {
  return {
    enabled: false,
    provider: "astrbot",
    baseUrl: DEFAULT_BASE_URL,
    apiKey: "",
    mode: "native",
    model: DEFAULT_MODEL,
    openaiBaseUrl: DEFAULT_OPENAI_BASE_URL,
    openaiApiKey: "",
    openaiModel: DEFAULT_OPENAI_MODEL,
    systemPrompt: "",
    dailyQuota: DEFAULT_DAILY_QUOTA,
    scopeMode: "all",
    onlyMention: false,
  };
}

function normalizeScope(v: unknown): AiScopeMode {
  return v === "off" || v === "c2c" || v === "group" || v === "all" ? v : "all";
}

function normalizeMode(v: unknown): AiBackendMode {
  return v === "bridge" || v === "native" ? v : "native";
}

function normalizeProvider(v: unknown): AiProvider {
  return v === "openai" ? "openai" : "astrbot";
}

/** 读取用户 AI 配置（明文，apiKey 已解密）。未配置返回默认值。 */
export async function getAiConfig(userId: string): Promise<AiConfig> {
  const raw = await getSetting(userId, CONFIG_KEY);
  if (!raw) return defaultAiConfig();
  try {
    const s = JSON.parse(raw) as Partial<StoredAiConfig>;
    let apiKey = "";
    if (s.apiKeyEnc) {
      try {
        apiKey = decryptSecret(s.apiKeyEnc);
      } catch {
        log.warn("ai config apiKey decrypt failed", { userId: userId.slice(0, 8) });
      }
    }
    let openaiApiKey = "";
    if (s.openaiApiKeyEnc) {
      try {
        openaiApiKey = decryptSecret(s.openaiApiKeyEnc);
      } catch {
        log.warn("ai config openaiApiKey decrypt failed", { userId: userId.slice(0, 8) });
      }
    }
    return {
      enabled: Boolean(s.enabled),
      provider: normalizeProvider(s.provider),
      baseUrl: String(s.baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, ""),
      apiKey,
      mode: normalizeMode(s.mode),
      model: String(s.model || DEFAULT_MODEL),
      openaiBaseUrl: String(s.openaiBaseUrl || DEFAULT_OPENAI_BASE_URL).replace(/\/+$/, ""),
      openaiApiKey,
      openaiModel: String(s.openaiModel || DEFAULT_OPENAI_MODEL),
      systemPrompt: String(s.systemPrompt || ""),
      dailyQuota: Number.isFinite(s.dailyQuota) ? Math.max(0, Math.floor(s.dailyQuota!)) : DEFAULT_DAILY_QUOTA,
      scopeMode: normalizeScope(s.scopeMode),
      onlyMention: Boolean(s.onlyMention),
    };
  } catch (e) {
    log.warn("ai config parse failed", e);
    return defaultAiConfig();
  }
}

/** 保存用户 AI 配置（apiKey 加密落库，返回脱敏视图）。 */
export async function setAiConfig(userId: string, cfg: AiConfig): Promise<AiConfig> {
  const stored: StoredAiConfig = {
    enabled: Boolean(cfg.enabled),
    provider: normalizeProvider(cfg.provider),
    baseUrl: String(cfg.baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, ""),
    apiKeyEnc: cfg.apiKey ? encryptSecret(cfg.apiKey) : "",
    mode: normalizeMode(cfg.mode),
    model: String(cfg.model || DEFAULT_MODEL),
    openaiBaseUrl: String(cfg.openaiBaseUrl || DEFAULT_OPENAI_BASE_URL).replace(/\/+$/, ""),
    openaiApiKeyEnc: cfg.openaiApiKey ? encryptSecret(cfg.openaiApiKey) : "",
    openaiModel: String(cfg.openaiModel || DEFAULT_OPENAI_MODEL),
    systemPrompt: String(cfg.systemPrompt || ""),
    dailyQuota: Number.isFinite(cfg.dailyQuota) ? Math.max(0, Math.floor(cfg.dailyQuota)) : DEFAULT_DAILY_QUOTA,
    scopeMode: normalizeScope(cfg.scopeMode),
    onlyMention: Boolean(cfg.onlyMention),
  };
  await setSetting(userId, CONFIG_KEY, JSON.stringify(stored));
  return getAiConfig(userId);
}

export async function clearAiConfig(userId: string): Promise<void> {
  await delSetting(userId, CONFIG_KEY);
}

/** 给用户看的脱敏配置（apiKey 打码）。 */
export function maskConfig(cfg: AiConfig): Record<string, unknown> {
  return {
    enabled: cfg.enabled,
    provider: cfg.provider,
    baseUrl: cfg.baseUrl,
    apiKeySet: Boolean(cfg.apiKey),
    apiKeyMasked: cfg.apiKey ? maskSecret(cfg.apiKey, 4) : "",
    mode: cfg.mode,
    model: cfg.model,
    openaiBaseUrl: cfg.openaiBaseUrl,
    openaiApiKeySet: Boolean(cfg.openaiApiKey),
    openaiApiKeyMasked: cfg.openaiApiKey ? maskSecret(cfg.openaiApiKey, 4) : "",
    openaiModel: cfg.openaiModel,
    systemPrompt: cfg.systemPrompt,
    dailyQuota: cfg.dailyQuota,
    scopeMode: cfg.scopeMode,
    onlyMention: cfg.onlyMention,
  };
}

/** 判断该会话是否应触发 AI（开关 + 范围）。 */
export function shouldReply(cfg: AiConfig, scope: "c2c" | "group", mentioned: boolean): boolean {
  if (!cfg.enabled) return false;
  if (cfg.scopeMode === "off") return false;
  if (cfg.scopeMode === "c2c" && scope !== "c2c") return false;
  if (cfg.scopeMode === "group" && scope !== "group") return false;
  if (scope === "group" && cfg.onlyMention && !mentioned) return false;
  return true;
}

/** 今日（本地 00:00 起）已用次数。 */
export async function todayUsage(userId: string): Promise<number> {
  const dayStart = new Date();
  dayStart.setHours(0, 0, 0, 0);
  const rows = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(aiUsage)
    .where(and(eq(aiUsage.userId, userId), gte(aiUsage.createdAt, dayStart.getTime())));
  return rows[0]?.n ?? 0;
}

/** 配额校验：返回是否还有额度。dailyQuota<=0 视为不限。 */
export async function hasQuota(cfg: AiConfig, userId: string): Promise<boolean> {
  if (cfg.dailyQuota <= 0) return true;
  const used = await todayUsage(userId);
  return used < cfg.dailyQuota;
}

export interface AiCallResult {
  ok: boolean;
  text: string;
  error?: string;
  latencyMs: number;
}

/**
 * 调用 AstrBot 拿 AI 回复。两种后端：
 *  - native：官方 OpenAPI POST {baseUrl}/api/v1/chat（X-API-Key 认证，chat scope）
 *  - bridge：QQRT 桥接插件 POST {baseUrl}/qqrt/chat（X-API-Key = 插件 bridge_token）
 *
 * 两种模式响应都归一到 { ok, text }。失败一律返回 ok:false，由调用方静默降级。
 */
export async function callAstrBot(cfg: AiConfig, userId: string, text: string, sessionId: string): Promise<AiCallResult> {
  const started = Date.now();
  const bridge = cfg.mode === "bridge";
  const url = bridge ? `${cfg.baseUrl}/qqrt/chat` : `${cfg.baseUrl}/api/v1/chat`;
  // 每个 QQ 会话一个独立 session，AI 才有上下文；带 user 前缀防止跨用户串话。
  const sid = `qqrt_${userId.slice(0, 8)}_${sessionId}`;
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (cfg.apiKey) headers["X-API-Key"] = cfg.apiKey;

    let body: Record<string, unknown>;
    if (bridge) {
      // 桥接插件格式：{ message, session_id, system_prompt? }
      body = { message: text, session_id: sid };
      if (cfg.systemPrompt) body.system_prompt = cfg.systemPrompt;
    } else {
      body = { message: text, session_id: sid, username: "qqrt_watch", flags: { enable_streaming: false } };
      if (cfg.model) body.selected_model = cfg.model;
      // 原生 API 没有直接的系统提示词入参；通过 config_name 传递人格名（需用户在 AstrBot 配好）。
      if (cfg.systemPrompt) body.config_name = cfg.systemPrompt;
    }

    const resp = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(35_000),
    });
    const raw = await resp.text();
    if (!resp.ok) {
      return {
        ok: false,
        text: "",
        error: `AstrBot(${cfg.mode}) HTTP ${resp.status}: ${raw.slice(0, 200)}`,
        latencyMs: Date.now() - started,
      };
    }
    const json = JSON.parse(raw) as Record<string, unknown>;

    // 桥接插件返回 { ok, text, error? }
    if (bridge) {
      const ok = json.ok === true;
      const reply = typeof json.text === "string" ? json.text.trim() : "";
      return {
        ok: ok && !!reply,
        text: reply,
        error: ok ? undefined : String(json.error || "桥接插件返回失败"),
        latencyMs: Date.now() - started,
      };
    }

    const replyText = extractReply(json);
    if (!replyText) {
      return { ok: false, text: "", error: "AstrBot 返回空回复", latencyMs: Date.now() - started };
    }
    return { ok: true, text: replyText, latencyMs: Date.now() - started };
  } catch (e) {
    return {
      ok: false,
      text: "",
      error: e instanceof Error ? e.message : String(e),
      latencyMs: Date.now() - started,
    };
  }
}

/**
 * 调用任意 OpenAI 兼容的 Chat Completions 接口。
 * 覆盖：OpenAI / DeepSeek / 通义千问 / Kimi / 智谱 / Ollama / vLLM 等。
 * 约定：
 *  - URL = {openaiBaseUrl}/chat/completions（若用户已把 /chat/completions 写进地址则自动去重）；
 *  - 认证 Bearer {openaiApiKey}（本地无鉴权服务可留空）；
 *  - body = { model, messages:[system?, user], stream:false }；
 *  - 回复取 choices[0].message.content，兼容 extractReply 的其他结构。
 */
export async function callOpenAI(cfg: AiConfig, text: string): Promise<AiCallResult> {
  const started = Date.now();
  let base = String(cfg.openaiBaseUrl || DEFAULT_OPENAI_BASE_URL).replace(/\/+$/, "");
  // 用户可能填到 .../v1 就停，也可能把完整 .../v1/chat/completions 都贴上——统一处理。
  const url = /\/chat\/completions$/i.test(base) ? base : `${base}/chat/completions`;
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (cfg.openaiApiKey) headers["Authorization"] = `Bearer ${cfg.openaiApiKey}`;
    const messages: Array<{ role: string; content: string }> = [];
    if (cfg.systemPrompt.trim()) messages.push({ role: "system", content: cfg.systemPrompt.trim() });
    messages.push({ role: "user", content: text });
    const model = String(cfg.openaiModel || DEFAULT_OPENAI_MODEL).trim() || DEFAULT_OPENAI_MODEL;

    const resp = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({ model, messages, stream: false, temperature: 0.7 }),
      signal: AbortSignal.timeout(35_000),
    });
    const raw = await resp.text();
    if (!resp.ok) {
      return {
        ok: false,
        text: "",
        error: `OpenAI兼容(${model}) HTTP ${resp.status}: ${raw.slice(0, 200)}`,
        latencyMs: Date.now() - started,
      };
    }
    const json = JSON.parse(raw) as Record<string, unknown>;
    const replyText = extractReply(json);
    if (!replyText) {
      return { ok: false, text: "", error: "AI 接口返回空回复", latencyMs: Date.now() - started };
    }
    return { ok: true, text: replyText, latencyMs: Date.now() - started };
  } catch (e) {
    return {
      ok: false,
      text: "",
      error: e instanceof Error ? e.message : String(e),
      latencyMs: Date.now() - started,
    };
  }
}

/**
 * 统一 AI 调用入口：按 provider 分派到 OpenAI 兼容接口或 AstrBot。
 * 所有 AI 功能（自动回复 / 总结 / AI 回复建议）都走这里，切换后端对上层透明。
 */
export async function callAI(cfg: AiConfig, userId: string, text: string, sessionId: string): Promise<AiCallResult> {
  if (cfg.provider === "openai") return callOpenAI(cfg, text);
  return callAstrBot(cfg, userId, text, sessionId);
}

/** 从 AstrBot 响应里提取回复文本。兼容多种返回结构。 */
function extractReply(json: Record<string, unknown>): string {
  // AstrBot webchat 常见结构：{ status:"ok", data:{ ... } } 或顶层直接给字段
  const data = (json.data && typeof json.data === "object" ? json.data : json) as Record<string, unknown>;
  // AstrBot 内部返回常用 completion_text；也兼容 OpenAI 风格 choices。
  const choices = data.choices as Array<{ message?: { content?: unknown } }> | undefined;
  const openaiText = Array.isArray(choices) ? choices[0]?.message?.content : undefined;
  const candidates: unknown[] = [
    data.response,
    data.text,
    data.content,
    data.message,
    data.reply,
    data.result,
    data.completion_text,
    openaiText,
    (json as { message?: unknown }).message,
    (json as { completion_text?: unknown }).completion_text,
  ];
  // 有些实现把多段拼成数组
  for (const c of candidates) {
    if (typeof c === "string" && c.trim()) return c.trim();
    if (Array.isArray(c)) {
      const parts = c
        .map((p) => (typeof p === "string" ? p : (p as Record<string, unknown>)?.text))
        .filter((s) => typeof s === "string" && (s as string).trim());
      if (parts.length) return (parts as string[]).join("").trim();
    }
  }
  return "";
}

/** 记录一次 AI 调用。 */
export async function recordUsage(params: {
  userId: string;
  conversationId: string;
  scope: "c2c" | "group";
  ok: boolean;
  promptChars: number;
  replyChars: number;
  latencyMs: number;
  error?: string;
  model?: string;
}): Promise<void> {
  try {
    await db.insert(aiUsage).values({
      id: newId(),
      userId: params.userId,
      conversationId: params.conversationId,
      scope: params.scope,
      ok: params.ok ? 1 : 0,
      promptChars: params.promptChars,
      replyChars: params.replyChars,
      latencyMs: params.latencyMs,
      error: params.error?.slice(0, 500) ?? null,
      model: params.model ?? null,
      createdAt: Date.now(),
    });
  } catch (e) {
    log.warn("record ai usage failed", e);
  }
}
