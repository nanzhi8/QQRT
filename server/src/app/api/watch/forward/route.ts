import { appError } from "@/lib/errors";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { getMessage } from "@/server/repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 手表合并转发消息展开：返回卡片子消息数组（含真实媒体块）。
 *
 * 输出结构：
 *   { title, source: "other"|"self", items: [{
 *       sender, text, hint, msgType,
 *       blocks: [
 *         { type: "text", text },                                  // Markdown 原文
 *         { type: "image", proxyUrl, zoomUrl, filename? },          // 真实图片
 *         { type: "video", coverUrl, seqUrl, filename? },           // 真实视频（封面 + 逐帧）
 *         { type: "file", filename, size?, url? },                  // 文件名
 *         { type: "forward", title, items }                         // 内嵌聊天记录
 *       ]
 *   }] }
 *
 * 兼容两种卡片来源：
 *  1) 手表端自己合并转发的卡片：items = [{ out, name, text, time, attachments?, msgType?, nested? }]
 *  2) 别人发来的 QQ 原生合并转发（msgType=102 解析）：
 *     items = [{ sender, text, msgType, attachments, nested }]
 * 同时保留 sender/text/hint 平铺字段，旧版手表端也能正常显示。
 */

export type DisplayBlock =
  | { type: "text"; text: string }
  | { type: "image"; proxyUrl: string; zoomUrl: string; filename?: string }
  | { type: "video"; coverUrl: string; seqUrl: string; filename?: string }
  | { type: "file"; filename: string; size?: string; url?: string }
  | { type: "forward"; title: string; items: DisplayItem[] };

export interface DisplayItem {
  sender: string;
  text: string;
  hint: string;
  msgType: string;
  blocks: DisplayBlock[];
}

function mediaUrl(mode: string, url: string, extra = ""): string {
  return `/api/watch/forward-media?m=${mode}&url=${encodeURIComponent(url)}${extra}`;
}

function formatSize(size: unknown): string {
  const n = Number(size);
  if (!Number.isFinite(n) || n <= 0) return "";
  if (n < 1024) return `${n}B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)}KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)}MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(1)}GB`;
}

function labelOf(att: Record<string, unknown>): string {
  const name = String(att.filename || "").trim();
  const sz = formatSize(att.size ?? att.filesize ?? att.file_size);
  if (name && sz) return `${name} · ${sz}`;
  return name || sz;
}

function filenameFromUrl(url: string): string {
  try {
    const p = new URL(url).pathname;
    const base = decodeURIComponent(p.split("/").pop() || "");
    return /^[A-Za-z0-9._\-\u4e00-\u9fa5]{1,80}$/.test(base) ? base : "";
  } catch {
    return "";
  }
}

/** 附件类型归一：image / video / file / audio */
function kindOf(att: Record<string, unknown>): "image" | "video" | "file" | "audio" {
  const type = String(att.type || att.kind || att.msgType || "").toLowerCase();
  const url = String(att.url || "");
  const fn = String(att.filename || "").toLowerCase();
  if (/image|pic|photo|图片/.test(type) || /\.(jpg|jpeg|png|gif|webp|bmp)(\?|$)/i.test(url) || /\.(jpg|jpeg|png|gif|webp|bmp)$/.test(fn)) return "image";
  if (/video|视频/.test(type) || /\.(mp4|mov|webm|mkv|avi|m4v)(\?|$)/i.test(url) || /\.(mp4|mov|webm|mkv|avi)$/.test(fn)) return "video";
  if (/audio|voice|语音|音频/.test(type) || /\.(mp3|wav|silk|amr|ogg|m4a)(\?|$)/i.test(url)) return "audio";
  return "file";
}

