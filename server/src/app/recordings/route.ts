export const dynamic = "force-dynamic";

/**
 * 手机端录音收听页。
 * 打开 https://<host>/recordings?t=<token> 即可列出当前账号的所有手环录音，
 * 逐条 <audio> 播放 + 下载。token 也可在页面输入框里补填（存 localStorage）。
 * 自包含 HTML（托管反代会拦截 /_next/static，故 CSS/JS 全内联）。
 */
function page(): string {
  return `<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>手环录音 · 收听</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:-apple-system,"PingFang SC",sans-serif;background:#0f1420;color:#e8eef7}
.wrap{max-width:640px;margin:0 auto;padding:20px}
h1{font-size:20px;margin:0 0 4px}.sub{color:#8a97a8;font-size:13px;margin-bottom:16px}
.bar{display:flex;gap:8px;margin-bottom:16px}
input{flex:1;min-width:0;background:#1b2433;border:1px solid #2b3a50;color:#e8eef7;border-radius:10px;padding:10px 12px;font-size:14px}
button{background:#2563eb;color:#fff;border:0;border-radius:10px;padding:10px 16px;font-size:14px}
.card{background:#161e2c;border:1px solid #263349;border-radius:14px;padding:14px;margin-bottom:12px}
.name{font-size:15px;font-weight:600}.meta{color:#8a97a8;font-size:12px;margin:4px 0 10px}
audio{width:100%}.dl{display:inline-block;margin-top:8px;color:#60a5fa;font-size:13px;text-decoration:none}
.empty{text-align:center;color:#7c8899;padding:40px 0;font-size:14px}
.err{background:#3a1d24;color:#ff9aa5;border-radius:10px;padding:10px;font-size:13px;margin-bottom:12px}
</style></head><body>
<div class="wrap">
<h1>🎙 手环录音</h1>
<div class="sub">原生录音机 → 服务端 → 手机收听</div>
<div class="bar"><input id="tok" placeholder="访问令牌 token（粘贴登录后拿到的 token）"><button onclick="load()">刷新</button></div>
<div id="msg"></div><div id="list"></div>
</div>
<script>
(function(){
  var u=new URL(location.href);
  var t=u.searchParams.get('t')||u.searchParams.get('token')||'';
  if(t){document.getElementById('tok').value=t;localStorage.setItem('rec_tok',t)}
  else{document.getElementById('tok').value=localStorage.getItem('rec_tok')||''}
})();
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function load(){
  var t=document.getElementById('tok').value.trim();
  var box=document.getElementById('msg');var list=document.getElementById('list');
  if(!t){box.innerHTML='<div class="err">请先填入 token</div>';return}
  localStorage.setItem('rec_tok',t);
  box.innerHTML='';list.innerHTML='<div class="empty">加载中…</div>';
  fetch('/api/watch/recording?t='+encodeURIComponent(t),{credentials:'same-origin'})
   .then(function(r){return r.json()})
   .then(function(d){
     if(!d.success){box.innerHTML='<div class="err">'+esc((d.error&&d.error.message)||'加载失败')+'</div>';list.innerHTML='';return}
     if(!d.items||!d.items.length){list.innerHTML='<div class="empty">还没有录音。先用手环录音机录一段，再用同步器上传。</div>';return}
     var h='';
     d.items.forEach(function(it){
       var url=it.url+(it.url.indexOf('?')>=0?'&':'?')+'t='+encodeURIComponent(t);
       var kb=Math.round(it.size/1024);
       var d=new Date(it.mtime);
       h+='<div class="card"><div class="name">🎵 '+esc(it.name)+'</div>'+
          '<div class="meta">'+kb+' KB · '+d.toLocaleString()+'</div>'+
          '<audio controls preload="none" src="'+esc(url)+'"></audio>'+
          '<a class="dl" href="'+esc(url)+'" download>⬇ 下载</a></div>';
     });
     list.innerHTML=h;
   })
   .catch(function(e){box.innerHTML='<div class="err">网络错误：'+esc(e.message||e)+'</div>';list.innerHTML=''});
}
load();
</script></body></html>`;
}

export async function GET() {
  return new Response(page(), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}
