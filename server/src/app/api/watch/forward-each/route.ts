import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { appError } from "@/lib/errors";
import { config, ensureDirs } from "@/lib/config";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { cacheInbound, getCached, outPathFor, sanitizeName } from "@/server/media";
import { sendMedia, sendText } from "@/server/platformManager";
import { ensureConversation, getMessagesByIds, parseConversationId, type Scope } from "@/server/repo";
import { watchMediaKind } from "@/server/watchMedia";
import type { SendMediaOptions } from "@/server/botManager";
import type { AttachmentMeta, MessageRow } from "@/db/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 手表端「多选消息 → 逐条转发」入口。
 *
 * 与 /api/watch/forward-send 的「合并聊天记录」不同：这里按勾选顺序把每条消息
 * 发到目标会话。文字走 sendText；图片/视频/语音/文件优先从入站缓存或出站缓存
 * 找到原始文件，复制到出站目录后走 sendMedia 重新上传，目标 QQ 聊天里可直接
 * 显示原媒体。媒体不可用或平台不支持时降级成可见提示文字。
 *
 * body: { conversationId, messageIds: string[], title? }
 * 返回: { total, sent, skipped, failed, mediaSent, error? }
 */
const MAX_MESSAGES = 60;
const MAX_TEXT = 1000;
const GAP_MS = 350;

type MediaKind = NonNullable<SendMediaOptions["kind"]>;

function cleanText(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function fmtSize(size?: number | null): string {
  const n = Number(size || 0);
  if (!Number.isFinite(n) || n <= 0) return "";
  if (n < 1024) return `${Math.round(n)}B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)}KB`;
  return `${(n / 1024 / 1024).toFixed(1)}MB`;
}

function extOf(name: string, contentType: string): string {
  const ext = path.extname(name).toLowerCase();
  if (ext) return ext;
  const mime = contentType.split(";")[0].trim().toLowerCase();
  const table: Record<string, string> = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/gif": ".gif",
    "image/webp": ".webp",
    "video/mp4": ".mp4",
    "audio/mpeg": ".mp3",
    "audio/wav": ".wav",
    "audio/x-wav": ".wav",
    "audio/amr": ".amr",
    "audio/silk": ".silk",
    "text/plain": ".txt",
  };
  return table[mime] || "";
}

function mediaKindOf(att: AttachmentMeta): MediaKind | null {
  const kind = watchMediaKind(att);
  if (kind === "image") return "image";
  if (kind === "video") return "video";
  if (kind === "audio") return "voice";
  if (kind === "file" || kind === "text") return "file";
  return null;
}

function attachmentLabels(message: MessageRow): string[] {
  const attachments = (Array.isArray(message.attachments) ? message.attachments : []) as AttachmentMeta[];
  if (!attachments.length) return [];

  const counts: Record<"image" | "video" | "audio" | "text" | "file", number> = {
    image: 0,
    video: 0,
    audio: 0,
    text: 0,
    file: 0,
  };
  const files: string[] = [];
  let asr = "";

  for (const att of attachments) {
    const kind = watchMediaKind(att);
    counts[kind]++;
    if (kind === "audio" && att.asrText && !asr) asr = cleanText(att.asrText, 80);
    if (kind === "file" || kind === "text") {
      const name = cleanText(att.filename || "附件", 40);
      const size = fmtSize(att.size);
      files.push(`[${kind === "text" ? "文本文件" : "文件"}] ${name}${size ? ` · ${size}` : ""}`);
    }
  }

  const labels: string[] = [];
  if (counts.image) labels.push(counts.image === 1 ? "[图片]" : `[图片×${counts.image}]`);
  if (counts.video) labels.push(counts.video === 1 ? "[视频]" : `[视频×${counts.video}]`);
  if (counts.audio) labels.push(asr ? `[语音] ${asr}` : counts.audio === 1 ? "[语音]" : `[语音×${counts.audio}]`);
  for (const file of files.slice(0, 3)) labels.push(file);
  if (files.length > 3) labels.push(`[另有 ${files.length - 3} 个文件]`);
  return labels;
}

function senderPrefixOf(message: MessageRow): string {
  const sender = cleanText(message.senderName, 16);
  return message.direction === "in" ? `【转发 ${sender || "对方"}】` : "【转发】";
}

/** 消息文字正文（不含媒体占位），用于真实媒体发送前先发文字。 */
function forwardBodyOf(message: MessageRow): string {
  const msgType = String(message.msgType || "text");
  if (msgType === "system") return "";

  let body = cleanText(message.text, MAX_TEXT);
  if (msgType === "forward") {
    try {
      const card = JSON.parse(String(message.text || "")) as { title?: unknown };
      body = `[聊天记录] ${cleanText(card.title, 80) || "聊天记录"}`;
    } catch {
      body = "[聊天记录]";
    }
  }
  if (msgType === "keyboard" && !body) body = "[按钮消息]";
  return body;
}

interface LocalMediaFile {
  localPath: string;
  localId: string;
  fileName: string;
  contentType: string;
  size: number;
}

