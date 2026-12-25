import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { config } from "@/lib/config";
import { sendMedia } from "@/server/platformManager";
import { getMessage, parseConversationId, type Scope } from "@/server/repo";
import { watchMessageJson } from "@/server/watch";
import { processWatchImage, processWatchVideoFrames, watchMediaKind } from "@/server/watchMedia";
import { fail, ok, requireUser } from "@/server/httpUtil";
import type { MessageRow } from "@/db/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const execFileP = promisify(execFile);

interface ComposeItem {
  out?: boolean;
  name?: string;
  text?: string;
  time?: string;
  media?: { messageId?: string; index?: number; kind?: string };
  mediaPath?: string;
  mediaKind?: string;
}

/**
 * 把选中的多条消息合成一张图片，并发送（或仅返回本地预览）。
 * body: { items: ComposeItem[], title?, conversationId?, replyTo? }
 * - 不带 conversationId：只合成，返回 { localId, url } 供手表预览；
 * - 带 conversationId：合成后走统一 sendMedia 发送，返回 { message }。
 */
export async function POST(req: Request) {
  try {
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      items?: ComposeItem[];
      title?: string;
      conversationId?: string;
      replyTo?: string | null;
    };
    const items = (body.items || []).slice(0, 60);
    if (!items.length) return fail(new Error("没有选中的消息"), 400);

    // 把选中的图片/视频消息解析成真实画面文件，交给合成脚本画进截图里
    const renderItems: ComposeItem[] = [];
    for (const it of items) {
      const item: ComposeItem = { ...it };
      const media = it.media;
      const mid = media ? String(media.messageId || "") : "";
      const idx = media && media.index !== undefined ? Number(media.index) : -1;
      if (mid && Number.isInteger(idx) && idx >= 0) {
        try {
          const msg = await getMessage(user.id, mid);
          const att = msg && msg.attachments && msg.attachments[idx];
          if (msg && att) {
            const kind = watchMediaKind(att);
            if (media?.kind === "image" && kind === "image") {
              const img = await processWatchImage(msg, idx, att);
              item.mediaPath = img.path;
              item.mediaKind = "image";
            } else if (media?.kind === "video" && kind === "video") {
              const frames = await processWatchVideoFrames(msg, idx, att);
              item.mediaPath = frames.path;
              item.mediaKind = "video";
            }
          }
        } catch {
          /* 单条媒体解析失败时退回纯文本，不影响其它消息 */
        }
      }
      renderItems.push(item);
    }

    const localId = crypto.randomUUID();
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "qqrt-compose-"));
    const metaPath = path.join(tmpDir, "meta.json");
    const outPath = path.join(tmpDir, `${localId}.png`);
    fs.writeFileSync(
      metaPath,
      JSON.stringify({ title: body.title || "聊天记录", items: renderItems, output: outPath }),
      "utf8",
    );

    const script = path.join(process.cwd(), "scripts", "compose_chat.py");
    try {
      await execFileP("python3", [script, metaPath], { timeout: 30000 });
    } catch (e) {
      return fail(new Error("图片合成失败：" + (e instanceof Error ? e.message : String(e))), 500);
    }
    if (!fs.existsSync(outPath)) return fail(new Error("图片合成未产出文件"), 500);
    const buf = fs.readFileSync(outPath);

    const conversationId = body.conversationId || "";
    if (!conversationId) {
      // 仅预览：存到出站目录，返回可访问 URL
      fs.mkdirSync(config.outDir, { recursive: true });
      fs.writeFileSync(path.join(config.outDir, `${localId}.png`), buf);
      fs.rmSync(tmpDir, { recursive: true, force: true });
      return ok({ localId, url: `/api/watch/media-file/${localId}.png`, bytes: buf.length });
    }

    const parsed = parseConversationId(conversationId);
    if (!parsed) return fail(new Error("会话 ID 无效"), 400);
    fs.mkdirSync(config.outDir, { recursive: true });
    const finalPath = path.join(config.outDir, `${localId}.png`);
    fs.writeFileSync(finalPath, buf);
    const message = await sendMedia(user.id, parsed.scope as Scope, parsed.peerId, {
      localPath: finalPath,
      localId,
      fileName: "聊天截图.png",
      contentType: "image/png",
      size: buf.length,
      kind: "image",
      replyTo: body.replyTo ?? null,
    });
    fs.rmSync(tmpDir, { recursive: true, force: true });
    return ok({ message: watchMessageJson(message as unknown as MessageRow) });
  } catch (e) {
    return fail(e);
  }
}
