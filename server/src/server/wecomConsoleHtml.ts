/**
 * 微信RT（企业微信自建应用）配置台：自包含 HTML，零外部资源。
 * 独立于 QQ 控制台，避免触碰 QQ 版的复杂状态逻辑。
 *
 * 导航入口：/wecom
 */
const CSS = `
*{box-sizing:border-box}
body{margin:0;background:#0b1110;color:#e6f1ee;font:14px/1.5 -apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif}
.wrap{max-width:440px;margin:0 auto;padding:24px 16px 48px}
.head{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px}
.brand{display:flex;align-items:center;gap:12px}
.logo{width:44px;height:44px;border-radius:14px;background:#1a73e8;display:grid;place-items:center;font-size:20px;font-weight:700;color:#fff}
.t1{font-size:17px;font-weight:700}
.t2{font-size:12px;color:#8aa39d}
.card{background:#111a18;border:1px solid #1f2c29;border-radius:16px;padding:16px;margin-bottom:12px}
.card h3{margin:0 0 12px;font-size:14px;font-weight:600}
label{display:block;font-size:12px;color:#8aa39d;margin:0 0 4px}
input{width:100%;height:42px;padding:0 12px;border-radius:10px;border:1px solid #223330;background:#0d1614;color:#e6f1ee;font-size:14px;outline:none}
input:focus{border-color:#1f9c88}
button{height:42px;border:0;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer}
.btn{width:100%;background:#1a73e8;color:#fff;margin-top:12px}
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
.small{font-size:12px;color:#7b938e;margin-top:8px;word-break:break-all}
code{background:#0d1614;border:1px solid #223330;border-radius:8px;padding:6px 8px;display:block;font-size:12px;color:#8fc4f5;word-break:break-all;margin-top:6px}
select{width:100%;height:42px;padding:0 12px;border-radius:10px;border:1px solid #223330;background:#0d1614;color:#e6f1ee;font-size:14px}
.step{font-size:12px;color:#a9c2bc;margin:6px 0}
.step b{color:#3fd0b0}
`;

const JS_HELPERS = `
var SC = new URLSearchParams(location.search).get('sharecode');
var TK = 'qqrt_token';
function token(){ try { return localStorage.getItem(TK) || ''; } catch(e){ return ''; } }
function setToken(t){ try { t ? localStorage.setItem(TK,t) : localStorage.removeItem(TK); } catch(e){} }
function apiUrl(p){
  var qs = [];
  if (SC) qs.push('sharecode=' + encodeURIComponent(SC));
  var t = token();
  if (t) qs.push('t=' + encodeURIComponent(t));
  return qs.length ? p + (p.indexOf('?') >= 0 ? '&' : '?') + qs.join('&') : p;
}
async function api(p, opts){
  var r = await fetch(apiUrl(p), opts || {});
  var j = null; try { j = await r.json(); } catch(e){}
  if (!r.ok || (j && j.success === false)) { throw new Error((j && j.error && j.error.message) || ('请求失败 HTTP ' + r.status)); }
  return j || {};
}
function el(id){ return document.getElementById(id); }
function showErr(m){ var e = el('err'); if (e) e.textContent = m || ''; }
function showOk(m){ var o = el('ok'); if (o) o.textContent = m || ''; }
`;

