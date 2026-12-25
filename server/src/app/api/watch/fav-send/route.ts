import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { config } from "@/lib/config";
import { sendMedia } from "@/server/platformManager";
import { outPathFor } from "@/server/media";
import { parseConversationId, type Scope } from "@/server/repo";
import { watchMessageJson } from "@/server/watch";
import { fail, ok, requireUser } from "@/server/httpUtil";
import type { MessageRow } from "@/db/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 8 * 1024 * 1024;
const EXT: Record<string, string> = {
  "image/jpeg": ".jpg", "image/jpg": ".jpg", "image/png": ".png",
  "image/gif": ".gif", "image/webp": ".webp", "image/bmp": ".bmp",
};

/**
 * 从「图片收藏」转发图片到某会话：手表端传来图片的来源（messageId+idx 或 http/https URL），
 * 服务端下载/读取字节落到出站目录，再走统一 sendMedia 发送。
 * 只接受 http(s) 或本服务自己的 /api/watch/media 相对路径，避免 SSRF。
 */
export async function POST(req: Request) {
  try {
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      conversationId?: string;
      url?: string;
      messageId?: string;
      index?: number;
      replyTo?: string | null;
      caption?: string;
    };
    const conversationId = body.conversationId || "";
    const parsed = parseConversationId(conversationId);
    if (!parsed) return fail(new Error("会话 ID 无效"), 400);

    let source = String(body.url || "").trim();
    // 若传的是消息来源，构造本站相对路径（由本服务代理，安全）
    if (!source && body.messageId) {
      const idx = Math.max(0, Number(body.index) || 0);
      source = `/api/watch/media/${encodeURIComponent(String(body.messageId))}/${idx}`;
    }
    if (!source) return fail(new Error("缺少图片来源"), 400);

    let buf: Buffer;
    let contentType = "image/jpeg";
    if (/^https?:\/\//i.test(source)) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 15000);
      try {
        const res = await fetch(source, { signal: ctrl.signal, headers: { "user-agent": "QQRT-Watch/1.0", accept: "image/*" } });
        if (!res.ok) return fail(new Error("图片下载失败"), 400);
        contentType = (res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase() || contentType;
        buf = Buffer.from(await res.arrayBuffer());
      } finally {
        clearTimeout(timer);
      }
    } else if (source.startsWith("/api/watch/media/")) {
      const origin = new URL(req.url).origin;
      const res = await fetch(origin + source);
      if (!res.ok) return fail(new Error("读取收藏图片失败"), 400);
      contentType = (res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase() || contentType;
      buf = Buffer.from(await res.arrayBuffer());
    } else {
      return fail(new Error("图片来源不被允许"), 400);
    }
    if (!buf.length || buf.length > MAX_BYTES) return fail(new Error("图片过大或为空"), 400);

    const ext = EXT[contentType] || ".jpg";
    const localId = crypto.randomUUID();
    fs.mkdirSync(config.outDir, { recursive: true });
    const filePath = path.join(config.outDir, `${localId}${ext}`);
    fs.writeFileSync(filePath, buf);

    // 图文混排：caption 作为富媒体消息 content 字段，图片与文字同一条送达（msg_type=7）。
    const caption = String(body.caption || "").trim();
    const message = await sendMedia(user.id, parsed.scope as Scope, parsed.peerId, {
      localPath: filePath,
      localId,
      fileName: `favorite${ext}`,
      contentType,
      size: buf.length,
      kind: "image",
      replyTo: body.replyTo ?? null,
      caption,
    });
    void outPathFor; // 保留引用，供将来清理
    return ok({ message: watchMessageJson(message as unknown as MessageRow) });
  } catch (e) {
    return fail(e);
  }
}