function normalizeItem(raw: unknown, depth = 0): DisplayItem | null {
  if (!raw || typeof raw !== "object" || depth > 3) return null;
  const it = raw as Record<string, unknown>;

  const sender = String(it.sender ?? it.name ?? "").trim();
  let text = String(it.text ?? "").trim();
  const selfTime = String(it.time ?? "").trim();
  if (selfTime && !sender.includes(selfTime)) text = text ? `${text} · ${selfTime}` : selfTime;
  const msgType = String(it.msgType ?? "").trim();
  const blocks: DisplayBlock[] = [];
  const hints: string[] = [];

  if (text) blocks.push({ type: "text", text });

  // 附件（图片 / 视频 / 文件 / 语音）
  const rawAtts = Array.isArray(it.attachments) ? it.attachments : [];
  for (const a of rawAtts) {
    if (!a || typeof a !== "object") continue;
    const att = a as Record<string, unknown>;
    const url = String(att.url || "").trim();
    const kind = kindOf(att);
    const label = labelOf(att);
    if (kind === "image" && /^https?:\/\//i.test(url)) {
      blocks.push({
        type: "image",
        proxyUrl: mediaUrl("image", url, "&p=360"),
        zoomUrl: mediaUrl("image", url, "&p=480"),
        filename: String(att.filename || "") || undefined,
      });
    } else if (kind === "video" && /^https?:\/\//i.test(url)) {
      blocks.push({
        type: "video",
        coverUrl: mediaUrl("cover", url),
        seqUrl: encodeURIComponent(mediaUrl("seq", url)),
        filename: String(att.filename || "") || undefined,
      });
    } else if (kind === "audio") {
      hints.push("[语音]");
    } else {
      const fn = String(att.filename || "").trim() || filenameFromUrl(url) || "文件";
      blocks.push({ type: "file", filename: fn, size: formatSize(att.size ?? att.filesize ?? att.file_size) || undefined, url: url || undefined });
      hints.push(label ? `[文件] ${label}` : `[文件] ${fn}`);
    }
  }

  // 正文里夹带裸图片/视频 URL（部分网关只把链接写在 desc 里）
  if (!rawAtts.length && text) {
    const urls = text.match(/https?:\/\/[^\s<>"'\[\]】]+/gi) || [];
    for (const u0 of urls.slice(0, 4)) {
      const u = u0.replace(/[.,;!?]+$/, "");
      if (/\.(jpg|jpeg|png|gif|webp|bmp)(\?|$)/i.test(u)) {
        blocks.push({ type: "image", proxyUrl: mediaUrl("image", u, "&p=360"), zoomUrl: mediaUrl("image", u, "&p=480") });
      } else if (/\.(mp4|mov|webm|mkv|avi|m4v)(\?|$)/i.test(u)) {
        blocks.push({ type: "video", coverUrl: mediaUrl("cover", u), seqUrl: encodeURIComponent(mediaUrl("seq", u)) });
      }
    }
  }

  // 内嵌聊天记录（nested 或 msgType=forward/102）
  const nestedRaw = Array.isArray(it.nested) ? it.nested : null;
  if (nestedRaw && depth < 3) {
    const sub: DisplayItem[] = [];
    for (const n of nestedRaw) {
      const ni = normalizeItem(n, depth + 1);
      if (ni) sub.push(ni);
      if (sub.length >= 60) break;
    }
    if (sub.length) {
      blocks.push({ type: "forward", title: String(it.title || "内嵌聊天记录").slice(0, 40), items: sub });
      hints.push(`[含 ${sub.length} 条聊天记录]`);
    }
  }

  if (!text && !blocks.length && !hints.length) return null;
  return {
    sender,
    text,
    hint: hints.join(" "),
    msgType: msgType || (blocks.some((b) => b.type === "forward") ? "forward" : ""),
    blocks,
  };
}

export async function GET(req: Request) {
  try {
    const user = await requireUser(req);
    const url = new URL(req.url);
    const messageId = url.searchParams.get("messageId") || "";
    if (!messageId) throw appError("INVALID_REQUEST", "缺少消息 ID", "");
    const message = await getMessage(user.id, messageId);
    if (!message) throw appError("INVALID_REQUEST", "消息不存在", "");
    if (message.msgType !== "forward") throw appError("INVALID_REQUEST", "该消息不是合并转发", "");

    let card: { title?: string; items?: unknown[]; unparsed?: boolean } = {};
    try {
      card = JSON.parse(message.text || "{}") as { title?: string; items?: unknown[]; unparsed?: boolean };
    } catch {
      card = {};
    }

    const rawItems = Array.isArray(card.items) ? card.items : [];
    const items: DisplayItem[] = [];
    for (const raw of rawItems) {
      const norm = normalizeItem(raw);
      if (norm) items.push(norm);
      if (items.length >= 60) break; // 手表端上限，防止 UI 过载
    }

    return ok({
      title: card.title || "[聊天记录]",
      items,
      unparsed: !!card.unparsed || items.length === 0,
      source: message.direction === "in" ? "other" : "self",
    });
  } catch (e) {
    return fail(e, 404);
  }
}
