/**
 * 自包含控制台页面（零外部资源）。
 *
 * 为什么不用 React 页面：托管分享链接的反代会拦截所有不带 `sharecode` 的请求，
 * 而 Next 生成的 `/_next/static/*.js|css` 不会带这个参数 → 全部 403，
 * 浏览器只拿到 HTML、没有 JS，页面就"卡住/超时"。
 * 这里把 CSS 和 JS 全部内联进文档，整页只有一次请求，绕开这个问题。
 */

const CSS = `
*{box-sizing:border-box}
body{margin:0;background:#0b1110;color:#e6f1ee;font:14px/1.5 -apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif}
.wrap{max-width:420px;margin:0 auto;padding:24px 16px 48px}
.head{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px}
.brand{display:flex;align-items:center;gap:12px}
.logo{width:44px;height:44px;border-radius:14px;background:#0e7566;display:grid;place-items:center;font-size:20px;font-weight:700;color:#fff}
.t1{font-size:17px;font-weight:700}
.t2{font-size:12px;color:#8aa39d}
.card{background:#111a18;border:1px solid #1f2c29;border-radius:16px;padding:16px;margin-bottom:12px}
.card h3{margin:0 0 12px;font-size:14px;font-weight:600}
label{display:block;font-size:12px;color:#8aa39d;margin:0 0 4px}
input{width:100%;min-width:0;height:42px;padding:0 12px;border-radius:10px;border:1px solid #223330;background:#0d1614;color:#e6f1ee;font-size:14px;outline:none}
input:focus{border-color:#1f9c88}
button{height:42px;border:0;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer}
.btn{width:100%;background:#0e7566;color:#fff;margin-top:12px}
.btn:disabled{opacity:.6}
.btn2{background:#16211f;color:#cfe6e0;border:1px solid #223330}
.row{display:flex;gap:8px;margin-top:8px}
.row>*{flex:1}
.kv{display:flex;justify-content:space-between;font-size:13px;color:#a9c2bc;padding:3px 0}
.pill{font-size:12px;font-weight:700;padding:3px 10px;border-radius:999px}
.on{background:#0d332c;color:#3fd0b0}
.off{background:#2a1c1a;color:#e0776b}
.err{color:#ff8b7a;font-size:13px;margin-top:10px;white-space:pre-wrap}
.ok{color:#3fd0b0;font-size:13px;margin-top:10px;white-space:pre-wrap}
a{color:#3fd0b0}
.code{display:flex;gap:8px;margin-top:10px}
.code code{flex:1;height:42px;display:grid;place-items:center;border-radius:10px;background:#0d1614;border:1px solid #223330;font-size:18px;font-weight:700;letter-spacing:2px}
.small{font-size:12px;color:#7b938e;margin-top:8px;word-break:break-all}
.list{margin-top:12px}
.item{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#0d1614;border:1px solid #223330;border-radius:10px;padding:8px 10px;margin-bottom:8px}
.del{height:32px;padding:0 12px;border-radius:8px;background:#3a1a16;color:#ff8b7a;font-size:12px}
.bind-warn{background:#2a1c1a;border:1px solid #5a2a24;border-radius:10px;padding:10px 12px;margin-bottom:12px;color:#ffb0a4;font-size:12px;line-height:1.6}
.card-warn{background:#1a1211;border-color:#5a2a24}
.tag{font-size:12px;font-weight:700;padding:3px 10px;border-radius:999px;background:#16211f;color:#8aa39d}
.tag-warn{background:#5a2a24;color:#ffb0a4}
.tag-ok{background:#0d332c;color:#3fd0b0}
.ghbox{background:#0d1614;border:1px solid #223330;border-radius:10px;padding:10px 12px;margin-top:4px}
.ghrow{display:flex;align-items:center;gap:10px}
.ghavatar{width:30px;height:30px;border-radius:50%;background:#1f9c88;color:#fff;display:grid;place-items:center;font-weight:700;flex:0 0 30px}
.ghbar{width:100%;margin-top:10px;height:38px}
.ghbar:disabled{opacity:.5;cursor:not-allowed}
`;

/** 所有请求都带上 sharecode（托管反代要求）和 t（登录态） */
const JS_HELPERS = `
var SC = new URLSearchParams(location.search).get('sharecode');
var TK = 'qqrt_token';
function token(){ try { return localStorage.getItem(TK) || ''; } catch(e){ return ''; } }
function setToken(t){ try { t ? localStorage.setItem(TK,t) : localStorage.removeItem(TK); } catch(e){} }
function apiUrl(p){
  var u = p + (p.indexOf('?') >= 0 ? '&' : '?');
  var qs = [];
  if (SC) qs.push('sharecode=' + encodeURIComponent(SC));
  var t = token();
  if (t) qs.push('t=' + encodeURIComponent(t));
  return qs.length ? p + (p.indexOf('?') >= 0 ? '&' : '?') + qs.join('&') : p;
}
async function api(p, opts){
  var r = await fetch(apiUrl(p), opts || {});
  var j = null;
  try { j = await r.json(); } catch(e){}
  if (!r.ok || (j && j.success === false)) {
    var msg = (j && j.error && j.error.message) || ('请求失败 HTTP ' + r.status);
    throw new Error(msg);
  }
  return j || {};
}
function el(id){ return document.getElementById(id); }
/** 全角转半角 + 去空白 + 小写；修复中文输入法打出全角＠/全角数字导致的“内容正确却格式错误”。 */
function normEmail(raw){
  var s = String(raw == null ? '' : raw);
  s = s.replace(/[！-～]/g, function(c){ return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); });
  s = s.replace(/　/g, ' ').replace(/\s+/g, '').toLowerCase();
  return s;
}
function validQqEmail(raw){ return /^[a-z0-9_!#$%&'*+\/=?^{|}~.-]+@[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(normEmail(raw)); }
function showErr(m){ var e = el('err'); if (e) { e.textContent = m || ''; } }
function showOk(m){ var o = el('ok'); if (o) { o.textContent = m || ''; } }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
`;

