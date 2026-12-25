import fs from "node:fs";
import { transcribeAudio } from "@/server/asr";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { outPathFor, saveUpload } from "@/server/media";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

/**
 * 手表语音 → 文字。
 *
 * 两种调用方式：
 * 1) multipart 表单（文件字段任意，另可带 kind=voice）：直接上传并识别；
 * 2) JSON { localId }：复用 /api/watch/upload 已上传的文件。
 */
export async function POST(req: Request) {
  try {
    await requireUser(req);
    const contentTypeHeader = req.headers.get("content-type") || "";

    let filePath: string;
    let fileName: string;
    let contentType: string;

    if (contentTypeHeader.includes("multipart/form-data")) {
      const saved = await saveUpload(req);
      filePath = saved.localPath;
      fileName = saved.fileName;
      contentType = saved.contentType;
    } else {
      const body = (await req.json().catch(() => ({}))) as { localId?: string; fileName?: string; contentType?: string };
      const localId = String(body.localId || "").trim();
      if (!localId) return fail(new Error("缺少 localId（或改用 multipart 直接上传音频）"), 400);
      const found = outPathFor(localId);
      if (!found) return fail(new Error("上传文件不存在或已过期"), 400);
      filePath = found;
      fileName = String(body.fileName || localId);
      contentType = String(body.contentType || "");
    }

    const result = await transcribeAudio(filePath, { fileName, contentType });
    return ok({
      text: result.text,
      provider: result.provider,
      engine: result.engine ?? null,
      durationMs: result.durationMs,
      fileName,
      size: fs.statSync(filePath).size,
    });
  } catch (e) {
    return fail(e);
  }
}
