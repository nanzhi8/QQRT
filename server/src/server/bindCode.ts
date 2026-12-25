/**
 * 绑定验证码存储层。
 *
 * 复用 settings 表（key 前缀区分），不新增数据表、不改 PGlite 物理布局——
 * 因为这个环境里 build/并发实例多次损坏过 pgdata，尽量减少对 schemas 的改动。
 */
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { settings } from "@/db/schema";

const PREFIX = "bind:code:";
const CODE_TTL = 5 * 60 * 1000; // 5 分钟有效
const RESEND_COOLDOWN = 60 * 1000; // 60 秒重发冷却

function codeKey(userId: string, email: string): string {
  return `${PREFIX}${userId}:${email.toLowerCase()}`;
}

interface CodeValue {
  code: string;
  sentAt: number;
  expiresAt: number;
}

/** 是否允许发送（重发冷却）。 */
export async function canSend(userId: string, email: string): Promise<{ ok: boolean; waitSec?: number }> {
  const rows = await db
    .select()
    .from(settings)
    .where(and(eq(settings.userId, userId), eq(settings.key, codeKey(userId, email))))
    .limit(1);
  const row = rows[0];
  if (!row) return { ok: true };
  try {
    const v = JSON.parse(row.value) as CodeValue;
    const elapsed = Date.now() - (v.sentAt || 0);
    if (elapsed < RESEND_COOLDOWN) {
      return { ok: false, waitSec: Math.ceil((RESEND_COOLDOWN - elapsed) / 1000) };
    }
  } catch {
    // 脏数据忽略，允许重发
  }
  return { ok: true };
}

/** 保存验证码（覆盖同邮箱旧码）。 */
export async function saveCode(userId: string, email: string, code: string): Promise<void> {
  const value: CodeValue = { code, sentAt: Date.now(), expiresAt: Date.now() + CODE_TTL };
  await db
    .insert(settings)
    .values({ userId, key: codeKey(userId, email), value: JSON.stringify(value) })
    .onConflictDoUpdate({
      target: [settings.userId, settings.key],
      set: { value: JSON.stringify(value) },
    });
}

/** 校验验证码：正确且未过期才通过。 */
export async function verifyCode(
  userId: string,
  email: string,
  code: string,
): Promise<{ ok: boolean; reason?: string }> {
  const rows = await db
    .select()
    .from(settings)
    .where(and(eq(settings.userId, userId), eq(settings.key, codeKey(userId, email))))
    .limit(1);
  const row = rows[0];
  if (!row) return { ok: false, reason: "请先发送验证码" };
  let v: CodeValue;
  try {
    v = JSON.parse(row.value) as CodeValue;
  } catch {
    return { ok: false, reason: "验证码数据异常，请重新发送" };
  }
  if (Date.now() > (v.expiresAt || 0)) return { ok: false, reason: "验证码已过期，请重新发送" };
  if (String(v.code) !== String(code || "").trim()) return { ok: false, reason: "验证码不正确" };
  return { ok: true };
}

/** 绑定成功后清除验证码。 */
export async function clearCode(userId: string, email: string): Promise<void> {
  await db.delete(settings).where(and(eq(settings.userId, userId), eq(settings.key, codeKey(userId, email))));
}
