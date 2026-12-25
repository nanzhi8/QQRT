import { connect } from "@/server/platformManager";
import { assertSameOrigin, fail, ok, readJson, requireBoundUser } from "@/server/httpUtil";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    assertSameOrigin(req);
    const user = await requireBoundUser(req);
    const body = await readJson<{ appId?: string; appSecret?: string }>(req);
    const status = await connect(user.id, body.appId, body.appSecret);
    return ok({ status });
  } catch (e) {
    return fail(e);
  }
}
