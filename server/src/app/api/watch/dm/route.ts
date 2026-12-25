import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { contacts } from "@/db/schema";
import { fail, ok, requireUser } from "@/server/httpUtil";
import { listGroupMembers } from "@/server/platformManager";
import { convId, ensureConversation, parseConversationId, upsertContact } from "@/server/repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 群成员列表「发起私聊」：服务端直接建立/返回 c2c 会话，手表端无需输入 openid。
 * 成员身份优先由官方群成员列表校验，接口不可用时回退本地联系人缓存。
 */
export async function POST(req: Request) {
  try {
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      conversationId?: string;
      memberOpenid?: string;
      memberName?: string;
    };
    const cid = String(body.conversationId || "").trim();
    const openid = String(body.memberOpenid || "").trim();
    if (!cid || !openid) return fail(new Error("缺少会话或成员 ID"), 400);
    const parsed = parseConversationId(cid);
    if (!parsed || parsed.scope !== "group") return fail(new Error("仅群聊成员可发起私聊"), 400);

    let name = String(body.memberName || "").trim();
    let avatar: string | null = null;
    let memberFound = false;
    try {
      const members = await listGroupMembers(user.id, parsed.peerId);
      const found = members.find((m) => String(m.openid) === openid);
      if (found) {
        memberFound = true;
        name = name || String(found.name || "");
        avatar = found.avatar ?? null;
      }
    } catch {
      /* 官方群成员接口无权限/超时：回退本地缓存 */
    }
    const cached = await db
      .select()
      .from(contacts)
      .where(and(eq(contacts.userId, user.id), eq(contacts.openid, openid)))
      .limit(4);
    const contact = cached.find((r) => r.kind === "member") ?? cached[0] ?? null;
    if (contact) {
      memberFound = true;
      name = name || String(contact.name || "");
      avatar = avatar || contact.avatar || null;
    }
    if (!memberFound && !name) return fail(new Error("未找到该群成员"), 404);

    const title = (name || "用户" + openid.slice(-6)).slice(0, 24);
    const dmCid = convId("c2c", openid);
    await Promise.all([
      upsertContact(user.id, "user", openid, { name: title, avatar }),
      ensureConversation(user.id, { id: dmCid, scope: "c2c", peerId: openid, title, avatar }),
    ]);
    return ok({ cid: dmCid, title, avatar });
  } catch (e) {
    return fail(e);
  }
}
