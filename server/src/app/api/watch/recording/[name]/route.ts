import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { config } from "@/lib/config";
import { appError } from "@/lib/errors";
import { fail, requireUser } from "@/server/httpUtil";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET：下载/播放一段录音（按用户隔离），支持 Range 以便网页 <audio> 拖动。 */
export async function GET(req: Request, { params }: { params: Promise<{ name: string }> }) {
  try {
    const user = await requireUser(req);
    const { name: raw } = await params;
    const safe = path.basename(decodeURIComponent(raw || "")).replace(/[^A-Za-z0-9._-]/g, "");
    if (!safe || safe.includes("..")) throw appError("INVALID_REQUEST", "无效文件名", "");
    const dir = path.join(config.recordingsDir, String(user.id).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64));
    const filePath = path.join(dir, safe);
    if (!fs.existsSync(filePath)) throw appError("INVALID_REQUEST", "录音不存在", "");

    const st = fs.statSync(filePath);
    const contentType = safe.endsWith(".mp3")
      ? "audio/mpeg"
      : safe.endsWith(".opus")
        ? "audio/ogg"
        : safe.endsWith(".m4a")
          ? "audio/mp4"
          : "audio/wav";
    const range = req.headers.get("range");
    const headers: Record<string, string> = {
      "Content-Type": contentType,
      "Accept-Ranges": "bytes",
      "Cache-Control": "private, max-age=60",
    };
    if (range) {
      const m = /bytes=(\d+)-(\d*)/.exec(range);
      if (m) {
        const start = Math.min(Number(m[1]), st.size - 1);
        const end = m[2] ? Math.min(Number(m[2]), st.size - 1) : st.size - 1;
        headers["Content-Range"] = `bytes ${start}-${end}/${st.size}`;
        headers["Content-Length"] = String(end - start + 1);
        const stream = fs.createReadStream(filePath, { start, end });
        return new Response(Readable.toWeb(stream) as ReadableStream<Uint8Array>, {
          status: 206,
          headers,
        });
      }
    }
    headers["Content-Length"] = String(st.size);
    headers["Content-Disposition"] = `inline; filename="${safe}"`;
    const stream = fs.createReadStream(filePath);
    return new Response(Readable.toWeb(stream) as ReadableStream<Uint8Array>, { headers });
  } catch (e) {
    return fail(e);
  }
}
