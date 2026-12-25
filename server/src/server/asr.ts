import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { appError } from "@/lib/errors";
import { log } from "@/lib/logger";

const execFileAsync = promisify(execFile);

export type AsrProvider = "whisper" | "tencent" | "openai" | "custom" | "echo";

export interface AsrResult {
  /** 识别出的文字。 */
  text: string;
  /** 实际使用的识别后端。 */
  provider: AsrProvider;
  /** 模型/引擎名（便于前端展示或排查）。 */
  engine?: string;
  /** 本次识别耗时（毫秒）。 */
  durationMs: number;
}

function ffmpegPath(): string {
  // 与现有 watchMedia.ts / botManager.ts 保持一致：统一从 PATH 取 ffmpeg。
  // 不静态 import @ffmpeg-installer/ffmpeg，避免 Next turbopack 解析其动态平台包子包失败。
  return process.env.FFMPEG_PATH || "ffmpeg";
}

/** 把任意常见音频统一转成 16kHz/单声道/PCM WAV，供各 ASR 后端直接消费。 */
async function toWav16k(inputPath: string): Promise<{ path: string; cleanup: () => void }> {
  const tmp = path.join(os.tmpdir(), `qqrt-asr-${crypto.randomUUID()}.wav`);
  try {
    await execFileAsync(
      ffmpegPath(),
      ["-y", "-i", inputPath, "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", "-f", "wav", tmp],
      { timeout: 120_000, maxBuffer: 8 * 1024 * 1024 },
    );
    if (!fs.existsSync(tmp) || fs.statSync(tmp).size === 0) throw new Error("转码结果为空");
  } catch (e) {
    try { fs.unlinkSync(tmp); } catch { /* ignore */ }
    log.warn("asr audio preprocess failed", e);
    throw appError("ASR_ERROR", "音频预处理失败", "请确认上传的是可识别的语音文件（ opus / silk / mp3 / wav 均可）");
  }
  return {
    path: tmp,
    cleanup: () => { try { fs.unlinkSync(tmp); } catch { /* ignore */ } },
  };
}

function whisperUrl(): string {
  return String(process.env.ASR_WHISPER_URL || "http://127.0.0.1:8791/transcribe");
}

function configuredProvider(): AsrProvider {
  const raw = String(process.env.ASR_PROVIDER || "auto").trim().toLowerCase();
  const hasTencent = Boolean(process.env.TENCENT_ASR_SECRET_ID && process.env.TENCENT_ASR_SECRET_KEY);
  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY);
  const hasCustom = Boolean(process.env.ASR_API_URL);
  // whisper 是本地免费后端：默认优先（无需密钥）。设置 ASR_DISABLE_WHISPER=1 可跳过。
  const hasWhisper = process.env.ASR_DISABLE_WHISPER !== "1";

  if (raw === "auto" || !raw) {
    if (hasWhisper) return "whisper";
    if (hasTencent) return "tencent";
    if (hasOpenAI) return "openai";
    if (hasCustom) return "custom";
    throw appError(
      "ASR_ERROR",
      "服务端尚未配置语音识别后端",
      "默认使用本地免费 faster-whisper；也可设置 TENCENT_ASR_SECRET_ID/KEY、OPENAI_API_KEY 或 ASR_API_URL",
    );
  }
  if (raw === "whisper") return "whisper";
  if (raw === "tencent" && !hasTencent) throw appError("ASR_ERROR", "腾讯云 ASR 凭证缺失", "请设置 TENCENT_ASR_SECRET_ID 与 TENCENT_ASR_SECRET_KEY");
  if (raw === "openai" && !hasOpenAI) throw appError("ASR_ERROR", "OpenAI API Key 缺失", "请设置 OPENAI_API_KEY");
  if (raw === "custom" && !hasCustom) throw appError("ASR_ERROR", "自定义 ASR 地址缺失", "请设置 ASR_API_URL");
  if (raw === "tencent" || raw === "openai" || raw === "custom" || raw === "echo") return raw;
  throw appError("ASR_ERROR", "ASR_PROVIDER 配置无效", "可选值：auto / whisper / tencent / openai / custom / echo");
}

/** 当前部署是否具备真实 ASR 能力（供 /api/health 展示）。 */
export function asrStatus(): { configured: boolean; provider: AsrProvider | "none"; echoOnly: boolean } {
  try {
    const provider = configuredProvider();
    return { configured: provider !== "echo", provider, echoOnly: provider === "echo" };
  } catch {
    return { configured: false, provider: "none", echoOnly: false };
  }
}