export function wecomConsoleHtml(): string {
  const body = `
<div class="head">
  <div class="brand">
    <div class="logo">微</div>
    <div>
      <div class="t1">微信RT 配置台</div>
      <div class="t2" id="who">企业微信自建应用 · 手表收发</div>
    </div>
  </div>
  <a href="/" id="toQq" style="font-size:13px;color:#8aa39d">QQ版 ›</a>
</div>

<div class="card" id="loginCard">
  <h3>登录控制台账号</h3>
  <label>账号</label>
  <input id="u" value="admin" autocomplete="username">
  <label style="margin-top:10px">密码</label>
  <input id="p" type="password" autocomplete="current-password">
  <button class="btn" id="doLogin">登录</button>
  <div class="err" id="err"></div>
  <div class="ok" id="ok"></div>
</div>

<div id="panel" style="display:none">
  <div class="card">
    <h3>运行状态</h3>
    <div class="kv"><span>平台</span><span id="stPlatform">—</span></div>
    <div class="kv"><span>状态</span><span class="pill off" id="stPill">未配置</span></div>
    <div class="kv"><span>CorpID</span><span id="stCorp">—</span></div>
    <div class="kv"><span>AgentID</span><span id="stAgent">—</span></div>
    <div class="err" id="stErr" style="margin-top:6px"></div>
  </div>

  <div class="card">
    <h3>① 配置企业微信应用</h3>
    <div class="step">在企业微信管理后台创建<b>自建应用</b>，拿到 CorpID / Secret / AgentID。</div>
    <label>CorpID</label>
    <input id="corpId" placeholder="如 ww1234567890abcdef">
    <label style="margin-top:10px">应用 Secret</label>
    <input id="secret" type="password" placeholder="自建应用的 Secret">
    <label style="margin-top:10px">AgentID</label>
    <input id="agentId" placeholder="如 1000002">
    <label style="margin-top:10px">Token（回调验证用）</label>
    <input id="token" placeholder="自定义，如 WechatRT2026">
    <label style="margin-top:10px">EncodingAESKey（43 位）</label>
    <input id="aesKey" placeholder="43 位字母数字">
    <div class="small">回调模式：默认安全模式（需 EncodingAESKey）。若企业微信后台选了明文模式，勾选下面。</div>
    <label style="margin-top:8px"><input type="checkbox" id="plaintext" style="width:auto;height:auto;display:inline"> 明文模式（不加密回调）</label>
    <button class="btn" id="doSave">保存并测试连接</button>
    <button class="btn2" id="doClear" style="width:100%;margin-top:8px">清除企业微信凭证</button>
  </div>

  <div class="card">
    <h3>② 配置回调地址</h3>
    <div class="step">把下面 URL 填到企业微信后台「应用 → 接收消息 → 设置API接收」的 URL 栏，Token / EncodingAESKey 与上表一致。</div>
    <code id="callbackUrl">登录并保存后显示</code>
    <button class="btn2" id="doCopyUrl" style="width:100%;margin-top:8px">复制回调 URL</button>
    <div class="small">URL 末尾的 userId 用于区分不同账号，请勿删除或修改。</div>
  </div>

  <div class="card">
    <h3>③ 手表连接</h3>
    <div class="step">手环「服务器地址」填本站域名（分享码/sharecode 会自动带上）。手表用同一控制台账号登录即可收发企业微信消息。</div>
    <code id="siteUrl">—</code>
  </div>

  <div class="card">
    <h3>平台切换</h3>
    <div class="kv"><span>当前手表消息来源</span><span id="curPlatform">—</span></div>
    <div class="row">
      <button class="btn2" id="toWecom">切到微信RT</button>
      <button class="btn2" id="toQQ">切回 QQ</button>
    </div>
    <div class="small">切换只改变手表收发消息用哪个机器人，不影响另一套配置。</div>
  </div>

  <div class="err" id="err2"></div>
  <div class="ok" id="ok2"></div>
</div>`;

  const script = `
var curCfg = null;
function showCfg(cfg){
  if (!cfg) return;
  el('corpId').value = cfg.corpId || '';
  el('agentId').value = cfg.agentId || '';
  el('token').value = '';
  el('aesKey').value = '';
  el('plaintext').checked = !!cfg.plaintext;
}
async function refresh(){
  var r = await api('/api/wecom/config', { cache: 'no-store' });
  var s = r.status || {};
  curCfg = r.config;
  el('stPlatform').textContent = '微信RT（企业微信）';
  var p = el('stPill');
  var connected = !!s.connected;
  p.textContent = connected ? '已配置' : '未配置';
  p.className = 'pill ' + (connected ? 'on' : 'off');
  el('stCorp').textContent = s.corpId || '—';
  el('stAgent').textContent = s.agentId || '—';
  el('stErr').textContent = s.lastError || '';
  el('callbackUrl').textContent = s.callbackUrl || '登录并保存后显示';
  el('siteUrl').textContent = location.origin + (SC ? '/?sharecode=' + encodeURIComponent(SC) : '/');
  el('curPlatform').textContent = '—';
  showCfg(curCfg);
  var pr = await api('/api/wecom/config', { cache: 'no-store' });
}
async function boot(){
  if (!token()) return;
  try {
    await api('/api/wecom/config', { cache: 'no-store' });
    el('loginCard').style.display = 'none';
    el('panel').style.display = 'block';
    await refresh();
  } catch(e){ setToken(''); }
}
el('doLogin').onclick = async function(){
  showErr(''); showOk('');
  var u = el('u').value.trim(), p = el('p').value;
  if (!u || !p) { showErr('请输入账号和密码'); return; }
  el('doLogin').disabled = true;
  try {
    var r = await api('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: u, password: p }) });
    if (r.token) setToken(r.token);
    el('loginCard').style.display = 'none';
    el('panel').style.display = 'block';
    await refresh();
  } catch(e){ showErr(e.message); } finally { el('doLogin').disabled = false; }
};
el('doSave').onclick = async function(){
  showErr(''); showOk('');
  var body = {
    corpId: el('corpId').value.trim(),
    secret: el('secret').value.trim(),
    agentId: el('agentId').value.trim(),
    token: el('token').value.trim(),
    encodingAESKey: el('aesKey').value.trim(),
    plaintext: el('plaintext').checked,
    test: true
  };
  if (!body.corpId || !body.agentId) { showErr('请填写 CorpID 与 AgentID'); return; }
  if (!body.secret && curCfg) body.secret = '';
  el('doSave').disabled = true;
  try {
    await api('/api/wecom/config', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    el('secret').value = '';
    showOk('保存成功，连接测试通过。请把回调 URL 填到企业微信后台。');
    await refresh();
  } catch(e){ showErr('保存失败：' + e.message); } finally { el('doSave').disabled = false; }
};
el('doClear').onclick = async function(){
  if (!confirm('确定清除企业微信凭证？')) return;
  try { await api('/api/wecom/config', { method: 'DELETE' }); showOk('已清除'); await refresh(); }
  catch(e){ showErr(e.message); }
};
el('doCopyUrl').onclick = function(){
  var u = el('callbackUrl').textContent;
  if (navigator.clipboard) navigator.clipboard.writeText(u).then(function(){ showOk('已复制回调 URL'); });
  else showErr('请手动复制上面的 URL');
};
async function switchPlatform(p){
  try { await api('/api/wecom/config', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ platform: p }) }); showOk('已切换到 ' + (p === 'wecom' ? '微信RT' : 'QQ')); }
  catch(e){ showErr(e.message); }
}
el('toWecom').onclick = function(){ switchPlatform('wecom'); };
el('toQQ').onclick = function(){ switchPlatform('qq'); };
el('toQq').onclick = function(ev){ ev.preventDefault(); location.href = apiUrl('/'); };
boot();
`;

  return `<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0b1110">
<title>微信RT 配置台</title>
<style>${CSS}</style>
</head><body>
<div class="wrap">${body}</div>
<script>${JS_HELPERS}
${script}
</script>
</body></html>`;
}
