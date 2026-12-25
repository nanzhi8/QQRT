import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { contacts } from "@/db/schema";
import { fail, requireUser } from "@/server/httpUtil";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 手表端头像代理。
 *
 * QQ 开放平台返回的头像是 https://thirdqq.qlogo.cn/... 这类外链，手表侧
 * 直接加载会遇到：证书链不完整、防盗链、DNS 慢。因此统一由服务端转一手：
 *   GET /api/watch/avatar?o=<openid>&k=<member|friend>
 * 服务端从 contacts 表取头像地址，下载后按 URL 摘要落盘缓存，再回给手表。
 *
 * 拿不到头像时返回 404，手表端回落到「首字圆」占位，不会出现破图。
 */

const CACHE_DIR = path.join(process.cwd(), ".cache", "avatars");
const MAX_BYTES = 512 * 1024;
const FETCH_TIMEOUT_MS = 12000;

const MIME_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/bmp": "bmp",
};

/** Node 的 Buffer 在 TS 里不满足 DOM 的 BodyInit（Buffer<ArrayBufferLike>），拷成独立 ArrayBuffer 再回。 */
function toBody(buf: Buffer): ArrayBuffer {
  const ab = new ArrayBuffer(buf.byteLength);
  new Uint8Array(ab).set(buf);
  return ab;
}

function cachePathFor(key: string, ext: string): string {
  return path.join(CACHE_DIR, `${key}.${ext}`);
}

/** 缓存命中时直接读盘；文件名带内容摘要，不需要再校验时效。 */
function readCache(key: string): { buf: Buffer; type: string } | null {
  for (const [type, ext] of Object.entries(MIME_EXT)) {
    try {
      const p = cachePathFor(key, ext);
      if (fs.existsSync(p)) return { buf: fs.readFileSync(p), type };
    } catch {
      /* 缓存读失败就当没命中 */
    }
  }
  return null;
}

async function fetchImage(url: string): Promise<{ buf: Buffer; type: string } | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      // 部分 CDN 对无 referer 的请求更宽松
      headers: { "user-agent": "QQRT-Watch/1.0", accept: "image/*" },
    });
    if (!res.ok) return null;
    const type = (res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    if (!MIME_EXT[type]) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length === 0 || buf.length > MAX_BYTES) return null;
    return { buf, type };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function writeCache(key: string, type: string, buf: Buffer) {
  try {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(cachePathFor(key, MIME_EXT[type]), buf);
  } catch {
    /* 缓存写失败不影响本次返回 */
  }
}

export async function GET(req: Request) {
  try {
    const user = await requireUser(req);
    const url = new URL(req.url);
    const openid = String(url.searchParams.get("o") || "").trim();
    const kind = String(url.searchParams.get("k") || "").trim();
    if (!openid) return new Response("", { status: 404 });

    // 自己机器人的大头像：从持久化 / 内存中的 botInfo 取真实 QQ 头像 URL，
    // 再走同一套本地缓存与图片代理，避免 QQ CDN 过期或鉴权失败。
    if (kind === "self") {
      const { statusPayload } = await import("@/server/platformManager");
      const st = await statusPayload(user.id).catch(() => null);
      const selfAvatar = st?.bot?.avatar || "";
      if (!selfAvatar) return new Response("", { status: 404 });
      const key = crypto.createHash("sha1").update(selfAvatar).digest("hex");
      const hit = readCache(key);
      if (hit) {
        return new Response(toBody(hit.buf), {
          headers: {
            "Content-Type": hit.type,
            "Content-Length": String(hit.buf.length),
            "Cache-Control": "public, max-age=86400",
            "Access-Control-Allow-Origin": "*",
            "x-avatar-cache": "hit",
          },
        });
      }
      const fetched = await fetchImage(selfAvatar);
      if (!fetched) return new Response("", { status: 404 });
      return new Response(toBody(fetched.buf), {
        headers: {
          "Content-Type": fetched.type,
          "Content-Length": String(fetched.buf.length),
          "Cache-Control": "public, max-age=86400",
          "Access-Control-Allow-Origin": "*",
          "x-avatar-cache": "miss",
        },
      });
    }

    const where = kind
      ? and(eq(contacts.userId, user.id), eq(contacts.openid, openid), eq(contacts.kind, kind))
      : and(eq(contacts.userId, user.id), eq(contacts.openid, openid));
    const rows = await db
      .select({ avatar: contacts.avatar, kind: contacts.kind })
      .from(contacts)
      .where(where)
      .limit(2);

    // 群成员优先（群里展示的通常是群名片头像）
    let avatarUrl = (rows.find((r) => r.kind === "member") ?? rows[0])?.avatar || "";
    // 同服务器机器人好友以 kind='bot' 存储，首页按 k=user 请求时放宽一次
    if (!avatarUrl && kind) {
      const fallback = await db
        .select({ avatar: contacts.avatar, kind: contacts.kind })
        .from(contacts)
        .where(and(eq(contacts.userId, user.id), eq(contacts.openid, openid)))
        .limit(2);
      avatarUrl = (fallback.find((r) => r.kind === "member") ?? fallback[0])?.avatar || "";
    }
    if (!avatarUrl) return new Response("", { status: 404 });

    const key = crypto.createHash("sha1").update(avatarUrl).digest("hex");
    const hit = readCache(key);
    if (hit) {
      return new Response(toBody(hit.buf), {
        headers: {
          "content-type": hit.type,
          "cache-control": "public, max-age=86400",
          "x-avatar-cache": "hit",
        },
      });
    }

    const got = await fetchImage(avatarUrl);
    if (!got) return new Response("", { status: 404 });
    writeCache(key, got.type, got.buf);
    return new Response(toBody(got.buf), {
      headers: {
        "content-type": got.type,
        "cache-control": "public, max-age=86400",
        "x-avatar-cache": "miss",
      },
    });
  } catch (e) {
    // 头像属于装饰性资源，任何异常都退回 404 让客户端用占位图，不打断聊天
    void e;
    return fail(e, 404);
  }
}