function page(title: string, body: string, script: string): string {
  return `<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0b1110">
<title>${title}</title>
<style>${CSS}</style>
</head><body>
<div class="wrap">${body}</div>
<script>${JS_HELPERS}
${script}
</script>
</body></html>`;
}

/** 控制台首页：登录 + 绑定机器人 + 常驻开关 + 短码 + 账号管理入口 */
export function consoleHtml(): string {
  const body = `
<div class="head">
  <div class="brand">
    <div class="logo">Q</div>
    <div>
      <div class="t1">QQ 机器人控制台</div>
      <div class="t2" id="who">未登录</div>
    </div>
  </div>
  <div style="display:flex;gap:12px;align-items:center">
    <a href="#" id="logout" style="display:none;font-size:13px;color:#8aa39d">退出</a>
  </div>
</div>

<div class="card" id="loginCard">
  <h3>登录</h3>
  <label>账号</label>
  <input id="u" value="admin" autocomplete="username">
  <label style="margin-top:10px">密码</label>
  <input id="p" type="password" autocomplete="current-password">
  <button class="btn" id="doLogin">登录</button>
  <div class="small" style="margin-top:10px">没有账号？<a href="#" id="toSignup">自助注册 ›</a></div>
  <div class="err" id="err"></div>
  <div class="ok" id="ok"></div>
</div>

<div id="panel" style="display:none">
  <div class="card" id="bindCard">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
      <h3 style="margin:0">账号绑定 <span class="tag" id="bindTag">—</span></h3>
    </div>
    <div id="bindWarn" class="bind-warn" style="display:none"></div>
    <div class="small" id="bindDesc" style="margin-top:0"></div>
    <label style="margin-top:10px">GitHub 账号（官方授权验证）</label>
    <div class="ghbox">
      <div class="ghrow"><span class="ghavatar" id="ghAvatar">G</span><span id="ghName" style="flex:1;color:#8aa39d">未绑定 GitHub 账号</span><span class="tag" id="ghTag">—</span></div>
      <button class="btn2 ghbar" id="doGithubBind">用 GitHub 授权绑定 ›</button>
    </div>
    <div class="small" style="margin-top:6px">通过 github.com 官方登录授权，无法用手填用户名冒充。</div>
    <div id="ghAdminCfg" style="display:none;margin-top:10px;border-top:1px dashed #223330;padding-top:10px">
      <label>管理员：GitHub OAuth 凭证（Client ID / Client Secret）</label>
      <input id="ghClientId" placeholder="Client ID" style="margin-top:6px">
      <input id="ghClientSecret" type="password" placeholder="Client Secret" style="margin-top:6px">
      <div class="small" style="margin-top:6px">回调地址（登记到 GitHub OAuth App 的 Authorization callback URL）：<b id="ghCallback" style="color:#3fd0b0"></b></div>
      <button class="btn2 ghbar" id="doSaveGhCfg" style="margin-top:8px">保存凭证</button>
      <div class="small" id="ghCfgMsg" style="margin-top:6px"></div>
    </div>
    <label style="margin-top:12px">邮箱（任意邮箱，如 name@example.com）</label>
    <div style="display:flex;gap:8px;align-items:center">
      <input id="bindEmail" type="email" placeholder="任意邮箱地址" style="flex:1;min-width:0;width:auto" autocomplete="email" inputmode="email">
      <button class="btn2" id="doSendCode" style="white-space:nowrap;height:40px;flex:0 0 auto">发送验证码</button>
    </div>
    <label style="margin-top:10px">邮箱验证码（发送后 5 分钟内有效）</label>
    <input id="bindCode" placeholder="6 位验证码" inputmode="numeric" maxlength="6">
    <div class="small" style="margin-top:6px">GitHub 与邮箱二选一即可；GitHub 走官方授权核验，邮箱需验证码验证所有权（支持任意邮箱）。</div>
    <button class="btn" id="doBind" style="margin-top:12px">保存绑定</button>
    <div class="ok" id="bindOk"></div>
    <div class="err" id="bindErr"></div>
  </div>

  <div class="card">
    <h3>机器人状态</h3>
    <div class="kv"><span>状态</span><span class="pill off" id="stPill">未连接</span></div>
    <div class="kv"><span>机器人</span><span id="stBot">—</span></div>
    <div class="kv"><span>AppID</span><span id="stApp">—</span></div>
    <div class="kv" id="stErrRow" style="display:none"><span>错误</span><span id="stErr" style="color:#ff8b7a"></span></div>
  </div>

  <div class="card">
    <h3>绑定 QQ 机器人</h3>
    <label>AppID</label>
    <input id="appId" placeholder="QQ 开放平台 AppID">
    <label style="margin-top:10px">AppSecret</label>
    <input id="appSecret" type="password" placeholder="QQ 开放平台 AppSecret">
    <button class="btn" id="doConnect">保存并连接</button>
    <div class="row" id="disconnectRow" style="display:none">
      <button class="btn2" id="doDisconnect">断开</button>
      <button class="btn2" id="doClear">断开并清除凭证</button>
    </div>
    <div class="small">凭证加密保存在服务器，关闭网页后服务器仍常驻接收消息。</div>
  </div>

  <div class="card">
    <h3>常驻接收</h3>
    <div class="kv"><span id="recvText">—</span><button class="btn2" id="doToggle" style="width:88px;height:36px">切换</button></div>
  </div>

  <div class="card">
    <h3>我的 AstrBot（每账号独立）</h3>
    <div class="small" style="margin-top:0">每个账号一套独立 AstrBot：独立后台、自己扫码接自己的 QQ 机器人、自己的模型。<b>AstrBot 后台账号密码 = 你的 QQRT 账号密码</b>。首次使用填一次 QQRT 密码开启。</div>
    <div class="kv" style="margin-top:8px"><span>凭据状态</span><span id="abCredentialState">检查中…</span></div>
    <label style="margin-top:10px">QQRT 密码（仅用于设置 AstrBot 登录凭据，校验后加密保存）</label>
    <input id="abPassword" type="password" placeholder="输入你的 QQRT 登录密码">
    <button class="btn" id="doAbSetup" style="margin-top:12px">设置凭据并进入我的 AstrBot</button>
    <button class="btn2" id="doAbEnter" style="margin-top:8px">已进入过？直接再进 AstrBot</button>
    <div class="small" id="abHint"></div>
  </div>

  <div class="card">
    <h3>AI 配置（自动回复 / AI 总结 / AI 回复）</h3>
    <div class="small" style="margin-top:0">选一种 AI 后端，供机器人自动回复、手表端「AI总结 / AI回复」共用；密钥加密保存、每人独立。切换后端不影响另一种的配置。</div>
    <label style="margin-top:10px">AI 后端</label>
    <select id="aiProvider" onchange="onAiProviderChange()" style="width:100%;height:42px;padding:0 12px;border-radius:10px;border:1px solid #223330;background:#0d1614;color:#e6f1ee;font-size:14px;outline:none">
      <option value="astrbot">AstrBot（自己部署的后台）</option>
      <option value="openai">OpenAI 兼容接口（OpenAI/DeepSeek/通义/Kimi/Ollama…）</option>
    </select>
    <div class="row" style="margin-top:10px;align-items:center">
      <span style="flex:1;font-size:13px;color:#a9c2bc">启用 AI</span>
      <input type="checkbox" id="aiEnabled" style="width:20px;height:20px;flex:0 0 auto">
    </div>

    <div id="aiAstrBotBox">
      <div class="small" style="color:#3fd0b0;margin-top:8px">AstrBot 设置</div>
      <label style="margin-top:8px">API 地址</label>
      <input id="aiBaseUrl" placeholder="http://127.0.0.1:6185">
      <label style="margin-top:8px">X-API-Key（AstrBot 后台的 API Key，可留空）</label>
      <input id="aiApiKey" type="password" placeholder="留空表示不修改">
      <div class="small" id="aiApiKeyHint"></div>
      <label style="margin-top:8px">模型名（可选，留空用后台默认）</label>
      <input id="aiModel" placeholder="留空 = 后台默认模型">
      <label style="margin-top:8px">后端协议</label>
      <select id="aiMode" style="width:100%;height:42px;padding:0 12px;border-radius:10px;border:1px solid #223330;background:#0d1614;color:#e6f1ee;font-size:14px;outline:none">
        <option value="native">原生 AstrBot OpenAPI（/api/v1/chat）</option>
        <option value="bridge">QQRT 桥接插件（/qqrt/chat）</option>
      </select>
    </div>

    <div id="aiOpenaiBox" style="display:none">
      <div class="small" style="color:#3fd0b0;margin-top:8px">OpenAI 兼容接口设置</div>
      <label style="margin-top:8px">API 地址（填到 /v1 即可）</label>
      <input id="aiObBaseUrl" placeholder="https://api.openai.com/v1">
      <div class="small">常见填法：OpenAI <b>https://api.openai.com/v1</b>；DeepSeek <b>https://api.deepseek.com/v1</b>；通义 <b>https://dashscope.aliyuncs.com/compatible-mode/v1</b>；Kimi <b>https://api.moonshot.cn/v1</b>；本地 Ollama <b>http://127.0.0.1:11434/v1</b>。</div>
      <label style="margin-top:8px">API Key（Bearer 认证；本地无鉴权可留空）</label>
      <input id="aiObApiKey" type="password" placeholder="留空表示不修改">
      <div class="small" id="aiObApiKeyHint"></div>
      <label style="margin-top:8px">模型名</label>
      <input id="aiObModel" placeholder="gpt-4o-mini">
      <div class="small">填对应服务商的模型名，如 gpt-4o-mini / deepseek-chat / qwen-plus / moonshot-v1-8k / qwen2.5。</div>
    </div>

    <label style="margin-top:10px">系统提示词 / 人格（可选）</label>
    <input id="aiSystemPrompt" placeholder="如：你是一个简洁友好的助手">
    <label style="margin-top:8px">每日调用额度（0 = 不限）</label>
    <input id="aiDailyQuota" type="number" min="0" placeholder="200">
    <label style="margin-top:8px">触发范围</label>
    <select id="aiScopeMode" style="width:100%;height:42px;padding:0 12px;border-radius:10px;border:1px solid #223330;background:#0d1614;color:#e6f1ee;font-size:14px;outline:none">
      <option value="all">私聊 + 群聊</option>
      <option value="c2c">仅私聊</option>
      <option value="group">仅群聊</option>
      <option value="off">不自动回复（仅手表手动 AI 功能可用）</option>
    </select>
    <div class="row" style="margin-top:10px;align-items:center">
      <span style="flex:1;font-size:13px;color:#a9c2bc">群聊仅 @机器人 时回复</span>
      <input type="checkbox" id="aiOnlyMention" style="width:20px;height:20px;flex:0 0 auto">
    </div>
    <div class="kv" style="margin-top:10px"><span>今日已用</span><span id="aiUsedToday">—</span></div>
    <button class="btn" id="doSaveAi" style="margin-top:12px">保存 AI 配置</button>
    <button class="btn2" id="doClearAi" style="margin-top:8px;width:100%">清空 AI 配置（含密钥）</button>
    <div class="ok" id="aiOk"></div>
    <div class="err" id="aiErr"></div>
  </div>

  <div class="card">
    <h3>手表登录</h3>
    <div class="small" style="margin-top:0">手环「服务器地址」只填下面这串分享码即可（手表输入法打不出 ? 和 =）。</div>
    <div class="code"><code id="shareCode"></code><button class="btn2" id="doCopy" style="width:70px;height:42px">复制</button></div>
    <div class="small" id="shareHost"></div>
  </div>

  <div class="card" id="adminCard" style="display:none">
    <h3>账号管理</h3>
    <div class="small" style="margin-top:0">管理员注册新账号，对方可用自己的账号登录手表（各自独立的消息与机器人配置）。</div>
    <a href="#" id="toAccounts" style="display:inline-block;margin-top:10px">注册新账号 / 管理用户 ›</a>
  </div>

  <div class="err" id="err2"></div>
  <div class="ok" id="ok2"></div>
</div>`;

  const script = `
var state = { status: null, me: '', binding: null };

function pill(st){
  var p = el('stPill');
  var map = { connected: ['已连接','on'], connecting: ['连接中…','on'], error: ['连接出错','off'], disconnected: ['未连接','off'] };
  var v = map[st] || ['未知','off'];
  p.textContent = v[0]; p.className = 'pill ' + v[1];
}

async function refresh(preserveInput){
  var r = await api('/api/bot/status', { cache: 'no-store' });
  var s = r.status || {};
  state.status = s;
  pill(s.status);
  el('stBot').textContent = (s.bot && s.bot.username) || '—';
  el('stApp').textContent = s.appId || '—';
  var hasErr = !!s.lastError;
  el('stErrRow').style.display = hasErr ? 'flex' : 'none';
  el('stErr').textContent = s.lastError || '';
  el('disconnectRow').style.display = s.hasCredentials ? 'flex' : 'none';
  el('doConnect').textContent = s.hasCredentials ? '重新连接（使用已保存凭证）' : '保存并连接';
  el('recvText').textContent = s.receive ? '开启中：服务器持续接收并入库消息' : '已关闭：停止接收新消息';
  el('doToggle').textContent = s.receive ? '关闭' : '开启';
  el('adminCard').style.display = state.me === 'admin' ? 'block' : 'none';
  await loadBinding(preserveInput);
  await loadAbCredential();
  await loadAiConfig(preserveInput);
}

/** 加载 AstrBot 账号凭据状态。 */
async function loadAbCredential(){
  try {
    var r = await api('/api/astrbot/credential', { cache: 'no-store' });
    if (r.configured) {
      el('abCredentialState').textContent = '已设置（' + (r.username || '—') + '）';
      el('abCredentialState').style.color = '#5fd6a4';
    } else {
      el('abCredentialState').textContent = '未设置';
      el('abCredentialState').style.color = '';
    }
  } catch (e) {
    el('abCredentialState').textContent = '检查失败';
  }
}

/** 切换 AI 后端时显示对应配置块。 */
function onAiProviderChange(){
  var p = el('aiProvider').value;
  el('aiAstrBotBox').style.display = p === 'astrbot' ? 'block' : 'none';
  el('aiOpenaiBox').style.display = p === 'openai' ? 'block' : 'none';
}

/** 加载当前用户的 AI 配置（密钥脱敏，只显示是否已设置）。preserveInput 定时刷新时不覆盖正在输入的值。 */
async function loadAiConfig(preserveInput){
  try {
    var r = await api('/api/ai/config', { cache: 'no-store' });
    var c = r.config || {};
    el('aiProvider').value = c.provider || 'astrbot';
    onAiProviderChange();
    el('aiEnabled').checked = !!c.enabled;
    el('aiMode').value = c.mode || 'native';
    el('aiScopeMode').value = c.scopeMode || 'all';
    el('aiOnlyMention').checked = !!c.onlyMention;
    el('aiUsedToday').textContent = (r.usedToday || 0) + ' 次';
    el('aiApiKeyHint').textContent = c.apiKeySet ? ('已保存：' + (c.apiKeyMasked || '') + '（留空则不修改）') : '尚未设置密钥';
    el('aiObApiKeyHint').textContent = c.openaiApiKeySet ? ('已保存：' + (c.openaiApiKeyMasked || '') + '（留空则不修改）') : '尚未设置密钥';
    if (!preserveInput) {
      el('aiBaseUrl').value = c.baseUrl || '';
      el('aiModel').value = c.model || '';
      el('aiObBaseUrl').value = c.openaiBaseUrl || '';
      el('aiObModel').value = c.openaiModel || '';
      el('aiSystemPrompt').value = c.systemPrompt || '';
      el('aiDailyQuota').value = c.dailyQuota == null ? '' : c.dailyQuota;
      // 密钥框始终留空，避免把脱敏值当真值回写
      el('aiApiKey').value = '';
      el('aiObApiKey').value = '';
    }
  } catch (e) {
    // AI 配置查询失败不阻断控制台其它功能
  }
}

/** 强制绑定：加载状态并更新卡片。admin 不强制（required=false），但仍显示卡片供更新。
 *  preserveInput=true 时（8 秒定时刷新）不回填邮箱/验证码输入框，避免冲掉用户正在输入的内容。 */
async function loadBinding(preserveInput){
  try {
    var r = await api('/api/auth/binding', { cache: 'no-store' });
    var b = r.binding || null;
    state.binding = b;
    if (!b) { el('bindCard').style.display = 'none'; return; }
    el('bindCard').style.display = 'block';
    var tag = el('bindTag'), warn = el('bindWarn'), desc = el('bindDesc');
    var required = !!b.required;
    // GitHub 授权状态
    var gh = b.github || '';
    el('ghName').textContent = gh ? gh : '未绑定 GitHub 账号';
    el('ghName').style.color = gh ? '#e6f1ee' : '#8aa39d';
    el('ghAvatar').textContent = gh ? gh.charAt(0).toUpperCase() : 'G';
    el('ghTag').textContent = gh ? '已授权' : '未绑定';
    el('ghTag').className = 'tag' + (gh ? ' tag-ok' : '');
    el('doGithubBind').textContent = gh ? '重新授权 / 更换 GitHub 账号 ›' : '用 GitHub 授权绑定 ›';
    if (!preserveInput) {
      el('bindEmail').value = b.qqEmail || '';
      el('bindCode').value = '';
    }
    // 徽标
    tag.className = 'tag' + (b.bound ? ' tag-ok' : (required && (b.overdue || (b.daysLeft!=null && b.daysLeft<=3)) ? ' tag-warn' : ''));
    tag.textContent = b.bound ? '已完成' : b.overdue ? '已逾期' : (b.daysLeft!=null ? ('剩余 '+b.daysLeft+' 天') : '待绑定');
    // 卡片描边：逾期/临期红色警示
    var card = el('bindCard');
    card.className = 'card' + (!b.bound && required && (b.overdue || (b.daysLeft!=null && b.daysLeft<=3)) ? ' card-warn' : '');
    // 警示条与说明
    if (!required) {
      warn.style.display = 'none';
      desc.textContent = '管理员账号可不绑定；如需也可在此填写 GitHub 或 QQ 邮箱。';
    } else if (!b.bound && b.overdue) {
      warn.style.display = 'block';
      warn.textContent = '绑定限期已过，手表登录与机器人连接已暂停，请立即绑定后恢复。';
      desc.textContent = '请绑定 GitHub 账号或 QQ 邮箱（二选一）。';
    } else if (!b.bound) {
      warn.style.display = b.daysLeft!=null && b.daysLeft<=3 ? 'block' : 'none';
      warn.textContent = b.daysLeft!=null && b.daysLeft<=3 ? ('仅剩 '+b.daysLeft+' 天，请尽快绑定，否则将暂停服务。') : '';
      desc.textContent = '请在 '+(b.daysLeft!=null ? b.daysLeft : '—')+' 天内绑定 GitHub 账号或 QQ 邮箱（二选一），否则将暂停服务。';
    } else {
      warn.style.display = 'none';
      desc.textContent = '已完成绑定，感谢配合。可在下方更新绑定信息。';
    }
    await loadGithubConfig();
  } catch(e) {
    // 绑定状态查询失败不阻断控制台其它功能
  }
}

/** 加载 GitHub OAuth 配置状态（凭证是否已配置、回调地址、是否管理员）。 */
async function loadGithubConfig(){
  try {
    var r = await api('/api/auth/binding/github/config', { cache: 'no-store' });
    var g = r.githubOAuth || {};
    var btn = el('doGithubBind');
    if (!g.configured) {
      btn.disabled = true;
      btn.textContent = 'GitHub 授权未配置（需管理员先填凭证）';
    } else if (state.binding && state.binding.github) {
      btn.disabled = false;
    }
    if (r.isAdmin) {
      el('ghAdminCfg').style.display = 'block';
      el('ghCallback').textContent = g.callbackUrl || '';
      if (g.configured) el('ghClientId').placeholder = '已配置：' + (g.clientIdMasked || '') + '（留空覆盖则重新填写）';
    }
  } catch(e) { /* 配置查询失败不阻断 */ }
}

/** 处理 GitHub OAuth 回调后跳回控制台的结果提示。 */
function showGithubCallbackResult(){
  var sp = new URLSearchParams(location.search);
  var okLogin = sp.get('bindGithubOk');
  var err = sp.get('bindGithubErr');
  if (okLogin) {
    el('bindOk').textContent = 'GitHub 账号 ' + okLogin + ' 已通过官方授权完成绑定';
    // 清掉 URL 参数，避免刷新重复提示（保留 sharecode）
    var keep = sp.get('sharecode');
    history.replaceState(null, '', '/' + (keep ? '?sharecode=' + encodeURIComponent(keep) : ''));
  } else if (err) {
    el('bindErr').textContent = 'GitHub 绑定失败：' + err;
    var keep2 = sp.get('sharecode');
    history.replaceState(null, '', '/' + (keep2 ? '?sharecode=' + encodeURIComponent(keep2) : ''));
  }
}

async function boot(){
  var t = token();
  if (!t) return;
  try {
    var r = await api('/api/bot/status', { cache: 'no-store' });
    state.me = (r.status && r.status.username) || '';
    // 有的版本 status 不返回 username，用登录时记录的名字兜底
    state.me = state.me || (localStorage.getItem('qqrt_user') || '');
    enterConsole();
    await refresh();
    showGithubCallbackResult();
    setInterval(function(){ if (token()) { refresh(true).catch(function(){}); } }, 8000);
  } catch (e) {
    setToken(''); localStorage.removeItem('qqrt_user');
  }
}

function enterConsole(){
  el('loginCard').style.display = 'none';
  el('panel').style.display = 'block';
  el('logout').style.display = 'block';
  el('who').textContent = '已登录：' + (state.me || '—');
}

el('doLogin').onclick = async function(){
  showErr('');
  var u = el('u').value.trim(), p = el('p').value;
  if (!u || !p) { showErr('请输入账号和密码'); return; }
  el('doLogin').disabled = true;
  try {
    var r = await api('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: u, password: p }) });
    if (r.token) setToken(r.token);
    state.me = u;
    try { localStorage.setItem('qqrt_user', u); } catch(e){}
    enterConsole();
    await refresh();
    setInterval(function(){ if (token()) { refresh(true).catch(function(){}); } }, 8000);
  } catch (e) {
    showErr(e.message);
  } finally {
    el('doLogin').disabled = false;
  }
};

el('logout').onclick = async function(ev){
  ev.preventDefault();
  try { await api('/api/auth/logout', { method: 'POST' }); } catch(e){}
  setToken(''); try { localStorage.removeItem('qqrt_user'); } catch(e){}
  location.reload();
};

el('doConnect').onclick = async function(){
  showErr('');
  var id = el('appId').value.trim(), sec = el('appSecret').value.trim();
  var s = state.status || {};
  if (!id && !s.hasCredentials) { showErr('请填写 AppID 与 AppSecret'); return; }
  el('doConnect').disabled = true;
  try {
    await api('/api/bot/connect', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ appId: id || undefined, appSecret: sec || undefined }) });
    el('appSecret').value = '';
    await refresh();
  } catch (e) { showErr(e.message); } finally { el('doConnect').disabled = false; }
};

el('doDisconnect').onclick = async function(){
  showErr('');
  try { await api('/api/bot/disconnect', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clearCreds: false }) }); await refresh(); }
  catch (e) { showErr(e.message); }
};

el('doClear').onclick = async function(){
  if (!confirm('确定断开并清除已保存的 AppID / AppSecret？')) return;
  showErr('');
  try { await api('/api/bot/disconnect', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clearCreds: true }) }); await refresh(); }
  catch (e) { showErr(e.message); }
};

el('doToggle').onclick = async function(){
  var s = state.status || {};
  try { await api('/api/bot/receive', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ on: !s.receive }) }); await refresh(); }
  catch (e) { showErr(e.message); }
};

el('doSaveAi').onclick = async function(){
  var ae = el('aiErr'), ao = el('aiOk');
  ae.textContent = ''; ao.textContent = '';
  var body = {
    provider: el('aiProvider').value,
    enabled: el('aiEnabled').checked,
    mode: el('aiMode').value,
    baseUrl: el('aiBaseUrl').value.trim(),
    apiKey: el('aiApiKey').value,
    model: el('aiModel').value.trim(),
    openaiBaseUrl: el('aiObBaseUrl').value.trim(),
    openaiApiKey: el('aiObApiKey').value,
    openaiModel: el('aiObModel').value.trim(),
    systemPrompt: el('aiSystemPrompt').value.trim(),
    dailyQuota: Number(el('aiDailyQuota').value) || 0,
    scopeMode: el('aiScopeMode').value,
    onlyMention: el('aiOnlyMention').checked
  };
  el('doSaveAi').disabled = true;
  try {
    await api('/api/ai/config', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    await loadAiConfig(true);
    ao.textContent = 'AI 配置已保存（已加密）。';
  } catch (e) {
    ae.textContent = e.message;
  } finally {
    el('doSaveAi').disabled = false;
  }
};

el('doClearAi').onclick = async function(){
  if (!confirm('确定清空 AI 配置（含已保存的密钥）？')) return;
  var ae = el('aiErr'), ao = el('aiOk');
  ae.textContent = ''; ao.textContent = '';
  try {
    await api('/api/ai/config', { method: 'DELETE' });
    await loadAiConfig(false);
    ao.textContent = 'AI 配置已清空。';
  } catch (e) {
    ae.textContent = e.message;
  }
};

// 分享码直接取自当前地址栏，手表输入这串即可
(function initSignupLink(){
  var a = el('toSignup');
  if (a) a.href = '/adduser' + (SC ? '?sharecode=' + encodeURIComponent(SC) : '');
})();
(function initShare(){
  el('shareCode').textContent = SC || '(地址缺少 sharecode)';
  el('shareHost').textContent = SC ? ('完整链接：' + location.origin + '/?sharecode=' + SC) : '';
})();

el('doCopy').onclick = function(){
  var c = el('shareCode').textContent;
  if (!c) return;
  if (navigator.clipboard) { navigator.clipboard.writeText(c).then(function(){ el('doCopy').textContent = '已复制'; setTimeout(function(){ el('doCopy').textContent = '复制'; }, 1500); }); }
};

el('toAccounts').onclick = function(ev){
  ev.preventDefault();
  location.href = '/adduser' + (SC ? '?sharecode=' + encodeURIComponent(SC) : '');
};

el('doSendCode').onclick = async function(){
  var input = el('bindEmail');
  var mail = normEmail(input.value);
  el('bindErr').textContent = ''; el('bindOk').textContent = '';
  if (!validQqEmail(mail)) { el('bindErr').textContent = '请先填写正确的邮箱（如 name@example.com；全角＠已自动转半角）'; return; }
  input.value = mail; // 回填半角，用户可见修正结果
  el('doSendCode').disabled = true;
  var old = el('doSendCode').textContent;
  el('doSendCode').textContent = '发送中…';
  try {
    var r = await api('/api/auth/binding/send-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: mail }),
    });
    if (r && r.needsActivation) {
      el('bindOk').textContent = '已向 ' + mail + ' 发送激活邮件：请先去邮箱点击邮件里的 "Activate Form" 激活链接，然后再点一次「发送验证码」即可收到验证码。';
    } else {
      el('bindOk').textContent = '验证码已发送至 ' + mail + '，请查收并填写（5 分钟内有效）';
    }
    if (r && r.devCode) el('bindOk').textContent += ' 【开发模式验证码：' + r.devCode + '】';
    var left = 60;
    el('doSendCode').textContent = left + 's 后重发';
    var timer = setInterval(function(){
      left -= 1;
      if (left <= 0) { clearInterval(timer); el('doSendCode').disabled = false; el('doSendCode').textContent = old; }
      else el('doSendCode').textContent = left + 's 后重发';
    }, 1000);
  } catch(e) {
    el('bindErr').textContent = e.message;
    el('doSendCode').disabled = false;
    el('doSendCode').textContent = old;
  }
};

el('doBind').onclick = async function(){
  var input = el('bindEmail');
  var mail = normEmail(input.value), cd = el('bindCode').value.trim();
  el('bindErr').textContent = ''; el('bindOk').textContent = '';
  if (!mail) { el('bindErr').textContent = '请填写邮箱（GitHub 请点上方的官方授权按钮）'; return; }
  if (!validQqEmail(mail)) { el('bindErr').textContent = '邮箱格式不正确（如 name@example.com；全角＠已自动转半角）'; return; }
  input.value = mail;
  if (!cd) { el('bindErr').textContent = '邮箱绑定需先发送验证码并填写'; return; }
  el('doBind').disabled = true;
  try {
    await api('/api/auth/binding', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ qqEmail: mail, code: cd }),
    });
    el('bindOk').textContent = '邮箱绑定成功，感谢配合';
    await loadBinding();
  } catch(e) {
    el('bindErr').textContent = e.message;
  } finally {
    el('doBind').disabled = false;
  }
};

/** GitHub 官方授权：跳转到 start 路由，由 github.com 完成真实登录授权后回调写库。 */
el('doGithubBind').onclick = function(){
  location.href = apiUrl('/api/auth/binding/github/start');
};

/** 管理员保存 OAuth 凭证。 */
el('doSaveGhCfg').onclick = async function(){
  var id = el('ghClientId').value.trim(), sec = el('ghClientSecret').value.trim();
  el('ghCfgMsg').textContent = '';
  if (!id || !sec) { el('ghCfgMsg').textContent = '请填写 Client ID 与 Client Secret'; return; }
  el('doSaveGhCfg').disabled = true;
  try {
    await api('/api/auth/binding/github/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clientId: id, clientSecret: sec }),
    });
    el('ghClientSecret').value = '';
    el('ghCfgMsg').textContent = '已保存。请确认回调地址已登记到 GitHub OAuth App，然后即可一键授权绑定。';
    await loadGithubConfig();
  } catch(e) { el('ghCfgMsg').textContent = e.message; }
  finally { el('doSaveGhCfg').disabled = false; }
};

el('doAbSetup').onclick = async function(){
  showErr(''); showOk('');
  var pw = el('abPassword').value;
  if (!pw) { showErr('请先输入 QQRT 登录密码'); return; }
  try {
    await api('/api/astrbot/credential', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pw }) });
    el('abPassword').value = '';
    await loadAbCredential();
    showOk('凭据已设置，正在进入你的 AstrBot…');
    await enterAstrBot();
  } catch(e) { showErr(e.message); }
};

el('doAbEnter').onclick = async function(){
  showErr(''); showOk('');
  await enterAstrBot();
};

async function enterAstrBot(){
  try {
    var r = await api('/api/astrbot/entry', { cache: 'no-store' });
    window.location.href = r.url;
  } catch(e) {
    showErr(e.message);
    el('abHint').textContent = '若提示未设置凭据，请先在上方输入 QQRT 密码。';
  }
}

boot();
`;

  return page("QQ 机器人控制台", body, script);
}

