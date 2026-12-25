import { fail, ok, requireUser } from "@/server/httpUtil";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 免费翻译接口（手表端「翻译这条」），多级降级，全部无需付费：
 *  1) MyMemory 公共免费 API（无需 key，按 IP 每日额度；额度恢复后整句翻译最佳）
 *  2) 有道词典 web_trans（免 key，单词/短句可用）
 *  3) 可选：环境变量 TRANSLATE_BAIDU_APPID/KEY 配了就用百度翻译（整句更稳）
 * body: { text, from?, to? }   —— from/to 用 zh-CN / en 等，可省略自动判断
 * 返回: { text, provider }
 */
const TIMEOUT = 12_000;
const hasZh = (s: string) => /[\u4e00-\u9fff]/.test(s);

async function myMemory(text: string, from: string, to: string): Promise<string | null> {
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(from + "|" + to)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) });
    if (!res.ok) return null;
    const json = (await res.json()) as { responseData?: { translatedText?: string } };
    const out = String(json?.responseData?.translatedText || "").trim();
    if (!out || /MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID/i.test(out)) return null;
    return out;
  } catch {
    return null;
  }
}

/** 百度翻译：仅在用户配置了 key 时使用（可选，整句更稳）。 */
async function baidu(text: string, from: string, to: string): Promise<string | null> {
  const appid = process.env.TRANSLATE_BAIDU_APPID || "";
  const key = process.env.TRANSLATE_BAIDU_KEY || "";
  if (!appid || !key) return null;
  try {
    const crypto = await import("node:crypto");
    const salt = String(Date.now());
    const f = from.startsWith("zh") ? "zh" : "en";
    const t = to.startsWith("zh") ? "zh" : "en";
    const sign = crypto.createHash("md5").update(appid + text + salt + key).digest("hex");
    const url = `https://fanyi-api.baidu.com/api/trans/vip/translate?q=${encodeURIComponent(text)}&from=${f}&to=${t}&appid=${appid}&salt=${salt}&sign=${sign}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) });
    if (!res.ok) return null;
    const json = (await res.json()) as { trans_result?: Array<{ dst?: string }> };
    const out = String(json?.trans_result?.[0]?.dst || "").trim();
    return out || null;
  } catch {
    return null;
  }
}

/** 有道词典 web_trans 兜底（免 key，适合单词/短句）。 */
async function youdaoDict(text: string, toZh: boolean): Promise<string | null> {
  try {
    const url = `https://dict.youdao.com/jsonapi?q=${encodeURIComponent(text)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) });
    if (!res.ok) return null;
    const json = (await res.json()) as Record<string, unknown>;
    const webTrans = json.web_trans as { "web-translation"?: Array<{ trans?: Array<{ value?: string }> }> } | undefined;
    const rows = webTrans?.["web-translation"] || [];
    const values: string[] = [];
    for (const row of rows) {
      for (const t of row.trans || []) {
        const v = String(t?.value || "").trim();
        if (v && values.indexOf(v) < 0) values.push(v);
      }
      if (values.length >= 3) break;
    }
    if (!values.length) {
      // 从 simple.word 的 translation 字段再试
      const simple = json.simple as { word?: Array<{ translation?: string; tr?: Array<{ l?: string; value?: string[] }> }> } | undefined;
      for (const w of simple?.word || []) {
        const tr = String(w?.translation || "").trim();
        if (tr) values.push(tr);
        for (const t of w?.tr || []) {
          const vs = t?.value || [];
          if (vs.length) values.push(vs.join("、"));
        }
      }
    }
    if (!values.length) return null;
    return values.slice(0, 3).join(" / ");
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  try {
    await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as { text?: string; from?: string; to?: string };
    const text = String(body.text || "").trim().slice(0, 1000);
    if (!text) return fail(new Error("没有要翻译的内容"), 400);

    const zh = hasZh(text);
    const from = String(body.from || (zh ? "zh-CN" : "en"));
    const to = String(body.to || (zh ? "en" : "zh-CN"));
    if (from === to) return ok({ text, provider: "none" });

    // 1) 用户可选百度 key（整句最稳）
    let out = await baidu(text, from, to);
    if (out) return ok({ text: out, provider: "baidu" });

    // 2) MyMemory 免费（额度可用时整句最佳）
    out = await myMemory(text, from, to);
    if (out) return ok({ text: out, provider: "mymemory" });

    // 3) 有道词典兜底（短句/单词）
    out = await youdaoDict(text, to.startsWith("zh"));
    if (out) return ok({ text: out, provider: "youdao-dict" });

    return fail(new Error("翻译服务暂时不可用（免费额度已用完），请稍后重试"), 502);
  } catch (e) {
    return fail(e);
  }
}
