/**
 * @提及文本修复工具
 *
 * 问题：QQ 群消息里 @ 一个成员时，网关sometimes 会把同一个成员传成
 * 「已渲染的 @昵称 文本 + <@openid> 占位符」两份，或连续两个占位符，
 * humanize 之后变成 `@小奶蛙²⁰²⁶ @小奶蛙²⁰²⁶` / `@憾怙 @憾怙` 这种相邻重复。
 *
 * 本工具只合并「相邻且完全相同」的 @提及（中间允许空白），保留一个。
 * 不合并 @A @B @A 这类不同成员交替出现的情况，避免误伤正常文本。
 * 昵称支持中文、上标数字（²⁰²⁶）、字母数字与常见符号。
 */
export function dedupeAdjacentMentions(text: string | null | undefined): string | null {
  if (!text) return text ?? null;
  // 相邻两个完全相同的 @label，用反向引用确保同一昵称；
  // lookahead 保证第二个 @label 完整结束，避免 @小奶 与 @小奶蛙 误判。
  const adjacent = /(@[^\s@]+)[\t ]+\1(?=$|[\s,，。!！?？:：;；])/gu;
  let prev: string;
  let out = text;
  do {
    prev = out;
    out = out.replace(adjacent, (_m, first: string) => first);
  } while (out !== prev);
  // 合并去重后残留的连续空白。
  return out.replace(/[\t ]{2,}/g, " ") || null;
}