/** 账号管理页：注册新用户 + 列表 + 删除（仅 admin） */
export function accountsHtml(): string {
  const body = `
<div class="head">
  <div class="brand">
    <div class="logo">Q</div>
    <div>
      <div class="t1">账号管理</div>
      <div class="t2">自助注册 / 改密码 / 查看机器人绑定</div>
    </div>
  </div>
  <a href="#" id="back" style="font-size:13px;color:#8aa39d">返回</a>
</div>

<div class="err" id="err"></div>
<div class="ok" id="ok"></div>

<div class="card" id="setupCard" style="display:none">
  <h3>首次使用：初始化管理员</h3>
  <div class="small" style="margin-top:0">设置管理员密码后即可绑定机器人。请牢记，忘记只能清空数据目录重来。</div>
  <label style="margin-top:10px">管理员密码</label>
  <input id="sp" type="password" placeholder="至少 6 位">
  <label style="margin-top:10px">确认密码</label>
  <input id="sp2" type="password" placeholder="再输一次">
  <button class="btn" id="doSetup">初始化管理员</button>
</div>

<div class="card" id="regCard">
  <h3>自助注册</h3>
  <div class="small" style="margin-top:0">创建自己的账号，登录后绑定自己的 QQ 机器人，消息与会话按账号隔离。</div>
  <label style="margin-top:10px">用户名</label>
  <input id="ru" placeholder="2-20 位中文、字母、数字或下划线">
  <label style="margin-top:10px">密码</label>
  <input id="rp" type="password" placeholder="6-64 位">
  <button class="btn" id="doReg">注册并登录</button>
  <div class="small" id="regHint" style="margin-top:8px"></div>
</div>

<div class="card" id="pwdCard" style="display:none">
  <h3>修改我的密码</h3>
  <label>旧密码</label>
  <input id="po" type="password">
  <label style="margin-top:10px">新密码</label>
  <input id="pn" type="password" placeholder="6-64 位">
  <button class="btn" id="doPwd">修改密码</button>
</div>

<div class="card" id="addCard" style="display:none">
  <h3>新增账号（管理员）</h3>
  <label>新用户账号</label>
  <input id="nu" placeholder="2-20 位中文、字母、数字或下划线">
  <label style="margin-top:10px">新用户密码</label>
  <input id="np" type="password" placeholder="6-64 位">
  <button class="btn" id="doAdd">添加用户</button>
</div>

<div class="card" id="switchCard" style="display:none">
  <h3>自助注册开关</h3>
  <div class="kv"><span id="sgText">—</span><button class="btn2" id="doToggleSignup" style="width:88px;height:36px">切换</button></div>
  <div class="small">关闭后只能由管理员在下面手动添加账号。</div>
</div>

<div class="card" id="listCard" style="display:none">
  <h3>内部用户</h3>
  <div id="list" class="list"><div class="small">加载中…</div></div>
</div>

<div class="card" id="resetCard" style="display:none">
  <h3>重置用户密码（管理员）</h3>
  <label>用户名</label>
  <input id="ruser" placeholder="要重置的账号">
  <label style="margin-top:10px">新密码</label>
  <input id="rpass" type="password" placeholder="6-64 位">
  <button class="btn" id="doReset">重置密码</button>
</div>`;

  const script = `
var isAdmin = false;

function backUrl(){ return '/' + (SC ? '?sharecode=' + encodeURIComponent(SC) : ''); }
el('back').onclick = function(ev){ ev.preventDefault(); location.href = backUrl(); };
function ok(m){ el('ok').textContent = m || ''; el('err').textContent = ''; }
function bad(m){ el('err').textContent = m || ''; el('ok').textContent = ''; }

async function loadSignupSwitch(){
  try {
    var s = await api('/api/auth/signup', { cache: 'no-store' });
    var on = s.enabled !== false;
    el('regCard').style.display = on ? '' : 'none';
    el('sgText').textContent = on ? '当前：开启' : '当前：关闭';
    el('doToggleSignup').setAttribute('data-on', on ? '1' : '0');
  } catch (e) { /* 忽略 */ }
}

async function load(){
  try {
    var r = await api('/api/admin/users', { cache: 'no-store' });
    var users = r.users || [];
    if (!users.length) { el('list').innerHTML = '<div class="small">暂无内部用户</div>'; return; }
    el('list').innerHTML = users.map(function(u){
      var badge = u.hasBot
        ? '<div class="small" style="margin:0;color:#4ade80">已绑定 ' + esc(u.botName || u.appId || '机器人') + ' · ' + (u.connected ? '在线' : '离线') + '</div>'
        : '<div class="small" style="margin:0">未绑定机器人</div>';
      var extText = u.externalBound
        ? '已绑定外部账号 ' + esc((u.github ? 'GitHub @' + u.github : '') + (u.qqEmail ? ' ' + u.qqEmail : ''))
        : u.overdue
          ? '外部账号绑定已逾期'
          : u.required
            ? '外部账号未绑定 · 剩余 ' + (u.daysLeft == null ? '—' : u.daysLeft) + ' 天'
            : '外部账号未绑定';
      var extColor = u.externalBound ? '#4ade80' : (u.overdue ? '#f87171' : '');
      var extBadge = '<div class="small" style="margin:0' + (extColor ? ';color:' + extColor : '') + '">' + extText + '</div>';
      return '<div class="item"><div><div>' + esc(u.username) + '</div>' +
        '<div class="small" style="margin:0">' + esc(new Date(u.createdAt).toLocaleString()) + '</div>' +
        badge + extBadge + '</div>' +
        '<button class="del" data-id="' + esc(u.id) + '">删除</button></div>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('.del'), function(b){
      b.onclick = function(){ del(b.getAttribute('data-id')); };
    });
  } catch (e) {
    el('list').innerHTML = '<div class="err">' + esc(e.message) + '</div>';
  }
}

async function del(id){
  if (!confirm('删除这个用户？')) return;
  try {
    await api('/api/admin/users/delete', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: id }) });
    await load();
  } catch (e) { bad(e.message); }
}

async function boot(){
  var initialized = true;
  try {
    var st = await api('/api/admin/status', { cache: 'no-store' });
    initialized = !!st.initialized;
  } catch (e) { /* 忽略，按已初始化处理 */ }
  if (!initialized) {
    el('setupCard').style.display = '';
    el('regCard').style.display = 'none';
    el('pwdCard').style.display = 'none';
    return;
  }
  await loadSignupSwitch();
  if (token()) { el('pwdCard').style.display = ''; }
  try {
    await api('/api/admin/users', { cache: 'no-store' });
    isAdmin = true;
  } catch (e) { isAdmin = false; }
  if (isAdmin) {
    el('addCard').style.display = '';
    el('switchCard').style.display = '';
    el('listCard').style.display = '';
    el('resetCard').style.display = '';
    await load();
  }
}

el('doReg').onclick = async function(){
  bad(''); ok('');
  var u = el('ru').value.trim(), p = el('rp').value;
  if (!u || !p) { bad('请填写用户名和密码'); return; }
  el('doReg').disabled = true;
  try {
    var r = await api('/api/auth/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: u, password: p }) });
    if (r.token) setToken(r.token);
    ok('注册成功，已自动登录。返回首页即可绑定你的机器人。');
    el('ru').value = ''; el('rp').value = '';
    el('pwdCard').style.display = '';
    await boot();
  } catch (e) { bad(e.message); } finally { el('doReg').disabled = false; }
};

el('doPwd').onclick = async function(){
  bad(''); ok('');
  var o = el('po').value, n = el('pn').value;
  if (!o || !n) { bad('请填写旧密码和新密码'); return; }
  el('doPwd').disabled = true;
  try {
    await api('/api/auth/password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ oldPassword: o, newPassword: n }) });
    ok('密码已修改'); el('po').value = ''; el('pn').value = '';
  } catch (e) { bad(e.message); } finally { el('doPwd').disabled = false; }
};

el('doToggleSignup').onclick = async function(){
  bad(''); ok('');
  var on = el('doToggleSignup').getAttribute('data-on') === '1';
  try {
    await api('/api/admin/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ enabled: !on }) });
    ok(on ? '已关闭自助注册' : '已开启自助注册');
    await loadSignupSwitch();
  } catch (e) { bad(e.message); }
};

el('doAdd').onclick = async function(){
  bad(''); ok('');
  var u = el('nu').value.trim(), p = el('np').value;
  if (!u || !p) { bad('请填写账号和密码'); return; }
  el('doAdd').disabled = true;
  try {
    var r = await api('/api/admin/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: u, password: p }) });
    ok('已添加：' + ((r.user && r.user.username) || u));
    el('nu').value = ''; el('np').value = '';
    await load();
  } catch (e) { bad(e.message); } finally { el('doAdd').disabled = false; }
};

el('doReset').onclick = async function(){
  bad(''); ok('');
  var u = el('ruser').value.trim(), p = el('rpass').value;
  if (!u || !p) { bad('请填写用户名和新密码'); return; }
  el('doReset').disabled = true;
  try {
    await api('/api/admin/users/password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: u, newPassword: p }) });
    ok('已重置 ' + u + ' 的密码'); el('ruser').value = ''; el('rpass').value = '';
  } catch (e) { bad(e.message); } finally { el('doReset').disabled = false; }
};

el('doSetup').onclick = async function(){
  bad(''); ok('');
  var p = el('sp').value, p2 = el('sp2').value;
  if (!p || p.length < 6) { bad('密码至少 6 位'); return; }
  if (p !== p2) { bad('两次输入的密码不一致'); return; }
  el('doSetup').disabled = true;
  el('doSetup').textContent = '正在创建…';
  try {
    var r = await api('/api/admin/setup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: p }) });
    if (r.token) setToken(r.token);
    ok('管理员已创建，正在进入控制台…');
    setTimeout(function(){ location.href = backUrl(); }, 900);
  } catch (e) {
    bad(e.message);
    el('doSetup').textContent = '初始化管理员';
    el('doSetup').disabled = false;
  }
};

boot();
`;

  return page("账号管理", body, script);
}