async function resolveLocalFile(userId: string, message: MessageRow, index: number, att: AttachmentMeta): Promise<LocalMediaFile | null> {
  let srcPath = "";
  let localId = "";
  let cached: { path: string; contentType: string; size: number } | null = null;

  if (att.localId) {
    const out = outPathFor(att.localId);
    if (out && fs.existsSync(out)) {
      srcPath = out;
      localId = att.localId;
    }
  }

  if (!srcPath) {
    cached = getCached(message.id, index);
    if (cached && fs.existsSync(cached.path)) srcPath = cached.path;
  }

  if (!srcPath && att.url) {
    let getToken: (() => Promise<string>) | undefined;
    try {
      const { requireBot } = await import("@/server/botManager");
      getToken = () => requireBot(userId).api.getToken();
    } catch {
      /* 公共下载地址无需 token */
    }
    try {
      cached = await cacheInbound(message.id, index, att.url, att.contentType || "application/octet-stream", getToken);
      if (cached && fs.existsSync(cached.path)) srcPath = cached.path;
    } catch {
      return null;
    }
  }

  if (!srcPath || !fs.existsSync(srcPath)) return null;

  const baseName = cleanText(att.filename || `attachment-${index + 1}`, 80) || `attachment-${index + 1}`;
  const fileName = sanitizeName(baseName);
  const contentType = att.contentType || cached?.contentType || "application/octet-stream";

  let size = Number(att.size || cached?.size || 0);
  if (!Number.isFinite(size) || size <= 0) {
    try {
      size = fs.statSync(srcPath).size;
    } catch {
      size = 0;
    }
  }

  // 入站缓存文件不在出站目录里：复制一份并生成新的 localId，
  // 这样转发成功的消息在本机手表端也能正常预览。
  if (!localId) {
    ensureDirs();
    localId = randomUUID();
    const target = path.join(config.outDir, `${localId}${extOf(fileName, contentType)}`);
    try {
      if (path.resolve(srcPath) !== path.resolve(target)) fs.copyFileSync(srcPath, target);
      srcPath = target;
    } catch {
      return null;
    }
  }

  return { localPath: srcPath, localId, fileName, contentType, size };
}

export async function POST(req: Request) {
  try {
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      conversationId?: string;
      messageIds?: string[];
      title?: string;
    };

    const conversationId = String(body.conversationId || "").trim();
    if (!conversationId) throw appError("INVALID_REQUEST", "缺少目标会话", "");

    const parsed = parseConversationId(conversationId);
    if (!parsed) throw appError("INVALID_REQUEST", "会话 ID 格式不正确", "");

    const ids = Array.from(
      new Set(
        (Array.isArray(body.messageIds) ? body.messageIds : [])
          .map((id) => String(id || "").trim())
          .filter(Boolean),
      ),
    ).slice(0, MAX_MESSAGES);
    if (!ids.length) throw appError("INVALID_REQUEST", "请先选择要转发的消息", "");

    const rows = await getMessagesByIds(user.id, ids);
    const byId = new Map(rows.map((row) => [row.id, row]));
    const ordered = ids.map((id) => byId.get(id)).filter((row): row is MessageRow => !!row);
    if (!ordered.length) throw appError("INVALID_REQUEST", "所选消息不存在", "");

    await ensureConversation(user.id, {
      id: conversationId,
      scope: parsed.scope as Scope,
      peerId: parsed.peerId,
      title: cleanText(body.title, 60) || parsed.peerId,
    });

    let sent = 0;
    let skipped = 0;
    let failed = 0;
    let mediaSent = 0;
    let firstError = "";

    const recordError = (err: unknown) => {
      if (!firstError) firstError = err instanceof Error ? err.message : "发送失败";
    };

    for (let i = 0; i < ordered.length; i++) {
      const message = ordered[i];
      const attachments = (Array.isArray(message.attachments) ? message.attachments : []) as AttachmentMeta[];
      const prefix = senderPrefixOf(message);
      const bodyText = forwardBodyOf(message);
      let okForMessage = false;
      let mediaFailed = false;

      // 文字先发，保证图片/语音上传失败时也不丢正文。
      if (bodyText) {
        try {
          await sendText(user.id, parsed.scope as Scope, parsed.peerId, { text: `${prefix}${bodyText}`.slice(0, MAX_TEXT) });
          okForMessage = true;
        } catch (err) {
          recordError(err);
        }
      }

      for (let idx = 0; idx < attachments.length; idx++) {
        const att = attachments[idx];
        const kind = mediaKindOf(att);
        if (!kind) continue;

        const file = await resolveLocalFile(user.id, message, idx, att);
        if (!file) {
          mediaFailed = true;
          continue;
        }

        try {
          await sendMedia(user.id, parsed.scope as Scope, parsed.peerId, {
            localPath: file.localPath,
            localId: file.localId,
            fileName: file.fileName,
            contentType: file.contentType,
            size: file.size,
            kind,
          });
          mediaSent++;
          okForMessage = true;
        } catch (err) {
          mediaFailed = true;
          recordError(err);
        }
        await new Promise((resolve) => setTimeout(resolve, 200));
      }

      // 没有任何媒体成功、也没有正文时，至少发一条可见占位。
      const labels = mediaFailed ? attachmentLabels(message) : [];
      if (!okForMessage) {
        const fallback = labels.length
          ? `${prefix}${labels.join(" ")}`.slice(0, MAX_TEXT)
          : bodyText
            ? `${prefix}${bodyText}`.slice(0, MAX_TEXT)
            : `${prefix}[消息]`;
        try {
          await sendText(user.id, parsed.scope as Scope, parsed.peerId, { text: fallback });
          okForMessage = true;
        } catch (err) {
          recordError(err);
        }
      } else if (mediaFailed && labels.length) {
        // 正文已发、部分媒体失败时，补一条提示，避免用户以为漏发。
        try {
          await sendText(user.id, parsed.scope as Scope, parsed.peerId, {
            text: `${prefix}${labels.join(" ")}`.slice(0, MAX_TEXT),
          });
        } catch (err) {
          recordError(err);
        }
      }

      if (okForMessage) sent++;
      else failed++;

      if (i < ordered.length - 1) await new Promise((resolve) => setTimeout(resolve, GAP_MS));
    }

    return ok({
      total: ordered.length,
      sent,
      skipped,
      failed,
      mediaSent,
      ...(firstError ? { error: firstError } : {}),
    });
  } catch (err) {
    return fail(err);
  }
}
