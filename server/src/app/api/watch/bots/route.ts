import { fail, ok, requireUser } from "@/server/httpUtil";
import { listServerBots, setBotFriend } from "@/server/watchBots";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** 设置页「同服务器好友」：列出同一服务器上的其他机器人，添加/移除好友。 */
export async function GET(req: Request) {
  try {
    const user = await requireUser(req);
    const bots = await listServerBots(user.id);
    return ok({ bots });
  } catch (e) {
    return fail(e);
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      action?: string;
      peerUserId?: string;
    };
    const peerUserId = String(body.peerUserId || "").trim();
    const action = String(body.action || "add");
    if (!peerUserId) return fail(new Error("缺少对方账号"), 400);
    if (action !== "add" && action !== "remove") return fail(new Error("未知操作"), 400);
    const res = await setBotFriend(user.id, peerUserId, action === "add");
    return ok(res);
  } catch (e) {
    return fail(e);
  }
}
