import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { config } from "@/lib/config";
import { sendRichText, uploadImageMaterial } from "@/server/platformManager";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { parseConversationId, type Scope } from "@/server/repo";
import { watchMessageJson } from "@/server/watch";
import type { MessageRow } from "@/db/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 8 * 1024 * 1024;
const EXT: Record<string, string> = {
  "image/jpeg": ".jpg", "image/jpg": ".jpg", "image/png": ".png",
  "image/gif": ".gif", "image/webp": ".webp", "image/bmp": ".bmp",
};

/**
 * 多条图片 + 文字混排：把多张图片上传到 QQ 素材库拿到 qqbot-media:// 引用，
 * 再用 Markdown(msg_type=2) 一条消息发出（可内嵌多图 + 文字）。
 * 图片来源：http(s) URL 或本服务 /api/watch/media/{id}/{idx} 相对路径。
 */
export async function POST(req: Request) {
  try {
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      conversationId?: string;
      text?: string;
      urls?: string[];
      replyTo?: string | null;
    };
    const conversationId = body.conversationId || "";
    const parsed = parseConversationId(conversationId);
    if (!parsed) return fail(new Error("会话 ID 无效"), 400);
    const sources = Array.isArray(body.urls) ? body.urls.map((u) => String(u || "").trim()).filter(Boolean).slice(0, 9) : [];
    const text = String(body.text || "").trim();
    if (!sources.length && !text) return fail(new Error("图文消息内容不能为空"), 400);

    const origin = new URL(req.url).origin;
    const refs: string[] = [];
    const tmpFiles: string[] = [];
    fs.mkdirSync(config.outDir, { recursive: true });

    for (const source of sources) {
      let buf: Buffer;
      let contentType = "image/jpeg";
      if (/^https?:\/\//i.test(source)) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 15000);
        try {
          const res = await fetch(source, { signal: ctrl.signal, headers: { "user-agent": "QQRT-Watch/1.0", accept: "image/*" } });
          if (!res.ok) continue;
          contentType = (res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase() || contentType;
          buf = Buffer.from(await res.arrayBuffer());
        } finally {
          clearTimeout(timer);
        }
      } else if (source.startsWith("/api/watch/media/")) {
        const res = await fetch(origin + source);
        if (!res.ok) continue;
        contentType = (res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase() || contentType;
        buf = Buffer.from(await res.arrayBuffer());
      } else if (/^qqbot-media:\/\//i.test(source)) {
        refs.push(source);
        continue;
      } else {
        continue;
      }
      if (!buf.length || buf.length > MAX_BYTES) continue;

      const ext = EXT[contentType] || ".jpg";
      const localId = crypto.randomUUID();
      const filePath = path.join(config.outDir, `${localId}${ext}`);
      fs.writeFileSync(filePath, buf);
      tmpFiles.push(filePath);
      try {
        const ref = await uploadImageMaterial(user.id, filePath, `image${ext}`, contentType);
        refs.push(ref);
      } catch {
        // 单张失败不影响其余图片：跳过该张
      }
    }

    // 清理临时文件（上传后 QQ 已转存，本地副本不再需要）
    for (const f of tmpFiles) {
      try { fs.unlinkSync(f); } catch {}
    }

    if (!refs.length && !text) return fail(new Error("图片上传失败且无文字"), 400);

    const message = await sendRichText(user.id, parsed.scope as Scope, parsed.peerId, {
      text,
      imageUrls: refs.length ? refs : null,
    });
    return ok({ message: watchMessageJson(message as unknown as MessageRow) });
  } catch (e) {
    return fail(e);
  }
}
