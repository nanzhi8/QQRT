/**
 * 企业微信 / 微信 官方消息加解密（WXBizMsgCrypt 标准算法，纯 Node crypto 实现）。
 *
 * 算法（官方文档 path/90300 "消息加解密技术说明"）：
 *  - AES-256-CBC，key = Base64Decode(EncodingAESKey + "=")，固定 32 字节。
 *  - IV = key[0:16]。
 *  - 明文结构 = 16字节随机串 + 4字节网络序(消息长度) + 消息体(XML/JSON) + receiveid。
 *  - padding = PKCS#7，block_size = 32。
 *  - 签名 = SHA1(sort(token, timestamp, nonce, msg_encrypt) 拼接)。
 *
 * 支持两种回调数据格式：
 *  - 安全模式：body 是 <xml><Encrypt>...</Encrypt>...，解密后得到明文消息。
 *  - 明文模式：body 直接是明文 XML（此时不需要加解密，直接透传）。
 */
import crypto from "node:crypto";

const BLOCK = 32;

function pkcs7Pad(buf: Buffer): Buffer {
  const pad = BLOCK - (buf.length % BLOCK);
  const filler = Buffer.alloc(pad, pad);
  return Buffer.concat([buf, filler]);
}

function pkcs7Unpad(buf: Buffer): Buffer {
  if (!buf.length) return buf;
  const pad = buf[buf.length - 1];
  if (pad < 1 || pad > BLOCK || pad > buf.length) return buf;
  // 校验所有填充字节一致，避免误判
  for (let i = buf.length - pad; i < buf.length; i++) {
    if (buf[i] !== pad) return buf;
  }
  return buf.subarray(0, buf.length - pad);
}

/** 计算消息签名。sort 按字典序排列 token/timestamp/nonce/encrypt 后拼接做 SHA1。 */
export function wecomSignature(token: string, timestamp: string, nonce: string, encrypt: string): string {
  const arr = [token, timestamp, nonce, encrypt].sort();
  return crypto.createHash("sha1").update(arr.join("")).digest("hex");
}

/** 校验回调签名（安全模式）。返回是否匹配。 */
export function verifySignature(
  token: string,
  msgSignature: string,
  timestamp: string,
  nonce: string,
  encrypt: string,
): boolean {
  if (!token || !msgSignature) return false;
  const expect = wecomSignature(token, timestamp, nonce, encrypt);
  const a = Buffer.from(expect.toLowerCase());
  const b = Buffer.from(String(msgSignature).toLowerCase());
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/** 从 EncodingAESKey 派生 32 字节 AES key。 */
function aesKey(encodingAESKey: string): Buffer {
  const key = Buffer.from(encodingAESKey + "=", "base64");
  if (key.length !== 32) throw new Error(`EncodingAESKey 长度非法（解出 ${key.length} 字节，应为 32）`);
  return key;
}

/** 解密 Encrypt 字段，返回明文消息体（XML/JSON 字符串）。同时校验 receiveid（corpId）。 */
export function decryptMessage(
  encrypt: string,
  encodingAESKey: string,
  corpId: string,
): string {
  const key = aesKey(encodingAESKey);
  const iv = key.subarray(0, 16);
  const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
  decipher.setAutoPadding(false);
  const rawDecrypted: Buffer = Buffer.concat([Buffer.from(decipher.update(Buffer.from(encrypt, "base64"))), Buffer.from(decipher.final())]);
  const decrypted: Buffer = Buffer.from(pkcs7Unpad(rawDecrypted));
  // 结构：16 random + 4 len(network order) + msg + receiveid
  if (decrypted.length < 20) throw new Error("解密结果过短");
  const msgLen = decrypted.readUInt32BE(16);
  const msg = Buffer.from(decrypted.subarray(20, 20 + msgLen)).toString("utf8");
  const receiveid = Buffer.from(decrypted.subarray(20 + msgLen)).toString("utf8");
  if (corpId && receiveid && receiveid !== corpId) {
    throw new Error(`receiveid 不匹配（期望 ${corpId}，实际 ${receiveid}）`);
  }
  return msg;
}

/** 加密明文消息（用于被动回复 / URL 验证 echostr）。 */
export function encryptMessage(
  plain: string,
  encodingAESKey: string,
  corpId: string,
): string {
  const key = aesKey(encodingAESKey);
  const iv = key.subarray(0, 16);
  const random = crypto.randomBytes(16);
  const msgBuf = Buffer.from(plain, "utf8");
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(msgBuf.length, 0);
  const receiveid = Buffer.from(corpId || "", "utf8");
  const raw = pkcs7Pad(Buffer.concat([random, lenBuf, msgBuf, receiveid]));
  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
  cipher.setAutoPadding(false);
  return Buffer.concat([cipher.update(raw), cipher.final()]).toString("base64");
}

/**
 * URL 验证（企业微信后台配置回调时 GET 请求）：
 * 安全模式 echostr 是加密串，解密后原样返回；明文模式直接返回 echostr。
 */
export function verifyUrlEchostr(
  echostr: string,
  msgSignature: string,
  timestamp: string,
  nonce: string,
  token: string,
  encodingAESKey: string | null,
  corpId: string,
): string | null {
  if (!encodingAESKey) {
    // 明文模式：不校验签名，直接回显
    return echostr;
  }
  if (!verifySignature(token, msgSignature, timestamp, nonce, echostr)) return null;
  return decryptMessage(echostr, encodingAESKey, corpId);
}
