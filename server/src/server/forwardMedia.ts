import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { config, ensureDirs } from "@/lib/config";
import { appError } from "@/lib/errors";

const execFileAsync = promisify(execFile);

/**
 * 聊天记录（合并转发卡片）里的远程图片/视频代理管道。
 *
 * 手表端不能稳定直连 QQ CDN（证书/联网权限/大图解码 OOM 均会失败），
 * 所以由服务端下载、限流、校验地址后统一转成 Vela 安全的小图/逐帧序列：
 * - 图片/封面：≤480px、≤100KB JPEG（与 /api/watch/zoom 一致）；
 * - 视频：按 0.6s/帧（动图 10fps）抽 ≤90 帧、≤240px JPEG，供 Viewer mode=seq 逐帧播放；
 * - 所有产物按 URL 哈希落盘缓存，重复展开不重复下载/转码。
 */

function cacheRoot(): string {
  ensureDirs();
  const dir = path.join(config.watchDir, "forward");
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function hashOf(raw: string): string {
  // Node 内置 crypto，避免额外依赖
  return crypto.createHash("sha256").update(raw).digest("hex").slice(0, 32);
}

/** 阻止代理被当成内网探测跳板（SSRF）。 */
export function assertSafeForwardUrl(raw: string): URL {
  let u: URL;
  try {
    u = new URL(String(raw || "").trim());
  } catch {
    throw appError("INVALID_REQUEST", "无效的媒体地址", "");
  }
  if (u.protocol !== "http:" && u.protocol !== "https:") {
    throw appError("INVALID_REQUEST", "仅支持 http/https 媒体地址", "");
  }
  const host = u.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (!host || host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) {
    throw appError("INVALID_REQUEST", "不允许访问该地址", "");
  }
  // IPv4 私有/保留段
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (m) {
    const a = Number(m[1]), b = Number(m[2]);
    if (
      a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    ) {
      throw appError("INVALID_REQUEST", "不允许访问内网地址", "");
    }
  }
  // IPv6 回环 / 唯一本地 / 链路本地 / IPv4 映射
  if (host.includes(":") || host.startsWith("::") || host === "::1" || host.startsWith("fc") || host.startsWith("fd") || host.startsWith("fe80")) {
    throw appError("INVALID_REQUEST", "不允许访问该地址", "");
  }
  return u;
}

interface Downloaded {
  path: string;
  contentType: string;
}

/** 下载并缓存原始媒体（≤20MB、15s 超时）。 */
export async function fetchForwardMedia(url: string): Promise<Downloaded> {
  const u = assertSafeForwardUrl(url);
  const key = hashOf(u.toString());
  const root = cacheRoot();
  // 以常见扩展名落盘，便于 ffmpeg 识别容器；扩展名仅作提示，ffmpeg 以内容为准
  const extFromPath = path.extname(u.pathname).toLowerCase();
  const ext = /^\.(jpg|jpeg|png|gif|webp|bmp|mp4|mov|m4v|webm|mkv|avi)$/.test(extFromPath) ? extFromPath : ".bin";
  const out = path.join(root, `${key}${ext}`);
  const meta = path.join(root, `${key}.json`);
  if (fs.existsSync(out) && fs.statSync(out).size > 0) {
    let contentType = "application/octet-stream";
    try { contentType = JSON.parse(fs.readFileSync(meta, "utf8")).contentType || contentType; } catch {}
    return { path: out, contentType };
  }

  const res = await fetch(u.toString(), {
    redirect: "follow",
    signal: AbortSignal.timeout(15_000),
    headers: { "User-Agent": "Mozilla/5.0 QQRT-Watch/4.14.51" },
  });
  if (!res.ok) throw appError("MEDIA_ERROR", `媒体下载失败(${res.status})`, "");
  const ct = String(res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
  if (ct && /^text\/html/.test(ct)) throw appError("MEDIA_ERROR", "媒体地址返回网页而非文件", "");
  const buf = Buffer.from(await res.arrayBuffer());
  if (!buf.length || buf.length > 20 * 1024 * 1024) {
    throw appError("MEDIA_ERROR", "媒体文件过大或为空", "");
  }
  const tmp = `${out}.tmp-${Date.now()}`;
  fs.writeFileSync(tmp, buf);
  try { fs.renameSync(tmp, out); } catch { fs.unlinkSync(tmp); }
  fs.writeFileSync(meta, JSON.stringify({ contentType: ct, size: buf.length }));
  return { path: out, contentType: ct };
}

/** 用 ffmpeg 把任意图片/视频首帧压成 ≤maxPx、≤maxBytes 的安全 JPEG。 */
async function encodeJpeg(input: string, maxPx: number, maxBytes: number, outBase: string, skipSeconds = 0): Promise<string> {
  const out = `${outBase}.jpg`;
  if (fs.existsSync(out) && fs.statSync(out).size > 0 && fs.statSync(out).size <= maxBytes) return out;
  const plans: Array<{ px: number; q: number }> = [];
  for (const q of [6, 8, 10, 12, 16, 20, 24]) plans.push({ px: maxPx, q });
  for (const px of [Math.round(maxPx * 0.75), 120]) {
    if (px >= maxPx) continue;
    for (const q of [10, 16, 22]) plans.push({ px, q });
  }
  let lastErr = "";
  for (const plan of plans) {
    const tmp = `${outBase}.tmp-${Date.now()}.jpg`;
    const vf = `scale='min(${plan.px},iw)':'min(${plan.px},ih)':force_original_aspect_ratio=decrease`;
    const args = ["-y"];
    if (skipSeconds > 0) args.push("-ss", String(skipSeconds));
    args.push("-i", input, "-vf", vf, "-frames:v", "1", "-q:v", String(plan.q), "-f", "image2", tmp);
    try {
      await execFileAsync("ffmpeg", args, { timeout: 60_000, maxBuffer: 8 * 1024 * 1024 });
      const size = fs.statSync(tmp).size;
      if (size > 0 && size <= maxBytes) {
        try { fs.renameSync(tmp, out); } catch { fs.unlinkSync(tmp); }
        return out;
      }
    } catch (e) {
      lastErr = String(e);
    } finally {
      try { if (fs.existsSync(tmp)) fs.unlinkSync(tmp); } catch {}
    }
  }
  throw appError("MEDIA_ERROR", lastErr ? "媒体转码失败" : "媒体体积超限", "");
}

/** 聊天记录内的图片 → 手表可显示的 JPEG。 */
export async function forwardImageJpeg(url: string, maxPx = 480): Promise<string> {
  const u = assertSafeForwardUrl(url).toString();
  const key = hashOf(u);
  const outBase = path.join(cacheRoot(), `${key}.i${maxPx}`);
  const dl = await fetchForwardMedia(u);
  return encodeJpeg(dl.path, maxPx, 100 * 1024, outBase);
}

/** 聊天记录内的视频封面（首帧）→ 手表可显示的 JPEG。 */
export async function forwardVideoCover(url: string): Promise<string> {
  const u = assertSafeForwardUrl(url).toString();
  const key = hashOf(u);
  const outBase = path.join(cacheRoot(), `${key}.cover`);
  const dl = await fetchForwardMedia(u);
  return encodeJpeg(dl.path, 480, 100 * 1024, outBase, 0);
}

export interface ForwardVideoSeq {
  count: number;
  intervalMs: number;
  width: number;
  height: number;
}

/** 聊天记录内的视频/动图 → 逐帧序列清单（与 /api/watch/video-seq 同协议）。 */
export async function forwardVideoSeq(url: string): Promise<ForwardVideoSeq> {
  const u = assertSafeForwardUrl(url).toString();
  const key = hashOf(u);
  const dir = path.join(cacheRoot(), `${key}-seq`);
  const metaPath = path.join(dir, "meta.json");
  if (fs.existsSync(metaPath)) {
    try {
      const m = JSON.parse(fs.readFileSync(metaPath, "utf8")) as ForwardVideoSeq;
      if (m.count > 0 && fs.existsSync(path.join(dir, "000.jpg"))) return m;
    } catch {}
  }
  const dl = await fetchForwardMedia(u);
  const animated = /\.(gif|apng|webp)$/i.test(dl.path) || /^image\/(gif|webp|apng)/i.test(dl.contentType);
  let duration = 0;
  try {
    const out = await execFileAsync("ffprobe", [
      "-v", "error", "-show_entries", "format=duration",
      "-of", "default=nw=1:nk=1", dl.path,
    ], { timeout: 30_000, maxBuffer: 4 * 1024 * 1024 });
    duration = Math.max(0, Number(out.stdout.trim()) || 0);
  } catch {}
  const target = animated ? 0.1 : 0.6;
  const maxFrames = 90;
  const step = duration > target * maxFrames ? duration / maxFrames : target;
  const fps = 1 / step;
  const side = 240;
  fs.mkdirSync(dir, { recursive: true });
  try { for (const f of fs.readdirSync(dir)) if (/\.jpg$/.test(f)) fs.unlinkSync(path.join(dir, f)); } catch {}
  const vf = `fps=${fps.toFixed(5)},scale=${side}:${side}:force_original_aspect_ratio=decrease`;
  try {
    await execFileAsync("ffmpeg", [
      "-y", "-i", dl.path, "-vf", vf,
      "-q:v", "6", "-start_number", "0", "-f", "image2", path.join(dir, "%03d.jpg"),
    ], { timeout: 180_000, maxBuffer: 16 * 1024 * 1024 });
  } catch {
    throw appError("MEDIA_ERROR", "逐帧生成失败", "请稍后重试");
  }
  const frames = fs.readdirSync(dir).filter((f) => /^\d+\.jpg$/.test(f)).sort();
  if (!frames.length) throw appError("MEDIA_ERROR", "逐帧生成失败", "请稍后重试");
  const meta: ForwardVideoSeq = {
    count: frames.length,
    intervalMs: animated ? 100 : 260,
    width: side,
    height: side,
  };
  fs.writeFileSync(metaPath, JSON.stringify(meta));
  return meta;
}

/** 取逐帧序列中某一帧（0-based）的落盘路径。 */
export function forwardVideoFramePath(url: string, frame: number): string {
  const idx = Number(frame);
  if (!Number.isInteger(idx) || idx < 0 || idx >= 90) throw appError("INVALID_REQUEST", "无效的帧序号", "");
  const key = hashOf(assertSafeForwardUrl(url).toString());
  const p = path.join(cacheRoot(), `${key}-seq`, `${String(idx).padStart(3, "0")}.jpg`);
  if (!fs.existsSync(p)) throw appError("INVALID_REQUEST", "帧不存在", "");
  return p;
}
