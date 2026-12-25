/**
 * 企业微信回调 XML / JSON 消息解析（轻量，无第三方依赖）。
 *
 * 企业微信明文回调示例（单聊文本）：
 * <xml>
 *   <ToUserName><![CDATA[ww123]]></ToUserName>
 *   <FromUserName><![CDATA[zhangsan]]></FromUserName>
 *   <CreateTime>1348831860</CreateTime>
 *   <MsgType><![CDATA[text]]></MsgType>
 *   <Content><![CDATA[你好]]></Content>
 *   <MsgId>1234567890123456</MsgId>
 *   <AgentID>1000002</AgentID>
 * </xml>
 *
 * 图片：MsgType=image，含 PicUrl / MediaId。
 * 语音：MsgType=voice，含 MediaId / Format（语音内容需下载 amr）。
 * 视频：MsgType=video，含 MediaId / ThumbMediaId。
 * 事件：MsgType=event，含 Event（subscribe / click / ...）。
 */

export interface WecomMessage {
  toUserName: string;
  fromUserName: string;
  createTime: number;
  msgType: string;
  msgId: string;
  agentId: string;
  content: string; // text
  picUrl: string; // image
  mediaId: string; // image / voice / video / file
  format: string; // voice
  thumbMediaId: string; // video
  event: string; // event
  eventKey: string;
  /** 原始字段字典（保留未知字段，便于扩展） */
  raw: Record<string, string>;
}

function decodeEntities(s: string): string {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

/** 取单个标签内容，兼容 <![CDATA[...]]> 与普通文本、自闭合空标签。 */
function tag(xml: string, name: string): string {
  const re = new RegExp(`<${name}\\s*>(?:\\s*<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>\\s*|([\\s\\S]*?))</${name}\\s*>`, "i");
  const m = re.exec(xml);
  if (!m) return "";
  const val = m[1] !== undefined ? m[1] : m[2];
  return decodeEntities(String(val).trim());
}

export function parseWecomMessage(xmlOrJson: string): WecomMessage | null {
  if (!xmlOrJson || !xmlOrJson.trim()) return null;
  const text = xmlOrJson.trim();

  // JSON 回调（部分场景/自建配置）
  if (text.startsWith("{")) {
    try {
      const o = JSON.parse(text) as Record<string, unknown>;
      const s = (k: string) => (o[k] == null ? "" : String(o[k]));
      return {
        toUserName: s("ToUserName"),
        fromUserName: s("FromUserName"),
        createTime: Number(o["CreateTime"]) || Math.floor(Date.now() / 1000),
        msgType: s("MsgType").toLowerCase(),
        msgId: s("MsgId"),
        agentId: s("AgentID") || s("AgentId"),
        content: s("Content"),
        picUrl: s("PicUrl"),
        mediaId: s("MediaId"),
        format: s("Format"),
        thumbMediaId: s("ThumbMediaId"),
        event: s("Event"),
        eventKey: s("EventKey"),
        raw: Object.fromEntries(Object.entries(o).map(([k, v]) => [k, String(v)])),
      };
    } catch {
      return null;
    }
  }

  // XML 回调：先剥掉最外层 <xml>...</xml>，避免根标签把整段吞掉
  let xml = text;
  const rootMatch = /^\s*<xml\s*>([\s\S]*)<\/xml\s*>\s*$/i.exec(xml);
  if (rootMatch) xml = rootMatch[1];

  const msgType = tag(xml, "MsgType").toLowerCase();
  if (!msgType) return null;
  const fields: Record<string, string> = {};
  const re = /<([A-Za-z_][\w]*)\s*>(?:\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*|([\s\S]*?))<\/\1\s*>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml)) !== null) {
    const key = m[1];
    if (key.toLowerCase() === "xml") continue;
    const val = m[2] !== undefined ? m[2] : m[3] || "";
    fields[key] = decodeEntities(String(val).trim());
  }
  return {
    toUserName: fields["ToUserName"] || "",
    fromUserName: fields["FromUserName"] || "",
    createTime: Number(fields["CreateTime"]) || Math.floor(Date.now() / 1000),
    msgType,
    msgId: fields["MsgId"] || "",
    agentId: fields["AgentID"] || fields["AgentId"] || "",
    content: fields["Content"] || "",
    picUrl: fields["PicUrl"] || "",
    mediaId: fields["MediaId"] || "",
    format: fields["Format"] || "",
    thumbMediaId: fields["ThumbMediaId"] || "",
    event: fields["Event"] || "",
    eventKey: fields["EventKey"] || "",
    raw: fields,
  };
}

/** 生成被动回复的 XML（企业微信要求回复 encrypt 后的消息；此处给明文，由上层加密）。 */
export function replyTextXml(toUser: string, fromUser: string, content: string, createTime?: number): string {
  const ct = createTime || Math.floor(Date.now() / 1000);
  const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;
  return `<xml><ToUserName>${cdata(toUser)}</ToUserName><FromUserName>${cdata(fromUser)}</FromUserName><CreateTime>${ct}</CreateTime><MsgType>${cdata("text")}</MsgType><Content>${cdata(content)}</Content></xml>`;
}
