import fs from "node:fs";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { forwardImageJpeg, forwardVideoCover, forwardVideoFramePath, forwardVideoSeq } from "@/server/forwardMedia";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

/**
 * 聊天记录卡片内的远程图片/视频代理：
 *   ?m=image&url=...[&p=480]  图片 → ≤480px/≤100KB JPEG
 *   ?m=cover&url=...          视频封面 → ≤480px/≤100KB JPEG
 *   ?m=seq&url=...            视频/动图 → 逐帧清单 {count, intervalMs, ...}
 *   ?m=frame&url=...&f=0      逐帧第 N 帧 JPEG
 */
export async function GET(req: Request) {
  try {
    await requireUser(req);
    const sp = new URL(req.url).searchParams;
    const mode = String(sp.get("m") || "image");
    const url = String(sp.get("url") || "");
    if (!url) return fail(new Error("缺少 url"), 400);

    if (mode === "seq") {
      const seq = await forwardVideoSeq(url);
      return ok({ seq });
    }
    let file: string;
    if (mode === "cover") file = await forwardVideoCover(url);
    else if (mode === "frame") file = forwardVideoFramePath(url, Number(sp.get("f") || 0));
    else {
      const p = Number(sp.get("p") || 480);
      file = await forwardImageJpeg(url, [120, 240, 360, 480].includes(p) ? p : 480);
    }
    const buf = fs.readFileSync(file);
    return new Response(buf, {
      status: 200,
      headers: {
        "Content-Type": "image/jpeg",
        "Content-Length": String(buf.length),
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch (e) {
    return fail(e, 404);
  }
}
