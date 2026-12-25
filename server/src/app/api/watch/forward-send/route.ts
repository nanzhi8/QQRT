import { appError } from "@/lib/errors";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { ensureConversation, insertMessage, parseConversationId } from "@/server/repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 手表端「多选消息 → 合并聊天记录 → 转发」落库入口。
 *
 * 客户端把选中的多条消息（发送人、正文、时间）打包成 items 传来，服务端把它们
 * 合成一条 msgType="forward" 的消息卡片写入目标会话：text = {title, items}。
 * 这条消息走正常的 insertMessage → seq 自增管线，因此手表/网页都能像普通消息
 * 一样拉到，点击后用 GET /api/watch/forward?messageId= 展开查看子消息。
 *
 * body: { conversationId, items: [{out,name,text,time}], title? }
 * - items 最多 60 条，单条正文最多 500 字，防止手表端 UI 过载。
 * - 不直接调用 QQ 平台发送「合并转发」——官方机器人没有主动发合并转发的能力，
 *   合并记录以本地卡片形式落库，等价于 QQ 客户端里的「合并转发聊天记录」。
 */
interface ForwardAtt {
  type?: string;
  url?: string;
  filename?: string;
  size?: string | number;
}

interface ForwardItem {
  out?: boolean;
  name?: string;
  sender?: string;
  text?: string;
  time?: string;
  msgType?: string;
  attachments?: ForwardAtt[];
  nested?: ForwardItem[];
}

function cleanAtt(a: ForwardAtt | undefined): Record<string, unknown> | null {
  if (!a || typeof a !== "object") return null;
  const url = String(a.url || "").trim();
  const type = String(a.type || "").slice(0, 24);
  const filename = String(a.filename || "").slice(0, 120);
  const size = a.size == null ? "" : String(a.size).slice(0, 24);
  if (!/^https?:\/\//i.test(url) && !filename && !type) return null;
  return { type, url, filename, size };
}

function cleanNested(raw: unknown, depth = 0): Record<string, unknown>[] {
  if (!Array.isArray(raw) || depth > 2) return [];
  return raw.slice(0, 20).map((n) => {
    const it = (n && typeof n === "object" ? n : {}) as ForwardItem;
    return {
      name: String(it.name || it.sender || "").slice(0, 24),
      text: String(it.text || "").slice(0, 500),
      msgType: String(it.msgType || "").slice(0, 24),
      attachments: (Array.isArray(it.attachments) ? it.attachments : []).slice(0, 6).map(cleanAtt).filter(Boolean),
    };
  }).filter((it) => it.text || (Array.isArray(it.attachments) && it.attachments.length));
}

export async function POST(req: Request) {
  try {
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      conversationId?: string;
      items?: ForwardItem[];
      title?: string;
    };
    const conversationId = String(body.conversationId || "").trim();
    if (!conversationId) throw appError("INVALID_REQUEST", "缺少目标会话", "");

    const raw = Array.isArray(body.items) ? body.items : [];
    const items = raw
      .slice(0, 60)
      .map((it) => {
        const atts = (Array.isArray(it?.attachments) ? it.attachments : []).slice(0, 6).map(cleanAtt).filter(Boolean);
        const nested = cleanNested(it?.nested);
        return {
          out: !!it?.out,
          name: String(it?.name || it?.sender || (it?.out ? "我" : "对方")).slice(0, 24),
          text: String(it?.text || "").slice(0, 500),
          time: String(it?.time || "").slice(0, 24),
          msgType: String(it?.msgType || "").slice(0, 24),
          attachments: atts,
          nested: nested,
        };
      })
      .filter((it) => it.text.trim() || it.attachments.length || it.nested.length);

    if (!items.length) throw appError("INVALID_REQUEST", "所选消息没有可合并的内容", "");

    const parsed = parseConversationId(conversationId);
    const scope = (parsed?.scope || "c2c") as "c2c" | "group";
    const peerId = parsed?.peerId || conversationId;
    const title = String(body.title || "聊天记录").slice(0, 60) || "聊天记录";

    // 确保目标会话存在（跨会话转发时目标可能尚未在 conversations 表里）。
    await ensureConversation(user.id, {
      id: conversationId,
      scope,
      peerId,
      title: title,
    });

    const card = { title, items };
    const { row } = await insertMessage({
      userId: user.id,
      conversationId,
      scope,
      peerId,
      direction: "out",
      senderName: "我",
      msgType: "forward",
      text: JSON.stringify(card),
      attachments: [],
      status: "sent",
      createdAt: Date.now(),
    });

    return ok({ id: row.id, count: items.length, title });
  } catch (e) {
    return fail(e);
  }
}
