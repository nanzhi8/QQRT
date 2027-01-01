import { GET as avatar } from "../avatar/route";
import { GET as media } from "../media/[messageId]/[index]/route";
import { GET as frame } from "../video-frame/[messageId]/[index]/[frame]/route";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { kernTexture } from "@/server/kernTexture";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Dispatch locally to the existing authenticated providers. No caller URL,
// extra access scope or cache of credentials. Older clients keep the JPEG paths.
export async function GET(req: Request) {
  try {
    const query = new URL(req.url).searchParams;
    const kind = query.get("kind");
    const options = { headers: { "Cache-Control": "private, no-store" } };
    if (kind === "probe") {
      await requireUser(req);
      return ok({ layout: 1 }, options);
    }
    let result: Response;
    if (kind === "avatar") {
      result = await avatar(req);
    } else {
      const messageId = query.get("mid") || "";
      const index = query.get("idx") || "";
      if (!messageId || !/^\d+$/.test(index)) return fail(new Error("图片参数无效"), 400);
      if (kind === "media") {
        result = await media(req, { params: Promise.resolve({ messageId, index }) });
      } else if (kind === "frame") {
        result = await frame(req, { params: Promise.resolve({ messageId, index, frame: query.get("f") || "0" }) });
      } else return fail(new Error("不支持的图片类型"), 400);
    }
    const length = Number(result.headers.get("content-length"));
    if (!result.ok || !/^image\//i.test(result.headers.get("content-type") || "") || length > 4 * 1024 * 1024) {
      await result.body?.cancel();
      return fail(new Error("无法读取图片"), result.ok ? 415 : result.status);
    }
    const body = result.body?.getReader();
    if (!body) return fail(new Error("图片为空"), 400);
    const chunks: Uint8Array[] = [];
    let total = 0;
    for (;;) {
      const chunk = await body.read();
      if (chunk.done) break;
      total += chunk.value.length;
      if (total > 4 * 1024 * 1024) {
        await body.cancel();
        return fail(new Error("图片过大"), 413);
      }
      chunks.push(chunk.value);
    }
    const edge = kind === "frame" ? 144 : query.get("p") === "120" ? 120 : 240;
    return ok(await kernTexture(Buffer.concat(chunks), kind === "avatar", edge), options);
  } catch (e) {
    return fail(e);
  }
}
