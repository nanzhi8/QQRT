import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { config, ensureDirs } from "@/lib/config";
import { appError } from "@/lib/errors";
import { fail, ok, requireUser } from "@/server/httpUtil";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

/**
 * 原生录音机 → 服务端 → 手机 的同步端点。
 *
 * 手环原生录音机把 WAV 录到 /data/user/recording/%08lx.wav；同步器 rpk 读文件后
 * 用 system.fetch 上传到这里，文件按用户隔离落到 data/recordings/<userId>/。
 * 手机浏览器访问本 API 的 GET 列表 + 下载路由即可收听，无需配套 Android apk。
 *
 * 鉴权：requireUser 支持 ?t= / ?token= / Bearer / Cookie，手表端用 ?t=<token>。
 * 上传 body 支持两种（兼容快应用 fetch 的能力差异）：
 *   1) 原始二进制：Content-Type: application/octet-stream，?name=00000001.wav
 *   2) JSON {name, data: base64}：当快应用无法直发 ArrayBuffer 时用
 */

function userDir(userId: string): string {
  const safe = String(userId).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64) || "anon";
  const dir = path.join(config.recordingsDir, safe);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function safeName(name: string): string {
  const base = path.basename(String(name || "rec.wav")).replace(/[^A-Za-z0-9._-]/g, "");
  return (base || "rec.wav").slice(-120);
}

/** GET：列出当前用户的录音，附 size / mtime / 下载 URL 片段。 */
export async function GET(req: Request) {
  try {
    const user = await requireUser(req);
    ensureDirs();
    const dir = userDir(user.id);
    const entries = fs.readdirSync(dir).filter((n) => /\.(wav|mp3|opus|m4a)$/i.test(n));
    const items = entries
      .map((name) => {
        const st = fs.statSync(path.join(dir, name));
        return {
          name,
          size: st.size,
          mtime: st.mtimeMs,
          url: `/api/watch/recording/${encodeURIComponent(name)}`,
        };
      })
      .sort((a, b) => b.mtime - a.mtime);
    return ok({ count: items.length, items });
  } catch (e) {
    return fail(e);
  }
}

/** POST：上传一段录音。 */
export async function POST(req: Request) {
  try {
    const user = await requireUser(req);
    ensureDirs();
    const sp = new URL(req.url).searchParams;
    const ctype = (req.headers.get("content-type") || "").toLowerCase();
    let name = safeName(sp.get("name") || "");
    let bytes: Buffer;

    if (ctype.includes("application/json")) {
      const body = (await req.json().catch(() => ({}))) as { name?: string; data?: string };
      if (!body.data) throw appError("INVALID_REQUEST", "缺少 base64 data", "");
      if (body.name) name = safeName(body.name);
      bytes = Buffer.from(String(body.data).replace(/^data:[^;]+;base64,/, ""), "base64");
    } else {
      // 原始二进制（octet-stream 或无 header）
      const ab = await req.arrayBuffer();
      bytes = Buffer.from(ab);
    }

    if (!bytes.length) throw appError("INVALID_REQUEST", "音频内容为空", "");
    const max = config.maxUploadBytes;
    if (bytes.length > max) throw appError("INVALID_REQUEST", `文件超过 ${Math.round(max / 1024 / 1024)}MB`, "");
    if (!name.endsWith(".wav") && !name.endsWith(".mp3") && !name.endsWith(".opus") && !name.endsWith(".m4a")) {
      name += ".wav";
    }

    const dir = userDir(user.id);
    const finalPath = path.join(dir, name);
    fs.writeFileSync(finalPath, bytes);

    return ok({ name, size: bytes.length, url: `/api/watch/recording/${encodeURIComponent(name)}` });
  } catch (e) {
    return fail(e);
  }
}