// ── 本地免费 faster-whisper（Python 服务，无需任何密钥） ────────────────
async function recognizeWhisper(wavPath: string, fileName?: string): Promise<Omit<AsrResult, "durationMs">> {
  const url = whisperUrl();
  const language = String(process.env.ASR_LANGUAGE || "zh");
  const bytes = fs.readFileSync(wavPath);
  const form = new FormData();
  form.append("file", new Blob([bytes], { type: "audio/wav" }), fileName || "audio.wav");
  let res: Response;
  try {
    res = await fetch(`${url}?language=${encodeURIComponent(language)}`, {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(120_000),
    });
  } catch (e) {
    throw appError(
      "ASR_ERROR",
      "本地免费语音识别服务不可用",
      "请确认 asr_service.py 已启动（127.0.0.1:8791）；可改用 ASR_PROVIDER=tencent/openai",
    );
  }
  const json = (await res.json().catch(() => ({}))) as { text?: string; engine?: string; language?: string; error?: string };
  if (!res.ok || json.error) {
    log.warn("local whisper asr failed", { status: res.status, message: json.error });
    throw appError("ASR_ERROR", `本地语音识别失败：${json.error || `HTTP ${res.status}`}`, "请检查 asr_service.py 日志");
  }
  const text = String(json.text || "").trim();
  if (!text) throw appError("ASR_ERROR", "本地语音识别结果为空", "请检查音频是否为人声");
  return { text, provider: "whisper", engine: json.engine || "faster-whisper" };
}

// ── 腾讯云 ASR（TC3-HMAC-SHA256 签名，零额外依赖） ──────────────────────
function sha256Hex(data: string | Buffer): string {
  return crypto.createHash("sha256").update(data).digest("hex");
}

function hmac(key: string | Buffer, msg: string): Buffer {
  return crypto.createHmac("sha256", key).update(msg).digest();
}

