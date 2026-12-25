import fs from "node:fs";
import path from "node:path";
import { config } from "@/lib/config";
import { requireUser } from "@/server/httpUtil";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** 读取合成截图等出站文件（带鉴权），路径严格限制在出站目录内。 */
export async function GET(req: Request, ctx: { params: Promise<{ name: string }> }) {
  try {
    await requireUser(req);
    const { name } = await ctx.params;
    const safe = path.basename(String(name || ""));
    if (!/^[0-9a-f-]{8,64}\.(png|jpg|jpeg|gif|webp)$/i.test(safe)) {
      return new Response("", { status: 404 });
    }
    const p = path.join(config.outDir, safe);
    if (!fs.existsSync(p)) return new Response("", { status: 404 });
    const buf = fs.readFileSync(p);
    const ext = path.extname(safe).toLowerCase();
    const type = ext === ".png" ? "image/png" : ext === ".gif" ? "image/gif" : ext === ".webp" ? "image/webp" : "image/jpeg";
    return new Response(new Uint8Array(buf), {
      headers: { "content-type": type, "cache-control": "public, max-age=3600" },
    });
  } catch {
    return new Response("", { status: 401 });
  }
}