function tencentHeaders(secretId: string, secretKey: string, payload: string, timestamp: number): Record<string, string> {
  const service = "asr";
  const host = "asr.tencentcloudapi.com";
  const endpoint = "tc3_request";
  const contentType = "application/json; charset=utf-8";
  const date = new Date(timestamp * 1000).toISOString().slice(0, 10);
  const credentialScope = `${date}/${service}/${endpoint}`;

  const canonicalHeaders = `content-type:${contentType}\nhost:${host}\n`;
  const signedHeaders = "content-type;host";
  const canonicalRequest = ["POST", "/", "", canonicalHeaders, signedHeaders, sha256Hex(payload)].join("\n");
  const stringToSign = ["TC3-HMAC-SHA256", String(timestamp), credentialScope, sha256Hex(canonicalRequest)].join("\n");

  const secretDate = hmac(Buffer.from(`TC3${secretKey}`, "utf8"), date);
  const secretService = hmac(secretDate, service);
  const secretSigning = hmac(secretService, endpoint);
  const signature = hmac(secretSigning, stringToSign).toString("hex");

  return {
    Authorization: `TC3-HMAC-SHA256 Credential=${secretId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
    "Content-Type": contentType,
    Host: host,
    "X-TC-Action": "SentenceRecognition",
    "X-TC-Timestamp": String(timestamp),
    "X-TC-Version": "2019-08-23",
    "X-TC-Region": String(process.env.TENCENT_ASR_REGION || "ap-guangzhou"),
  };
}

async function recognizeTencent(wavPath: string): Promise<Omit<AsrResult, "durationMs">> {
  const secretId = process.env.TENCENT_ASR_SECRET_ID!;
  const secretKey = process.env.TENCENT_ASR_SECRET_KEY!;
  const data = fs.readFileSync(wavPath);
  const timestamp = Math.floor(Date.now() / 1000);
  const engine = String(process.env.TENCENT_ASR_ENGINE || "16k_zh");
  const payloadObj = {
    ProjectId: 0,
    EngSerViceType: engine,
    SourceType: 1,
    VoiceFormat: "wav",
    Data: data.toString("base64"),
    DataLen: data.length,
    UsrAudioKey: crypto.randomUUID(),
    FilterDirty: 0,
    FilterModal: 0,
    FilterPunc: 0,
  };
  const payload = JSON.stringify(payloadObj);
  const res = await fetch("https://asr.tencentcloudapi.com/", {
    method: "POST",
    headers: tencentHeaders(secretId, secretKey, payload, timestamp),
    body: payload,
    signal: AbortSignal.timeout(120_000),
  });
  const json = (await res.json().catch(() => ({}))) as {
    Response?: { Result?: string; Error?: { Code?: string; Message?: string } };
  };
  const err = json.Response?.Error;
  if (!res.ok || err) {
    const msg = err?.Message || `HTTP ${res.status}`;
    log.warn("tencent asr failed", { code: err?.Code, message: msg });
    throw appError("ASR_ERROR", `腾讯云语音识别失败：${msg}`, err?.Code || "请检查凭证、引擎模型与音频内容");
  }
  const text = String(json.Response?.Result || "").trim();
  if (!text) throw appError("ASR_ERROR", "腾讯云语音识别结果为空", "可尝试更清晰的语音或换用 16k_zh 引擎");
  return { text, provider: "tencent", engine };
}

// ── OpenAI / 兼容 Whisper 接口 ──────────────────────────────────────────
async function recognizeOpenAI(wavPath: string, fileName?: string): Promise<Omit<AsrResult, "durationMs">> {
  const key = process.env.OPENAI_API_KEY!;
  const base = String(process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, "");
  const model = String(process.env.OPENAI_ASR_MODEL || "whisper-1");
  const language = String(process.env.ASR_LANGUAGE || "zh");
  const bytes = fs.readFileSync(wavPath);
  const form = new FormData();
  form.append("file", new Blob([bytes], { type: "audio/wav" }), fileName || "audio.wav");
  form.append("model", model);
  form.append("language", language);
  const res = await fetch(`${base}/audio/transcriptions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}` },
    body: form,
    signal: AbortSignal.timeout(120_000),
  });
  const json = (await res.json().catch(() => ({}))) as { text?: string; error?: { message?: string } };
  if (!res.ok || json.error) {
    log.warn("openai asr failed", { status: res.status, message: json.error?.message });
    throw appError("ASR_ERROR", `Whisper 识别失败：${json.error?.message || `HTTP ${res.status}`}`, "请检查 OPENAI_API_KEY 与模型权限");
  }
  const text = String(json.text || "").trim();
  if (!text) throw appError("ASR_ERROR", "Whisper 识别结果为空", "请检查音频是否为有效人声");
  return { text, provider: "openai", engine: model };
}

// ── 自定义兼容接口（自建 whisper.cpp / faster-whisper / 其他云 ASR） ────
async function recognizeCustom(wavPath: string, fileName?: string): Promise<Omit<AsrResult, "durationMs">> {
  const url = process.env.ASR_API_URL!;
  const apiKey = process.env.ASR_API_KEY || "";
  const language = String(process.env.ASR_LANGUAGE || "zh");
  const bytes = fs.readFileSync(wavPath);
  const form = new FormData();
  form.append("file", new Blob([bytes], { type: "audio/wav" }), fileName || "audio.wav");
  form.append("language", language);
  const headers: Record<string, string> = {};
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  const res = await fetch(url, { method: "POST", headers, body: form, signal: AbortSignal.timeout(120_000) });
  const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    log.warn("custom asr failed", { status: res.status });
    throw appError("ASR_ERROR", `自定义 ASR 失败：HTTP ${res.status}`, "请检查 ASR_API_URL 与鉴权配置");
  }
  const nested = json.result as Record<string, unknown> | undefined;
  const data = json.data as Record<string, unknown> | undefined;
  const text = String(json.text ?? nested?.text ?? data?.text ?? "").trim();
  if (!text) throw appError("ASR_ERROR", "自定义 ASR 未返回文字", "请确认接口返回 { text: string }");
  return { text, provider: "custom", engine: url };
}

/**
 * 语音转文字主入口。
 *
 * 上游只需给出本地音频文件路径；本函数负责统一转 16k WAV、选择后端并返回文字。
 * 没有配置任何真实 ASR 时，必须显式 ASR_PROVIDER=echo 才会走演示模式，
 * 避免生产环境把占位文字当真实识别结果发出去。
 */
export async function transcribeAudio(
  inputPath: string,
  meta?: { fileName?: string; contentType?: string },
): Promise<AsrResult> {
  const started = Date.now();
  const provider = configuredProvider();

  if (provider === "echo") {
    const base = path.basename(meta?.fileName || inputPath).replace(/\.[^.]+$/, "");
    return {
      text: `[演示识别] ${base} 的语音内容（未配置真实 ASR 后端）`,
      provider: "echo",
      engine: "echo",
      durationMs: Date.now() - started,
    };
  }

  const wav = await toWav16k(inputPath);
  try {
    let result: Omit<AsrResult, "durationMs">;
    switch (provider) {
      case "whisper":
        result = await recognizeWhisper(wav.path, meta?.fileName);
        break;
      case "tencent":
        result = await recognizeTencent(wav.path);
        break;
      case "openai":
        result = await recognizeOpenAI(wav.path, meta?.fileName);
        break;
      case "custom":
        result = await recognizeCustom(wav.path, meta?.fileName);
        break;
      default:
        throw appError("ASR_ERROR", "未知的 ASR 后端", "请检查 ASR_PROVIDER 配置");
    }
    return { ...result, durationMs: Date.now() - started };
  } finally {
    wav.cleanup();
  }
}
