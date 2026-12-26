export default function(global, globalThis, window, $app_exports$, $app_evaluate$) {
    var org_app_require = $app_require$;
            var __atFix = (function(){
            function label(id){ return '@' + String(id||'').slice(-6); }
            return function(x){
              return String(x||'')
                .replace(/<@everyone>/gi,'@全体成员')
                .replace(/<@!?([0-9A-Za-z_:-]{6,})>/g,(_m,id)=>label(id))
                .replace(/<qqbot-at-user\s+id="([^"]+)"\s*\/?>/gi,(_m,id)=>label(id))
                .replace(/<qqbot-at-everyone\s*\/?>/gi,'@全体成员');
            };
          })();
    (function(global, globalThis, window, $app_exports$, $app_evaluate$) {
        var setTimeout = global.setTimeout;
        var setInterval = global.setInterval;
        var clearTimeout = global.clearTimeout;
        var clearInterval = global.clearInterval;
        var $app_require$1 = global.$app_require$ || org_app_require;
        var createPageHandler = function() {
            return (()=>{
                var __webpack_modules__ = {
                    "./src/common/api.js" (__unused_rspack_module, exports, __webpack_require__) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports.DEFAULT_SHARECODE = exports.DEFAULT_HOST = exports.DEFAULT_BASE = void 0;
                        exports.back = back;
                        exports.buildUrl = buildUrl;
                        exports.cacheConversations = cacheConversations;
                        exports.cacheMessages = cacheMessages;
                        exports.clearLogin = clearLogin;
                        exports.clearMessageCache = clearMessageCache;
                        exports.clearNotified = clearNotified;
                        exports.clearRememberedLogin = clearRememberedLogin;
                        exports.firstImageIndex = firstImageIndex;
                        exports.firstVideoIndex = firstVideoIndex;
                        exports.get = get;
                        exports.getAccount = getAccount;
                        exports.getDeviceSnapshot = getDeviceSnapshot;
                        exports.getHost = getHost;
                        exports.getToken = getToken;
                        exports.go = go;
                        exports.hasAuth = hasAuth;
                        exports.hhmm = hhmm;
                        exports.isOffline = isOffline;
                        exports.isRetryableNetCode = isRetryableNetCode;
                        exports.isShortCode = isShortCode;
                        exports.listTime = listTime;
                        exports.loadAuth = loadAuth;
                        exports.loadCachedConversations = loadCachedConversations;
                        exports.loadCachedMessages = loadCachedMessages;
                        exports.loadOfflineFlag = loadOfflineFlag;
                        exports.loadRememberedLogin = loadRememberedLogin;
                        exports.localCacheSummary = localCacheSummary;
                        exports.messageCacheStats = messageCacheStats;
                        exports.msgTag = msgTag;
                        exports.msgText = msgText;
                        exports.netFailMsg = netFailMsg;
                        exports.normHost = normHost;
                        exports.notifyEnabled = notifyEnabled;
                        exports.notifyNewMessages = notifyNewMessages;
                        exports.pad2 = pad2;
                        exports.post = post;
                        exports.prettyTitle = prettyTitle;
                        exports.avatarCharOf = avatarCharOf;
                        exports.previewText = previewText;
                        exports.probeNetwork = probeNetwork;
                        exports.publishMessageNotification = publishMessageNotification;
                        exports.replace = replace;
                        exports.request = request;
                        exports.resolveShortCode = resolveShortCode;
                        exports.saveHost = saveHost;
                        exports.saveLogin = saveLogin;
                        exports.saveRememberedLogin = saveRememberedLogin;
                        exports.sdel = sdel;
                        exports.setNotifyEnabled = setNotifyEnabled;
                        exports.setOffline = setOffline;
                        exports.sget = sget;
                        exports.sset = sset;
                        exports.testHost = testHost;
                        exports.toast = toast;
                        exports.voiceAsrText = voiceAsrText;
                        var _system = _interopRequireDefault($app_require$1("@app-module/system.fetch"));
                        var _system2 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                        var _system3 = _interopRequireDefault($app_require$1("@app-module/system.prompt"));
                        var _system4 = _interopRequireDefault($app_require$1("@app-module/system.router"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        const K_HOST = 'qq_host';
                        const K_TOKEN = 'qq_token';
                        const K_ACCT = 'qq_acct';
                        const K_SAVED_LOGIN = 'qq_saved_login';
                        const K_AUTO_LOGIN = 'qq_auto_login';
                        const K_FONT = 'qq_font';
                        const K_TRIM = 'qq_trim';
                        const auth = {
                            host: '',
                            token: '',
                            account: ''
                        };
                        function sget(key, cb) {
                            try {
                                _system2.default.get({
                                    key: key,
                                    default: '',
                                    success: function(v) {
                                        cb && cb('string' == typeof v ? v : v && v.value || '');
                                    },
                                    fail: function() {
                                        cb && cb('');
                                    }
                                });
                            } catch (e) {
                                cb && cb('');
                            }
                        }
                        function sset(key, val, cb) {
                            try {
                                _system2.default.set({
                                    key: key,
                                    value: String(null == val ? '' : val),
                                    success: function() {
                                        cb && cb(null);
                                    },
                                    fail: function() {
                                        cb && cb(new Error('本地存储写入失败'));
                                    }
                                });
                            } catch (e) {
                                cb && cb(e);
                            }
                        }
                        function sdel(key, cb) {
                            try {
                                _system2.default.delete({
                                    key: key,
                                    success: function() {
                                        cb && cb(null);
                                    },
                                    fail: function() {
                                        cb && cb(new Error('本地存储删除失败'));
                                    }
                                });
                            } catch (e) {
                                cb && cb(e);
                            }
                        }
                        const MC_INDEX = 'qq_mc_idx';
                        const MC_PREFIX = 'qq_mc_';
                        const MC_KEEP = 80;
                        function mcKey(cid) {
                            return MC_PREFIX + String(cid || '');
                        }
                        function slimMsg(m) {
                            m = m || {};
                            const atts = [];
                            const src = Array.isArray(m.attachments) ? m.attachments : [];
                            for(let i = 0; i < src.length && i < 6; i++){
                                const a = src[i] || {};
                                atts.push({
                                    kind: a.kind || '',
                                    contentType: a.contentType || '',
                                    width: a.width || 0,
                                    height: a.height || 0,
                                    asrText: a.asrText || '',
                                    framesUrl: a.framesUrl || ''
                                });
                            }
                            return {
                                id: String(m.id || ''),
                                seq: Number(m.seq) || 0,
                                createdAt: Number(m.createdAt) || 0,
                                direction: m.direction || 'in',
                                msgType: m.msgType || '',
                                senderName: m.senderName || '',
                                senderOpenid: m.senderOpenid || m.openid || '',
                                senderAvatar: m.senderAvatar || '',
                                text: String(m.text || '').slice(0, 500),
                                status: m.status || '',
                                replyId: m.replyId || m.replyMessageId || '',
                                replySender: m.replySender || '',
                                replyPreview: m.replyPreview || '',
                                attachments: atts
                            };
                        }
                                                function cacheMessages() {
    var __args = Array.prototype.slice.call(arguments);
                            sget('qq_cache_off', (off)=>{
                                if (String(off) === '1') {
                                    const cb = __args[__args.length - 1];
                                    cb && cb(null);
                                    return;
                                }
                                __orig_cacheMessages.apply(null, __args);
                            });
                        }
                        function __orig_cacheMessages(cid, list, cb) {

                            if (!cid || !Array.isArray(list)) {
                                cb && cb(new Error('缓存参数无效'));
                                return;
                            }
                            const key = mcKey(cid);
                            const incoming = list.map(slimMsg);
                            sget(key, (raw)=>{
                                let old = [];
                                try {
                                    old = raw ? JSON.parse(raw) : [];
                                } catch (e) {
                                    old = [];
                                }
                                if (!Array.isArray(old)) old = [];
                                const map = {};
                                for(let i = 0; i < old.length; i++)map[String(old[i].id)] = old[i];
                                for(let i = 0; i < incoming.length; i++)map[String(incoming[i].id)] = incoming[i];
                                let merged = [];
                                for(const k in map)merged.push(map[k]);
                                merged.sort((a, b)=>(Number(a.seq) || 0) - (Number(b.seq) || 0));
                                if (merged.length > MC_KEEP) merged = merged.slice(merged.length - MC_KEEP);
                                let json = '';
                                try {
                                    json = JSON.stringify(merged);
                                } catch (e) {
                                    cb && cb(e);
                                    return;
                                }
                                sset(key, json, (err)=>{
                                    if (err) {
                                        cb && cb(err);
                                        return;
                                    }
                                    sget(MC_INDEX, (idxRaw)=>{
                                        let idx = [];
                                        try {
                                            idx = idxRaw ? JSON.parse(idxRaw) : [];
                                        } catch (e) {
                                            idx = [];
                                        }
                                        if (!Array.isArray(idx)) idx = [];
                                        if (idx.indexOf(String(cid)) < 0) {
                                            idx.push(String(cid));
                                            sset(MC_INDEX, JSON.stringify(idx), ()=>{
                                                cb && cb(null);
                                            });
                                        } else cb && cb(null);
                                    });
                                });
                            });
                        }
                                                function loadCachedMessages() {
    var __args = Array.prototype.slice.call(arguments);
                            sget('qq_cache_off', (off)=>{
                                if (String(off) === '1') {
                                    const cb = __args[__args.length - 1];
                                    cb && cb([]);
                                    return;
                                }
                                __orig_loadCachedMessages.apply(null, __args);
                            });
                        }
                        function __orig_loadCachedMessages(cid, cb) {

                            if (!cid) {
                                cb && cb([]);
                                return;
                            }
                            sget(mcKey(cid), (raw)=>{
                                let arr = [];
                                try {
                                    arr = raw ? JSON.parse(raw) : [];
                                } catch (e) {
                                    arr = [];
                                }
                                cb && cb(Array.isArray(arr) ? arr : []);
                            });
                        }
                        function clearMessageCache(cb) {
                            sget(MC_INDEX, (raw)=>{
                                let idx = [];
                                try {
                                    idx = raw ? JSON.parse(raw) : [];
                                } catch (e) {
                                    idx = [];
                                }
                                if (!Array.isArray(idx)) idx = [];
                                let done = 0;
                                const total = idx.length;
                                const finish = ()=>{
                                    sdel(MC_INDEX, ()=>{
                                        cb && cb(null, total);
                                    });
                                };
                                if (!total) return void finish();
                                for(let i = 0; i < idx.length; i++)sdel(mcKey(idx[i]), ()=>{
                                    done++;
                                    if (done >= total) finish();
                                });
                            });
                        }
                        function messageCacheStats(cb) {
                            sget(MC_INDEX, (raw)=>{
                                let idx = [];
                                try {
                                    idx = raw ? JSON.parse(raw) : [];
                                } catch (e) {
                                    idx = [];
                                }
                                if (!Array.isArray(idx)) idx = [];
                                let convs = 0, msgs = 0, finished = 0;
                                if (!idx.length) {
                                    cb && cb({
                                        convs: 0,
                                        msgs: 0
                                    });
                                    return;
                                }
                                for(let i = 0; i < idx.length; i++)sget(mcKey(idx[i]), (r)=>{
                                    let arr = [];
                                    try {
                                        arr = r ? JSON.parse(r) : [];
                                    } catch (e) {
                                        arr = [];
                                    }
                                    if (Array.isArray(arr) && arr.length) {
                                        convs++;
                                        msgs += arr.length;
                                    }
                                    finished++;
                                    if (finished >= idx.length) cb && cb({
                                        convs: convs,
                                        msgs: msgs
                                    });
                                });
                            });
                        }
                        const K_CONV_CACHE = 'qq_conv_cache';
                        const K_OFFLINE = 'qq_offline';
                                                function cacheConversations() {
    var __args = Array.prototype.slice.call(arguments);
                            sget('qq_cache_off', (off)=>{
                                if (String(off) === '1') {
                                    const cb = __args[__args.length - 1];
                                    cb && cb(null);
                                    return;
                                }
                                __orig_cacheConversations.apply(null, __args);
                            });
                        }
                        function __orig_cacheConversations(list, cb) {

                            if (!Array.isArray(list)) {
                                cb && cb(new Error('会话缓存参数无效'));
                                return;
                            }
                            const slim = [];
                            for(let i = 0; i < list.length; i++){
                                const c = list[i] || {};
                                slim.push({
                                    id: String(c.id || ''),
                                    scope: c.scope || 'c2c',
                                    title: String(c.title || ''),
                                    unread: Number(c.unread) || 0,
                                    lastPreview: String(c.lastPreview || ''),
                                    lastMessageAt: Number(c.lastMessageAt) || 0
                                });
                            }
                            let json = '';
                            try {
                                json = JSON.stringify({
                                    at: Date.now(),
                                    list: slim
                                });
                            } catch (e) {
                                cb && cb(e);
                                return;
                            }
                            sset(K_CONV_CACHE, json, (err)=>{
                                cb && cb(err || null);
                            });
                        }
                                                function loadCachedConversations() {
    var __args = Array.prototype.slice.call(arguments);
                            sget('qq_cache_off', (off)=>{
                                if (String(off) === '1') {
                                    const cb = __args[__args.length - 1];
                                    cb && cb([]);
                                    return;
                                }
                                __orig_loadCachedConversations.apply(null, __args);
                            });
                        }
                        function __orig_loadCachedConversations(cb) {

                            sget(K_CONV_CACHE, (raw)=>{
                                let obj = null;
                                try {
                                    obj = raw ? JSON.parse(raw) : null;
                                } catch (e) {
                                    obj = null;
                                }
                                if (!obj || !Array.isArray(obj.list)) obj = {
                                    at: 0,
                                    list: []
                                };
                                cb && cb(obj);
                            });
                        }
                        function localCacheSummary(cb) {
                            loadCachedConversations((conv)=>{
                                messageCacheStats((s)=>{
                                    cb && cb({
                                        convs: conv.list.length,
                                        msgs: s && s.msgs || 0,
                                        at: conv.at || 0
                                    });
                                });
                            });
                        }
                        function setOffline(on, cb) {
                            sset(K_OFFLINE, on ? '1' : '0', (err)=>{
                                if (void 0 !== __webpack_require__.g) __webpack_require__.g.__offline = !!on;
                                cb && cb(err || null);
                            });
                        }
                        function isOffline() {
                            return !!(void 0 !== __webpack_require__.g && __webpack_require__.g.__offline);
                        }
                        function loadOfflineFlag(cb) {
                            sget(K_OFFLINE, (v)=>{
                                if (void 0 !== __webpack_require__.g) __webpack_require__.g.__offline = '1' === String(v);
                                cb && cb(!!__webpack_require__.g.__offline);
                            });
                        }
                        const K_NOTIFY = 'qq_notify';
                        const K_NOTIFY_SEEN = 'qq_notify_seen';
                        let _notifyApi;
                        function getNotifyApi() {
                            if (void 0 !== _notifyApi) return _notifyApi;
                            try {
                                _notifyApi = $app_require$1("@app-module/system.notification") || null;
                            } catch (e) {
                                _notifyApi = null;
                            }
                            return _notifyApi;
                        }
                        function notifyEnabled(cb) {
                            sget(K_NOTIFY, (v)=>{
                                cb && cb('0' !== String(v));
                            });
                        }
                        function setNotifyEnabled(on, cb) {
                            sset(K_NOTIFY, on ? '1' : '0', (err)=>{
                                cb && cb(err || null);
                            });
                        }
                        function publishMessageNotification(opts, cb) {
                            cb && cb(null);
                        }
                        function notifyNewMessages(groups, convMap, cb) {
                            notifyEnabled(function(on) {
                                if (!on || !Array.isArray(groups) || !groups.length) {
                                    cb && cb();
                                    return;
                                }
                                const picks = [];
                                for(let g = 0; g < groups.length; g++){
                                    const grp = groups[g] || {};
                                    const cid = String(grp.conversationId || '');
                                    const msgs = Array.isArray(grp.messages) ? grp.messages : [];
                                    let last = null;
                                    for(let k = msgs.length - 1; k >= 0; k--){
                                        const m = msgs[k] || {};
                                        if ('in' === String(m.direction || 'in')) {
                                            last = m;
                                            break;
                                        }
                                    }
                                    if (last) picks.push({
                                        cid: cid,
                                        msg: last
                                    });
                                }
                                if (!picks.length) {
                                    cb && cb();
                                    return;
                                }
                                sget(K_NOTIFY_SEEN, function(raw) {
                                    let seen = [];
                                    try {
                                        seen = raw ? JSON.parse(raw) : [];
                                    } catch (e) {
                                        seen = [];
                                    }
                                    if (!Array.isArray(seen)) seen = [];
                                    const fresh = [];
                                    const newIds = [];
                                    for(let i = 0; i < picks.length; i++){
                                        const p = picks[i];
                                        const id = String(p.msg.id || p.msg.seq || '');
                                        if (!(!id || seen.indexOf(id) >= 0)) {
                                            fresh.push(p);
                                            newIds.push(id);
                                        }
                                    }
                                    if (!fresh.length) {
                                        cb && cb();
                                        return;
                                    }
                                    const send = fresh.slice(-3);
                                    for(let i = 0; i < send.length; i++){
                                        const p = send[i];
                                        const conv = (convMap || {})[p.cid] || {};
                                        const sender = String(p.msg.senderName || '').trim();
                                        const body = previewText(p.msg) || '[新消息]';
                                        const convTitle = conv.title ? prettyTitle(conv.title, conv.scope) : 'QQRT 新消息';
                                        const withSender = 'group' === conv.scope && sender ? sender + '：' + body : body;
                                        const title = 'group' === conv.scope ? convTitle : sender || convTitle;
                                        publishMessageNotification({
                                            id: p.msg.seq,
                                            title: title,
                                            text: withSender
                                        }, function() {});
                                    }
                                    sget(K_NOTIFY_SEEN, function(raw2) {
                                        let seen2 = [];
                                        try {
                                            seen2 = raw2 ? JSON.parse(raw2) : [];
                                        } catch (e) {
                                            seen2 = [];
                                        }
                                        if (!Array.isArray(seen2)) seen2 = [];
                                        for(let i = 0; i < newIds.length; i++)if (seen2.indexOf(newIds[i]) < 0) seen2.push(newIds[i]);
                                        if (seen2.length > 200) seen2 = seen2.slice(seen2.length - 200);
                                        sset(K_NOTIFY_SEEN, JSON.stringify(seen2), function() {
                                            cb && cb();
                                        });
                                    });
                                });
                            });
                        }
                        function clearNotified(cb) {
                            sset(K_NOTIFY_SEEN, '', cb);
                        }
                        function normHost(v) {
                            var s = String(v || '').trim();
                            if (!s) return '';
                            if (/^[A-Za-z0-9_-]{6,40}$/.test(s)) return DEFAULT_BASE + '/?sharecode=' + s.toUpperCase();
                            if (s.indexOf('://') < 0) {
                                var isLocal = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/i.test(s);
                                s = (isLocal ? 'http://' : 'https://') + s;
                            }
                            while(s.length > 1 && '/' === s.charAt(s.length - 1))s = s.substring(0, s.length - 1);
                            return s;
                        }
                        function isShortCode(v) {
                            return /^#[A-Za-z0-9]{5,32}$/.test(String(v || '').trim());
                        }
                        function resolveShortCode(code, cb) {
                            const url = 'https://dpaste.com/' + String(code || '').trim().replace(/^#/, '') + '.txt';
                            try {
                                _system.default.fetch({
                                    url: url,
                                    method: 'GET',
                                    responseType: 'text',
                                    success: function(resp) {
                                        const txt = String(resp && resp.data || '').trim();
                                        /^https?:\/\/[^\/\s]+/i.test(txt) ? cb(null, txt) : cb(new Error('短码内容不是有效地址'));
                                    },
                                    fail: function() {
                                        cb(new Error('短码解析失败，请检查网络'));
                                    }
                                });
                            } catch (e) {
                                cb(new Error('短码解析失败'));
                            }
                        }
                        function loadAuth(cb) {
                            sget(K_HOST, function(h) {
                                auth.host = normHost(h);
                                sget(K_TOKEN, function(t) {
                                    auth.token = String(t || '');
                                    sget(K_ACCT, function(a) {
                                        auth.account = String(a || '');
                                        cb && cb();
                                    });
                                });
                            });
                        }
                        function saveHost(host, cb) {
                            const h = normHost(host);
                            if (!h) {
                                cb && cb(new Error('地址无效'));
                                return;
                            }
                            auth.host = h;
                            sset(K_HOST, h, cb);
                        }
                        function saveLogin(token, account, cb) {
                            auth.token = String(token || '');
                            auth.account = String(account || '');
                            sset(K_TOKEN, auth.token, (tokenErr)=>{
                                if (tokenErr) {
                                    cb && cb(tokenErr);
                                    return;
                                }
                                sset(K_ACCT, auth.account, cb);
                            });
                        }
                        function saveRememberedLogin(host, account, password, cb) {
                            const value = JSON.stringify({
                                host: normHost(host),
                                account: String(account || ''),
                                password: String(password || '')
                            });
                            sset(K_SAVED_LOGIN, value, (err)=>{
                                if (err) {
                                    cb && cb(err);
                                    return;
                                }
                                sset(K_AUTO_LOGIN, '1', (enableErr)=>{
                                    if (!enableErr) {
                                        cb && cb(null);
                                        return;
                                    }
                                    sdel(K_SAVED_LOGIN, ()=>{
                                        cb && cb(enableErr);
                                    });
                                });
                            });
                        }
                        function clearRememberedLogin(cb) {
                            sdel(K_SAVED_LOGIN, (err)=>{
                                if (err) return void sset(K_AUTO_LOGIN, '0', ()=>{
                                    cb && cb(err);
                                });
                                sset(K_AUTO_LOGIN, '0', cb);
                            });
                        }
                        function loadRememberedLogin(cb) {
                            sget(K_AUTO_LOGIN, (enabled)=>{
                                sget(K_SAVED_LOGIN, (raw)=>{
                                    if ('1' !== enabled) {
                                        cb && cb({
                                            enabled: false,
                                            host: '',
                                            account: '',
                                            password: ''
                                        });
                                        return;
                                    }
                                    let saved = null;
                                    try {
                                        saved = raw ? JSON.parse(raw) : null;
                                    } catch (e) {}
                                    cb && cb({
                                        enabled: true,
                                        host: normHost(saved && saved.host || ''),
                                        account: saved && saved.account || '',
                                        password: saved && saved.password || ''
                                    });
                                });
                            });
                        }
                        function clearLogin(cb) {
                            auth.token = '';
                            sset(K_TOKEN, '', cb);
                        }
                        function getHost() {
                            return auth.host;
                        }
                        function getToken() {
                            return auth.token;
                        }
                        function getAccount() {
                            return auth.account;
                        }
                        function hasAuth() {
                            return !!(auth.host && auth.token);
                        }
                        const DEFAULT_BASE = exports.DEFAULT_BASE = 'https://qqrt-chat-server.apps.workbuddy.host';
                        const DEFAULT_SHARECODE = exports.DEFAULT_SHARECODE = 'TFK3NX7DXP';
                        const DEFAULT_HOST = exports.DEFAULT_HOST = DEFAULT_BASE + '/?sharecode=' + DEFAULT_SHARECODE;
                        function buildUrl(path, params) {
                            var host = String(auth.host || '');
                            var baseQuery = '';
                            var qi = host.indexOf('?');
                            if (qi >= 0) {
                                baseQuery = host.substring(qi + 1);
                                host = host.substring(0, qi);
                            }
                            var url = host + path;
                            var qs = [];
                            if (baseQuery) qs.push(baseQuery);
                            Object.keys(params || {}).forEach(function(k) {
                                var v = params[k];
                                if (null == v || '' === v) return;
                                qs.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(v)));
                            });
                            if (qs.length) url += (url.indexOf('?') >= 0 ? '&' : '?') + qs.join('&');
                            if (auth.token) url += (url.indexOf('?') >= 0 ? '&' : '?') + 't=' + encodeURIComponent(auth.token);
                            return url;
                        }
                        function parseJson(text) {
                            try {
                                return JSON.parse(String(text || ''));
                            } catch (e) {
                                return null;
                            }
                        }
                        function request(method, path, params, body, cb) {
                            if (!auth.host) {
                                cb && cb({
                                    code: 'NET',
                                    msg: '未设置服务器地址'
                                });
                                return;
                            }
                            const url = buildUrl(path, params);
                            var done = false;
                            function finish(err, obj) {
                                if (done) return;
                                done = true;
                                cb && cb(err, obj);
                            }
                            const opts = {
                                url: url,
                                method: method,
                                responseType: 'text',
                                success: function(resp) {
                                    const code = Number(resp && resp.code || 0);
                                    const obj = parseJson(resp && resp.data);
                                    if (401 === code || obj && false === obj.success && obj.error && 'AUTH_ERROR' === obj.error.type) return void finish({
                                        code: 'AUTH',
                                        msg: '登录已失效'
                                    });
                                    if (403 === code) return void finish({
                                        code: 'BIZ',
                                        msg: '服务器拒绝(403)：地址要填完整分享链接，含 ?sharecode='
                                    });
                                    if (!obj || true !== obj.success) {
                                        const em = obj && obj.error && (obj.error.message || obj.error) || '请求失败 ' + code;
                                        finish({
                                            code: 'BIZ',
                                            msg: String(em)
                                        });
                                        return;
                                    }
                                    finish(null, obj);
                                },
                                fail: function(data, code) {
                                    var c = Number(code) || 0;
                                    if ('GET' === method && retries < 1 && isRetryableNetCode(c)) {
                                        retries++;
                                        try {
                                            setTimeout(fire, 1200);
                                        } catch (e) {
                                            finish({
                                                code: 'NET',
                                                msg: netFailMsg(c)
                                            });
                                        }
                                        return;
                                    }
                                    finish({
                                        code: 'NET',
                                        msg: netFailMsg(c)
                                    });
                                }
                            };
                            if ('POST' === method) {
                                opts.data = JSON.stringify(body || {});
                                opts.header = {
                                    'Content-Type': 'application/json'
                                };
                            }
                            var retries = 0;
                            function fire() {
                                try {
                                    _system.default.fetch(opts);
                                } catch (e) {
                                    finish({
                                        code: 'NET',
                                        msg: '网络请求异常'
                                    });
                                }
                            }
                            fire();
                        }
                        function get(path, params, cb) {
                            request('GET', path, params, null, cb);
                        }
                        function post(path, body, cb) {
                            request('POST', path, null, body, cb);
                        }
                        function testHost(host, cb) {
                            const h = normHost(host);
                            if (!h) return void cb(new Error('地址无效'));
                            const qi = h.indexOf('?');
                            const base = qi >= 0 ? h.substring(0, qi) : h;
                            const query = qi >= 0 ? h.substring(qi) : '';
                            try {
                                _system.default.fetch({
                                    url: base + '/api/watch/test' + query,
                                    method: 'GET',
                                    responseType: 'text',
                                    success: function(resp) {
                                        const obj = parseJson(resp && resp.data);
                                        obj && true === obj.success ? cb(null, obj) : cb(new Error('服务器响应异常'));
                                    },
                                    fail: function() {
                                        cb(new Error('连接失败'));
                                    }
                                });
                            } catch (e) {
                                cb(new Error('连接失败'));
                            }
                        }
                        function isRetryableNetCode(c) {
                            var n = Number(c) || 0;
                            return 6 === n || 7 === n || 28 === n || 0 === n;
                        }
                        function netFailMsg(code) {
                            var c = Number(code) || 0;
                            if (60 === c || 51 === c) return '证书校验失败(60)：缺根证书，需 CA 补丁';
                            if (6 === c) return '域名解析失败(6)：蜂窝 DNS 未就绪或未给应用联网';
                            if (7 === c) return '连接失败(7)：Wi-Fi / eSIM 数据未通';
                            if (28 === c) return '请求超时(28)：蜂窝建链慢或网络不通';
                            if (403 === c) return '服务器拒绝(403)：分享链接要带 ?sharecode=';
                            return '网络连接失败' + (c ? '(' + c + ')' : '');
                        }
                        function getDeviceSnapshot() {
                            var g = void 0 !== __webpack_require__.g ? __webpack_require__.g : {};
                            var d = g.deviceInfo || {};
                            return {
                                model: d.model || '未知型号',
                                product: d.product || '',
                                brand: d.brand || '',
                                deviceType: d.deviceType || '',
                                osType: d.osType || '',
                                osVersionName: d.osVersionName || '',
                                platformVersionName: d.platformVersionName || '',
                                platformVersionCode: d.platformVersionCode || 0,
                                screenWidth: d.screenWidth || 0,
                                screenHeight: d.screenHeight || 0,
                                screenShape: d.screenShape || g.screenShape || 'rect',
                                isCircle: !!g.isCircle,
                                designH: g.designH || 480,
                                netHint: g.netHint || 'unknown'
                            };
                        }
                        function probeNetwork(cb) {
                            var host = String(auth.host || DEFAULT_HOST);
                            var qi = host.indexOf('?');
                            var base = qi >= 0 ? host.substring(0, qi) : host;
                            var query = qi >= 0 ? host.substring(qi) : '';
                            var url = base + '/api/health' + query;
                            var t0 = Date.now();
                            var done = false;
                            var attempt = 0;
                            var MAX = 3;
                            var watchdog = null;
                            function finish(o) {
                                if (done) return;
                                done = true;
                                if (watchdog) {
                                    try {
                                        clearTimeout(watchdog);
                                    } catch (e) {}
                                }
                                o.ms = Date.now() - t0;
                                o.attempts = attempt;
                                cb && cb(o);
                            }
                            function fire() {
                                attempt++;
                                try {
                                    _system.default.fetch({
                                        url: url,
                                        method: 'GET',
                                        responseType: 'text',
                                        success: function(resp) {
                                            var code = Number(resp && resp.code) || 0;
                                            var obj = parseJson(resp && resp.data);
                                            code >= 200 && code < 300 && obj && false !== obj.ok ? finish({
                                                ok: true,
                                                code: code,
                                                msg: '服务器可达',
                                                hint: 'native'
                                            }) : finish({
                                                ok: false,
                                                code: code,
                                                msg: '服务器返回 ' + code,
                                                hint: 'server'
                                            });
                                        },
                                        fail: function(data, code) {
                                            var c = Number(code) || 0;
                                            if (attempt < MAX && isRetryableNetCode(c)) {
                                                try {
                                                    setTimeout(fire, 1500);
                                                    return;
                                                } catch (e) {}
                                            }
                                            finish({
                                                ok: false,
                                                code: c,
                                                msg: netFailMsg(c),
                                                hint: 60 === c || 51 === c ? 'cert' : 'net'
                                            });
                                        }
                                    });
                                } catch (e) {
                                    finish({
                                        ok: false,
                                        code: 0,
                                        msg: '网络请求异常',
                                        hint: 'net'
                                    });
                                }
                            }
                            try {
                                watchdog = setTimeout(function() {
                                    finish({
                                        ok: false,
                                        code: 28,
                                        msg: netFailMsg(28) + '（无响应）',
                                        hint: 'net'
                                    });
                                }, 15000);
                            } catch (e) {}
                            fire();
                        }
                        function toast(msg) {
                            try {
                                _system3.default.showToast({
                                    message: String(msg || '')
                                });
                            } catch (e) {}
                        }
                        function go(uri, params) {
                            try {
                                _system4.default.push({
                                    uri: uri,
                                    params: params || {}
                                });
                            } catch (e) {}
                        }
                        function back() {
                            try {
                                _system4.default.back();
                            } catch (e) {}
                        }
                        function replace(uri, params) {
                            try {
                                _system4.default.replace({
                                    uri: uri,
                                    params: params || {}
                                });
                            } catch (e) {}
                        }
                        function pad2(n) {
                            return n < 10 ? '0' + n : '' + n;
                        }
                        function hhmm(ts) {
                            const t = Number(ts) || 0;
                            if (!t) return '';
                            const d = new Date(t);
                            return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
                        }
                        function listTime(ts) {
                            const t = Number(ts) || 0;
                            if (!t) return '';
                            const d = new Date(t);
                            const now = new Date();
                            const sameDay = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
                            if (sameDay) return hhmm(t);
                            const y = new Date(now.getTime() - 86400000);
                            if (d.getFullYear() === y.getFullYear() && d.getMonth() === y.getMonth() && d.getDate() === y.getDate()) return '昨天';
                            return d.getMonth() + 1 + '/' + d.getDate();
                        }
                        function msgTag(item) {
                            const t = item && item.msgType || '';
                            if ('image' === t) return '[图片]';
                            if ('video' === t) return '[视频]';
                            if ('voice' === t || 'audio' === t) return '[语音]';
                            if ('music' === t) return '[音乐]';
                            if ('file' === t) return '[文件]';
                            if ('forward' === t) return '[聊天记录]';
                            if ('poke' === t) return '[戳一戳]';
                            if ('sticker' === t) return '';
                            return '';
                        }
                        function msgText(item) {
                            const t = String(item && item.text || '');
                            if (!t) return '';
                            if (item && 'forward' === item.msgType && 0 === t.indexOf('{')) {
                                const m = t.match(/"title"\s*:\s*"([^"]{1,40})"/);
                                return m ? m[1] : '[聊天记录]';
                            }
                            return t;
                        }
                        function voiceAsrText(item) {
                            const t = String(item && item.msgType || '');
                            if ('voice' !== t && 'audio' !== t) return '';
                            const atts = item && item.attachments || [];
                            for(let i = 0; i < atts.length; i++){
                                const a = atts[i] || {};
                                const s = String(a.asrText || '').trim();
                                if (s) return s;
                            }
                            return '';
                        }
                        function previewText(item) {
                            const asr = voiceAsrText(item);
                            if (asr) return '[语音] ' + asr.replace(/\s+/g, ' ');
                            const txt = msgText(item);
                            if (txt) return txt.replace(/\s+/g, ' ');
                            const tag = msgTag(item);
                            return tag || '';
                        }
                        function firstImageIndex(item) {
                            const atts = item && item.attachments || [];
                            for(let i = 0; i < atts.length; i++){
                                const a = atts[i] || {};
                                const kind = String(a.kind || '');
                                const name = String(a.filename || '').toLowerCase();
                                const ct = String(a.contentType || '').toLowerCase();
                                if ('image' === kind || 0 === ct.indexOf('image/') || /\.(jpg|jpeg|png|webp|gif|bmp)$/.test(name)) return i;
                            }
                            if (item && 'image' === item.msgType) return atts.length ? 0 : -1;
                            return -1;
                        }
                        function firstVideoIndex(item) {
                            const atts = item && item.attachments || [];
                            for(let i = 0; i < atts.length; i++){
                                const a = atts[i] || {};
                                const kind = String(a.kind || '');
                                const name = String(a.filename || '').toLowerCase();
                                const ct = String(a.contentType || '').toLowerCase();
                                if ('video' === kind || 0 === ct.indexOf('video/') || /\.(mp4|mov|avi|mkv|webm)$/.test(name)) return i;
                            }
                            if (item && 'video' === item.msgType) return atts.length ? 0 : -1;
                            return -1;
                        }
                        function prettyTitle(title, scope) {
                            const t = String(title || '').trim();
                            if (!t) return 'group' === scope ? '群聊' : 'QQ好友';
                            if (/^[0-9A-Fa-f]{16,}$/.test(t) || t.length > 20 && !/[\u4e00-\u9fa5]/.test(t)) return ('group' === scope ? '群聊' : 'QQ好友') + '·' + t.slice(-4);
                            return t;
                        }
                        function avatarCharOf(title, scope) {
                            const t = String(prettyTitle(title, scope) || '');
                            const m = t.match(/[\u4e00-\u9fa5A-Za-z\u3040-\u30ff]/);
                            return (m ? m[0] : t.charAt(0)) || 'Q';
                        }
                    }
                };
                var __webpack_module_cache__ = {};
                function __webpack_require__(moduleId) {
                    var cachedModule = __webpack_module_cache__[moduleId];
                    if (void 0 !== cachedModule) return cachedModule.exports;
                    var module = __webpack_module_cache__[moduleId] = {
                        exports: {}
                    };
                    __webpack_modules__[moduleId](module, module.exports, __webpack_require__);
                    return module.exports;
                }
                (()=>{
                    __webpack_require__.g = (()=>{
                        if ('object' == typeof globalThis) return globalThis;
                        try {
                            return this || new Function('return this')();
                        } catch (e) {
                            if ('object' == typeof window) return window;
                        }
                    })();
                })();
                (()=>{
                    __webpack_require__.rv = ()=>"1.7.12";
                })();
                (()=>{
                    __webpack_require__.ruid = "bundler=rspack@1.7.12";
                })();
                var __webpack_exports__ = {};
                (()=>{
                    var $app_style$ = [
                        [
                            [
                                [
                                    0,
                                    "page"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "480px",
                                backgroundColor: "#000000",
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "head"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "78px",
                                flexDirection: "column",
                                backgroundColor: "#000000"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "clock"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "26px",
                                fontSize: "20px",
                                fontWeight: "bold",
                                color: "rgba(255, 255, 255, 0.6)",
                                textAlign: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "head-row"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "52px",
                                flexDirection: "row",
                                alignItems: "center",
                                paddingLeft: "14px",
                                paddingRight: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "h-title"
                                ]
                            ],
                            {
                                fontSize: "26px",
                                color: "#ffffff",
                                fontWeight: "bold",
                                width: "84px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "h-sub"
                                ]
                            ],
                            {
                                flexGrow: 1,
                                fontSize: "16px",
                                color: "#aaaaaa",
                                lines: 1,
                                textOverflow: "ellipsis",
                                marginLeft: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "h-right"
                                ]
                            ],
                            {
                                flexDirection: "row",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "h-btn"
                                ]
                            ],
                            {
                                width: "58px",
                                fontSize: "19px",
                                color: "#70b7ff",
                                textAlign: "right"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "list"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "372px",
                                backgroundColor: "#000000"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "row"
                                ]
                            ],
                            {
                                width: "320px",
                                height: "78px",
                                marginLeft: "8px",
                                marginRight: "8px",
                                marginTop: "4px",
                                marginBottom: "4px",
                                flexDirection: "row",
                                alignItems: "center",
                                paddingLeft: "12px",
                                paddingRight: "12px",
                                backgroundColor: "#262626",
                                borderRadius: "14px",
                                borderTopWidth: "3px",
                                borderRightWidth: "3px",
                                borderBottomWidth: "3px",
                                borderLeftWidth: "3px",
                                borderTopColor: "rgba(255,255,255,0.06)",
                                borderRightColor: "rgba(255,255,255,0.06)",
                                borderBottomColor: "rgba(255,255,255,0.06)",
                                borderLeftColor: "rgba(255,255,255,0.06)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "avatar"
                                ]
                            ],
                            {
                                width: "48px",
                                height: "48px",
                                borderRadius: "24px",
                                backgroundColor: "#2f3437",
                                borderWidth: "2px",
                                borderColor: "rgba(255,255,255,0.3)",
                                alignItems: "center",
                                justifyContent: "center",
                                position: "relative"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "avatar-t"
                                ]
                            ],
                            {
                                fontSize: "24px",
                                color: "#e8edf1",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "avatar-i"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "48px",
                                height: "48px",
                                borderRadius: "24px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "body"
                                ]
                            ],
                            {
                                flexGrow: 1,
                                marginLeft: "12px",
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "line1"
                                ]
                            ],
                            {
                                width: "100%",
                                height: "30px",
                                flexDirection: "row",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "title"
                                ]
                            ],
                            {
                                flexGrow: 1,
                                fontSize: "23px",
                                color: "#ffffff",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "time"
                                ]
                            ],
                            {
                                width: "66px",
                                fontSize: "16px",
                                color: "#999999",
                                textAlign: "right"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "line2"
                                ]
                            ],
                            {
                                width: "100%",
                                height: "26px",
                                flexDirection: "row",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "preview"
                                ]
                            ],
                            {
                                flexGrow: 1,
                                fontSize: "18px",
                                color: "#aaaaaa",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "badge"
                                ]
                            ],
                            {
                                minWidth: "26px",
                                height: "26px",
                                paddingLeft: "7px",
                                paddingRight: "7px",
                                borderRadius: "13px",
                                backgroundColor: "#d1553c",
                                alignItems: "center",
                                justifyContent: "center",
                                marginLeft: "6px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "badge-t"
                                ]
                            ],
                            {
                                fontSize: "16px",
                                color: "#ffffff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "empty"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "120px",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "empty-t"
                                ]
                            ],
                            {
                                width: "280px",
                                fontSize: "19px",
                                color: "#999999",
                                textAlign: "center",
                                lines: 2
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "foot"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "30px",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "foot-t"
                                ]
                            ],
                            {
                                fontSize: "16px",
                                color: "#ff6b5e",
                                textAlign: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "filterbar"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "40px",
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "space-around",
                                backgroundColor: "#262626",
                                borderBottomWidth: "1px",
                                borderBottomColor: "rgba(255,255,255,0.06)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "ftab"
                                ]
                            ],
                            {
                                fontSize: "18px",
                                color: "#999999",
                                paddingLeft: "4px",
                                paddingRight: "4px",
                                lines: 1
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "searchbar"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "40px",
                                flexDirection: "row",
                                alignItems: "center",
                                paddingLeft: "12px",
                                paddingRight: "10px",
                                backgroundColor: "#262626",
                                borderBottomWidth: "1px",
                                borderBottomColor: "rgba(255,255,255,0.06)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "searchbar-t"
                                ]
                            ],
                            {
                                flexGrow: 1,
                                fontSize: "18px",
                                color: "#70b7ff",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "menu-mask"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "336px",
                                height: "480px",
                                backgroundColor: "rgba(0,0,0,0.6)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "menu-box"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: "48px",
                                top: "120px",
                                width: "240px",
                                height: "264px",
                                flexDirection: "column",
                                backgroundColor: "#262626",
                                borderRadius: "20px",
                                borderWidth: "3px",
                                borderColor: "rgba(255,255,255,0.06)",
                                paddingTop: "6px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "menu-title"
                                ]
                            ],
                            {
                                width: "100%",
                                height: "30px",
                                fontSize: "18px",
                                color: "#ffffff",
                                fontWeight: "bold",
                                textAlign: "center",
                                lines: 1,
                                textOverflow: "ellipsis",
                                paddingLeft: "10px",
                                paddingRight: "10px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "menu-opt"
                                ]
                            ],
                            {
                                width: "100%",
                                height: "34px",
                                fontSize: "19px",
                                color: "#eeeeee",
                                textAlign: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "menu-cancel"
                                ]
                            ],
                            {
                                color: "#ff8a7a"
                            }
                        ]
                    ];
                    var $app_script$ = function __scriptModule__(module, exports, $app_require$1) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports.default = void 0;
                        var _api = __webpack_require__("./src/common/api.js");
                        const POLL_MS = 3500;
                        const LP_HOLD_MS = 15000;
                        const MIN_INIT_GAP = 3100;
                        // 会话头像 URL：c2c 会话从 id 'c2c:<openid>' 拆出 openid，走服务端头像代理。
                        // 群聊没有单一头像，返回空回落到首字圆。
                        function convEventTagOf(c) {
                            if (!c) return '';
                            if (Array.isArray(c.eventTags)) return c.eventTags.filter(function(t) { return !!t; }).join('');
                            const unread = Number(c.unread) || 0;
                            if (unread <= 0) return '';
                            const lp = String(c.lastPreview || '');
                            const tags = [];
                            if (/^\s*\[(文件|有新文件)\]/.test(lp)) tags.push('[有新文件]');
                            if (/^\s*\[(群公告|有新公告)\]/.test(lp)) tags.push('[有新公告]');
                            if (/@全体成员|@everyone/i.test(lp)) tags.push('[@全体成员]');
                            else if (c.mention && /@/.test(lp)) tags.push('[有人@我]');
                            if (c.replyToMe || /^\s*\[有人回复我\]/.test(lp)) tags.push('[有人回复我]');
                            return tags.join('');
                        }
                        function avatarUrlOf(c) {
                            const scope = String((c && c.scope) || 'c2c');
                            if ('c2c' !== scope) return '';
                            const id = String((c && c.id) || '');
                            const peer = id.indexOf('c2c:') === 0 ? id.slice(4) : String((c && c.peerId) || '');
                            if (!peer) return '';
                            return (0, _api.buildUrl)('/api/watch/avatar', { o: peer, k: 'user' });
                        }
                        var _default = exports.default = {
                            private: {
                                conversations: [],
                                empty: true,
                                emptyText: '正在同步…',
                                botText: '',
                                clock: '',
                                footText: '',
                                syncing: false,
                                vh: 480,
                                listH: 372,
                                renameTarget: null,
                                ready: false,
                                cursor: 0,
                                timer: null,
                                timer2: null,
                                busy: false,
                                active: false,
                                lpMode: 'long',
                                lastInitAt: 0,
                                tick: 0,
                                offline: false,
                                viewList: [],
                                filter: 'all',
                                searchKey: '',
                                searching: false,
                                pinnedList: '',
                                mutedList: '',
                                bottomList: '',
                                hiddenList: '',
                                menuTarget: null,
                                showMenu: false,
                                menuJustOpenedAt: 0,
                                optStar: '\u2606',
                                optMute: '\u266a',
                                tabAllText: '全部',
                                tabUnreadText: '未读',
                                tabGroupText: '群聊',
                                tabC2cText: '私聊',
                                tabMentionText: '@我',
                                menuTitle: '',
                                menuPinLabel: '置顶会话',
                                menuMuteLabel: '免打扰',
                                menuBottomLabel: '置底会话'
                            },
                            onInit () {
                                const vh = void 0 !== __webpack_require__.g && __webpack_require__.g.designH || 480;
                                this.vh = vh;
                                this.listH = vh - 148;
                                this.tickClock();
                                (0, _api.loadOfflineFlag)((offline)=>{
                                    this.offline = !!offline;
                                    if (this.offline) {
                                        this.ready = true;
                                        this.loadOfflineConversations();
                                        return;
                                    }
                                    this.loadPrefs();
                                    (0, _api.loadAuth)(()=>{
                                        this.ready = true;
                                        if (!(0, _api.hasAuth)()) return void (0, _api.replace)('Login');
                                        (0, _api.sget)('qq_sync_after', (v)=>{
                                            this.cursor = Number(v) || 0;
                                            this.refresh();
                                            this.refreshNames();
                                            this.loadStatus();
                                            this.startPoll();
                                        });
                                    });
                                });
                            },
                            loadOfflineConversations () {
                                (0, _api.loadCachedConversations)((conv)=>{
                                    const list = conv && conv.list || [];
                                    const out = [];
                                    for(let i = 0; i < list.length; i++){
                                        const c = list[i] || {};
                                        const unread = Number(c.unread) || 0;
                                        out.push({
                                            id: String(c.id || ''),
                                            title: (0, _api.prettyTitle)(c.title, c.scope),
                                            scope: c.scope || 'c2c',
                                            unread: unread,
                                            unreadText: unread > 99 ? '99+' : String(unread),
                                            preview: __atFix(c.lastPreview || ''),
                                            eventTag: convEventTagOf(c),
                                            timeText: (0, _api.listTime)(c.lastMessageAt),
                                            avatarChar: (0, _api.avatarCharOf)(c.title, c.scope),
                                            avatar: avatarUrlOf(c),
                                            mention: !!(c && (c.mention || /@/.test(String(c.lastPreview || '')))),
                                            pinned: false,
                                            muted: false,
                                            starMark: '',
                                            muteMark: ''
                                        });
                                    }
                                    this.conversations = out;
                                    this.applyPrefs();
                                    this.applyFilter();
                                    this.emptyText = this.empty ? '暂无本地缓存' : '';
                                    this.footText = '本地缓存 · 未连接服务器';
                                });
                            },
                            onShow () {
                                this.active = true;
                                const r = void 0 !== __webpack_require__.g ? __webpack_require__.g.__imeResult : null;
                                if (r) {
                                    const purpose = void 0 !== __webpack_require__.g && __webpack_require__.g.__imeFor || '';
                                    __webpack_require__.g.__imeResult = null;
                                    if (void 0 !== __webpack_require__.g) __webpack_require__.g.__imeFor = '';
                                    if (r.confirmed && 'rename' === purpose && this.renameTarget) this.saveRemark(this.renameTarget, String(r.text || ''));
                                    if ('search' === purpose) {
                                        if (r.confirmed) this.doSearch(String(r.text || ''));
                                        else this.closeSearch();
                                    }
                                }
                                if (!this.ready) return;
                                if (this.offline) return;
                                if (this.timer) return;
                                if (!(0, _api.hasAuth)()) return void (0, _api.replace)('Login');
                                this.refresh();
                                this.startPoll();
                            },
                            onHide () {
                                this.active = false;
                                this.stopPoll();
                            },
                            onDestroy () {
                                this.active = false;
                                this.stopPoll();
                            },
                            startPoll () {
                                this.stopPoll();
                                this.active = true;
                                this.timer = setInterval(()=>{
                                    if (!this.active) return;
                                    this.tickClock();
                                    this.tick = this.tick + 1;
                                    if (this.tick % 6 === 1) this.loadStatus();
                                }, POLL_MS);
                                this.lastInitAt = 0;
                                this.syncLoop();
                            },
                            stopPoll () {
                                this.active = false;
                                if (this.timer) {
                                    clearInterval(this.timer);
                                    this.timer = null;
                                }
                                if (this.timer2) {
                                    clearTimeout(this.timer2);
                                    this.timer2 = null;
                                }
                            },
                            syncLoop () {
                                if (!this.active || this.busy) return;
                                const now = Date.now();
                                const gap = this.lastInitAt ? now - this.lastInitAt : MIN_INIT_GAP + 1;
                                if (gap < MIN_INIT_GAP) {
                                    this.timer2 = setTimeout(()=>this.syncLoop(), MIN_INIT_GAP - gap + 30);
                                    return;
                                }
                                this.lastInitAt = Date.now();
                                this.doRefresh();
                            },
                            tickClock () {
                                const d = new Date();
                                const hh = d.getHours() < 10 ? '0' + d.getHours() : '' + d.getHours();
                                const mm = d.getMinutes() < 10 ? '0' + d.getMinutes() : '' + d.getMinutes();
                                this.clock = hh + ':' + mm;
                            },
                            loadStatus () {
                                (0, _api.get)('/api/watch/status', {}, (err, obj)=>{
                                    if (err) return;
                                    const bot = obj && obj.bot || {};
                                    if (true === bot.connected) this.botText = '已连接' + (bot.bot && bot.bot.username ? ' · ' + bot.bot.username : '');
                                    else if ('connecting' === bot.status) this.botText = '连接中…';
                                    else if (bot.hasCredentials) this.botText = '机器人离线';
                                    else this.botText = '未绑定机器人';
                                });
                            },
                            refresh (force) {
                                if (this.busy) return;
                                this.lastInitAt = 0;
                                this.syncLoop();
                            },
                            doRefresh () {
                                if (this.busy || this.offline) return;
                                if (!(0, _api.hasAuth)()) return void (0, _api.replace)('Login');
                                this.busy = true;
                                const useWait = 'long' === this.lpMode && this.cursor > 0;
                                const params = {
                                    after: this.cursor || 0
                                };
                                if (useWait) {
                                    params.wait = 1;
                                    params.waitMs = LP_HOLD_MS;
                                }
                                const t0 = Date.now();
                                (0, _api.get)('/api/watch/sync-messages', params, (err, obj)=>{
                                    this.busy = false;
                                    if (err) {
                                        if ('AUTH' === err.code) return void (0, _api.replace)('Login');
                                        this.lpMode = 'short';
                                        this.empty = 0 === this.conversations.length;
                                        this.emptyText = err.msg || '网络异常';
                                        this.footText = err.msg || '';
                                        this.syncLoop();
                                        return;
                                    }
                                    this.footText = '';
                                    this.syncCursorBefore = this.cursor || 0;
                                    this.applySync(obj);
                                    const elapsed = Date.now() - t0;
                                    if (useWait && elapsed < 2000 && (!obj || !obj.groups || 0 === obj.groups.length)) this.lpMode = 'short';
                                    this.syncLoop();
                                });
                            },
                            applySync (obj) {
                                const list = obj && obj.conversations || [];
                                const out = [];
                                const convMap = {};
                                for(let i = 0; i < list.length; i++){
                                    const c0 = list[i] || {};
                                    convMap[String(c0.id || '')] = {
                                        title: String(c0.title || ''),
                                        scope: c0.scope || 'c2c'
                                    };
                                }
                                let maxSeq = this.cursor || 0;
                                for(let i = 0; i < list.length; i++){
                                    const c = list[i] || {};
                                    const unread = Number(c.unread) || 0;
                                    out.push({
                                        id: String(c.id || ''),
                                        title: (0, _api.prettyTitle)(c.title, c.scope),
                                        scope: c.scope || 'c2c',
                                        unread: unread,
                                        unreadText: unread > 99 ? '99+' : String(unread),
                                        preview: __atFix(c.lastPreview || ''),
                                        eventTag: convEventTagOf(c),
                                        timeText: (0, _api.listTime)(c.lastMessageAt),
                                        avatarChar: (0, _api.avatarCharOf)(c.title, c.scope),
                                        avatar: avatarUrlOf(c),
                                        mention: !!(c && (c.mention || /@/.test(String(c.lastPreview || '')))),
                                        pinned: false,
                                        muted: false,
                                        starMark: '',
                                        muteMark: ''
                                    });
                                }
                                const groups = obj && obj.groups || [];
                                for(let g = 0; g < groups.length; g++){
                                    const msgs = groups[g] && groups[g].messages || [];
                                    for(let k = 0; k < msgs.length; k++){
                                        const sq = Number(msgs[k].seq) || 0;
                                        if (sq > maxSeq) maxSeq = sq;
                                    }
                                }
                                if (maxSeq !== this.cursor) {
                                    this.cursor = maxSeq;
                                    (0, _api.sset)('qq_sync_after', String(maxSeq));
                                }
                                this.conversations = out;
                                this.applyPrefs();
                                if ('all' !== this.filter) this.filter = 'all';
                                if (!this.searching) this.applyFilter();
                                const before = this.syncCursorBefore || 0;
                                if (list.length) (0, _api.cacheConversations)(list, ()=>{});
                            },
                            syncAll () {
                                if (this.offline) return void (0, _api.setOffline)(false, ()=>{
                                    (0, _api.replace)('Login');
                                });
                                if (this.syncing) return;
                                this.syncing = true;
                                const __syncT0 = Date.now();
                                (0, _api.post)('/api/watch/sync-all', {}, (err, obj)=>{
                                    const __wait = Math.max(0, 900 - (Date.now() - __syncT0));
                                    setTimeout(()=>{
                                        this.syncing = false;
                                        if (err) {
                                            if ('AUTH' === err.code) return void (0, _api.replace)('Login');
                                            (0, _api.toast)(err.msg || '同步失败');
                                            return;
                                        }
                                        (0, _api.toast)('已同步 ' + (obj && obj.synced || 0) + ' 个会话');
                                        this.refresh();
                                    }, __wait);
                                });
                            },
                            renameConv (item) {
                                if (!item || !item.id) return;
                                this.renameTarget = item;
                                if (void 0 !== __webpack_require__.g) {
                                    __webpack_require__.g.__imeText = String(item.title || '');
                                    __webpack_require__.g.__imeLabel = 'group' === item.scope ? '群聊备注名' : '好友备注名';
                                    __webpack_require__.g.__imeFor = 'rename';
                                    __webpack_require__.g.__imeResult = null;
                                }
                                (0, _api.go)('Ime');
                            },
                            refreshNames () {
                                (0, _api.post)('/api/watch/refresh-names', {}, (err, obj)=>{
                                    if (err) return;
                                    if (obj && obj.updated) this.refresh();
                                });
                            },
                            saveRemark (item, name) {
                                const v = String(name || '').trim();
                                (0, _api.post)('/api/watch/convo', {
                                    conversationId: item.id,
                                    action: 'remark',
                                    remark: v
                                }, (err)=>{
                                    if (err) return void (0, _api.toast)(err.msg || '改名失败');
                                    (0, _api.toast)(v ? '已改名' : '已恢复原名');
                                    this.renameTarget = null;
                                    this.refresh();
                                });
                            },
                            loadPrefs () {
                                const self = this;
                                (0, _api.sget)('qq_pinned', (v)=>{
                                    self.pinnedList = String(v || '');
                                    (0, _api.sget)('qq_muted', (v2)=>{
                                        self.mutedList = String(v2 || '');
                                        (0, _api.sget)('qq_bottom', (v3)=>{
                                            self.bottomList = String(v3 || '');
                                            (0, _api.sget)('qq_hidden', (v4)=>{
                                                self.hiddenList = String(v4 || '');
                                                self.applyPrefs();
                                                self.applyFilter();
                                            });
                                        });
                                    });
                                });
                            },
                            applyPrefs () {
                                const pins = this.pinnedList ? this.pinnedList.split(',').filter(Boolean) : [];
                                const mutes = this.mutedList ? this.mutedList.split(',').filter(Boolean) : [];
                                const bottoms = this.bottomList ? this.bottomList.split(',').filter(Boolean) : [];
                                const arr = this.conversations || [];
                                for(let i = 0; i < arr.length; i++){
                                    const c = arr[i] || {};
                                    const id = String(c.id || '');
                                    c.pinned = pins.indexOf(id) >= 0;
                                    c.muted = mutes.indexOf(id) >= 0;
                                    c.bottomed = bottoms.indexOf(id) >= 0;
                                    c.starMark = c.pinned ? '★ ' : (c.bottomed ? '↓ ' : '');
                                    c.muteMark = c.muted ? ' ♨' : '';
                                }
                            },
                            applyFilter () {
                                const f = this.filter || 'all';
                                const hidden = this.hiddenList ? this.hiddenList.split(',').filter(Boolean) : [];
                                // 清空并忽略的会话不再加载显示
                                let arr = (this.conversations || []).filter((c)=>c && hidden.indexOf(String(c.id || '')) < 0);
                                // 置顶优先 → 普通 → 置底，各自保持原顺序（服务端已按 lastMessageAt 倒序）
                                arr.sort((a, b)=>{
                                    const rank = (c)=> c && c.pinned ? 2 : (c && c.bottomed ? 0 : 1);
                                    return rank(b) - rank(a);
                                });
                                let out = arr;
                                if ('unread' === f) out = arr.filter((c)=>c && c.unread > 0);
                                else if ('group' === f) out = arr.filter((c)=>c && 'group' === c.scope);
                                else if ('c2c' === f) out = arr.filter((c)=>c && 'c2c' === c.scope);
                                else if ('mention' === f) out = arr.filter((c)=>c && c.mention);
                                this.tabAllText = ('all'===f?'● ':'')+'全部';
                                this.tabUnreadText = ('unread'===f?'● ':'')+'未读';
                                this.tabGroupText = ('group'===f?'● ':'')+'群聊';
                                this.tabC2cText = ('c2c'===f?'● ':'')+'私聊';
                                this.tabMentionText = ('mention'===f?'● ':'')+'@我';
                                this.viewList = out;
                                this.empty = 0 === out.length;
                                if (!this.searching) this.emptyText = this.empty ? ('all' === f ? '暂无会话，等待新消息…' : '该分类暂无会话') : '';
                            },
                            setFilter (f) {
                                this.filter = f;
                                this.applyFilter();
                            },
                            filterMark (f) {
                                return this.filter === f ? '● ' : '';
                            },
                            openConvMenu (item) {
                                if (!item || !item.id) return;
                                // 标记刚刚长按：Vela 在 longpress 松手后通常仍会派发一次 click，
                                // 若不拦截，openChat 会立刻跳转，菜单一闪而过看不到。
                                this.menuJustOpenedAt = Date.now();
                                this.menuTarget = item;
                                this.menuTitle = String(item.title || '');
                                this.menuPinLabel = item.pinned ? '取消置顶' : '置顶会话';
                                this.menuMuteLabel = item.muted ? '取消免打扰' : '免打扰';
                                this.menuBottomLabel = item.bottomed ? '取消置底' : '置底会话';
                                this.showMenu = true;
                            },
                            closeConvMenu () {
                                this.showMenu = false;
                                this.menuTarget = null;
                                this.menuJustOpenedAt = 0;
                            },
                            togglePin () {
                                const item = this.menuTarget;
                                if (!item || !item.id) return;
                                const id = String(item.id);
                                const pins = this.pinnedList ? this.pinnedList.split(',').filter(Boolean) : [];
                                const i = pins.indexOf(id);
                                if (i >= 0) pins.splice(i, 1); else pins.push(id);
                                this.pinnedList = pins.join(',');
                                (0, _api.sset)('qq_pinned', this.pinnedList, ()=>{});
                                (0, _api.toast)(i >= 0 ? '已取消置顶' : '已置顶');
                                this.closeConvMenu();
                                this.applyPrefs();
                                this.applyFilter();
                            },
                            toggleMute () {
                                const item = this.menuTarget;
                                if (!item || !item.id) return;
                                const id = String(item.id);
                                const mutes = this.mutedList ? this.mutedList.split(',').filter(Boolean) : [];
                                const i = mutes.indexOf(id);
                                if (i >= 0) mutes.splice(i, 1); else mutes.push(id);
                                this.mutedList = mutes.join(',');
                                (0, _api.sset)('qq_muted', this.mutedList, ()=>{});
                                (0, _api.toast)(i >= 0 ? '已取消免打扰' : '已设置免打扰');
                                this.closeConvMenu();
                                this.applyPrefs();
                                this.applyFilter();
                            },
                            toggleBottom () {
                                const item = this.menuTarget;
                                if (!item || !item.id) return;
                                const id = String(item.id);
                                const bottoms = this.bottomList ? this.bottomList.split(',').filter(Boolean) : [];
                                // 置底与置顶互斥
                                const pins = this.pinnedList ? this.pinnedList.split(',').filter(Boolean) : [];
                                const pi = pins.indexOf(id);
                                if (pi >= 0) { pins.splice(pi, 1); this.pinnedList = pins.join(','); (0, _api.sset)('qq_pinned', this.pinnedList, ()=>{}); }
                                const i = bottoms.indexOf(id);
                                if (i >= 0) bottoms.splice(i, 1); else bottoms.push(id);
                                this.bottomList = bottoms.join(',');
                                (0, _api.sset)('qq_bottom', this.bottomList, ()=>{});
                                (0, _api.toast)(i >= 0 ? '已取消置底' : '已置底');
                                this.closeConvMenu();
                                this.applyPrefs();
                                this.applyFilter();
                            },
                            clearAndHide () {
                                const item = this.menuTarget;
                                this.closeConvMenu();
                                if (!item || !item.id) return;
                                const id = String(item.id);
                                const hidden = this.hiddenList ? this.hiddenList.split(',').filter(Boolean) : [];
                                if (hidden.indexOf(id) < 0) hidden.push(id);
                                this.hiddenList = hidden.join(',');
                                (0, _api.sset)('qq_hidden', this.hiddenList, ()=>{});
                                // 清掉该会话的本地消息缓存
                                (0, _api.clearMessageCache)(()=>{});
                                (0, _api.toast)('已清空并不再加载此会话');
                                this.applyFilter();
                            },
                            menuPinText () {
                                return this.menuTarget && this.menuTarget.pinned ? '取消置顶' : '置顶会话';
                            },
                            menuMuteText () {
                                return this.menuTarget && this.menuTarget.muted ? '取消免打扰' : '免打扰';
                            },
                            openSearch () {
                                this.searching = true;
                                this.searchKey = '';
                                this.viewList = [];
                                this.empty = false;
                                this.footText = '输入关键词搜索聊天记录';
                                if (void 0 !== __webpack_require__.g) {
                                    __webpack_require__.g.__imeText = '';
                                    __webpack_require__.g.__imeLabel = '搜索聊天记录';
                                    __webpack_require__.g.__imeFor = 'search';
                                    __webpack_require__.g.__imeResult = null;
                                }
                                (0, _api.go)('Ime');
                            },
                            closeSearch () {
                                this.searching = false;
                                this.searchKey = '';
                                this.footText = '';
                                this.applyFilter();
                            },
                            doSearch (text) {
                                const q = String(text || '').trim();
                                if (!q) { this.closeSearch(); return; }
                                this.searchKey = q;
                                this.footText = '搜索中…';
                                (0, _api.get)('/api/watch/search', { q: q }, (err, obj)=>{
                                    if (err) {
                                        this.footText = err.msg || '搜索失败';
                                        return;
                                    }
                                    const list = obj && obj.results || [];
                                    const hits = obj && obj.hits || 0;
                                    const out = [];
                                    for(let i = 0; i < list.length; i++){
                                        const r = list[i] || {};
                                        const who = String(r.senderName || '').trim();
                                        out.push({
                                            id: String(r.conversationId || ''),
                                            title: (0, _api.prettyTitle)(r.title || r.conversationId || '', r.scope || 'c2c'),
                                            scope: r.scope || 'c2c',
                                            unread: 0,
                                            unreadText: '',
                                            preview: (who ? who + '：' : '') + String(r.snippet || r.text || ''),
                                            timeText: (0, _api.listTime)(r.createdAt),
                                            avatarChar: (0, _api.avatarCharOf)(r.title || r.conversationId || '', r.scope || 'c2c'),
                                            avatar: '',
                                            mention: !!r.mention
                                        });
                                    }
                                    this.viewList = out;
                                    this.empty = 0 === out.length;
                                    this.emptyText = this.empty ? '没有找到相关聊天记录' : '';
                                    this.footText = '共 ' + hits + ' 条结果';
                                });
                            },
                            onAvaErr (item) {
                                if (item) item.avatar = '';
                            },
                            openChat (item) {
                                if (!item || !item.id) return;
                                // 长按菜单弹出时（全屏遮罩已覆盖会话行），忽略误触的 click。
                                // 不再使用 menuJustOpenedAt 时间拦截：真机上 longpress 与 click
                                // 的触发时序差异会让单击也被 800ms 窗口吞掉，表现为"点会话没反应"。
                                if (this.showMenu) return;
                                (0, _api.go)('Chat', {
                                    id: item.id,
                                    title: item.title,
                                    scope: item.scope,
                                    unread: Number(item.unread) || 0
                                });
                            },
                            openSettings () {
                                (0, _api.go)('Settings');
                            },
                            onBottom () {}
                        };
                        const moduleOwn = exports.default || module.exports;
                        const accessors = [
                            'public',
                            'protected',
                            'private'
                        ];
                        if (moduleOwn.data && accessors.some(function(acc) {
                            return moduleOwn[acc];
                        })) throw new Error('页面VM对象中的属性data不可与"' + accessors.join(',') + '"同时存在，请使用private替换data名称');
                        if (!moduleOwn.data) {
                            moduleOwn.data = {};
                            moduleOwn._descriptor = {};
                            accessors.forEach(function(acc) {
                                const accType = typeof moduleOwn[acc];
                                if ('object' === accType) {
                                    moduleOwn.data = Object.assign(moduleOwn.data, moduleOwn[acc]);
                                    for(const name in moduleOwn[acc])moduleOwn._descriptor[name] = {
                                        access: acc
                                    };
                                } else if ('function' === accType) console.warn('页面VM对象中的属性' + acc + '的值不能是函数，请使用对象');
                            });
                        }
                    };
                    var $app_template$ = function(vm) {
                        const _vm_ = vm || this;
                        return aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "page"
                                ],
                                style: function() {
                                    return __webpack_require__.g.$translateStyle$("height:" + _vm_.vh + "px");
                                }
                            }
                        }, [
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "head"
                                    ],
                                style: function() {
                                    return __webpack_require__.g.$translateStyle$((__webpack_require__.g.isCircle ? "padding-left:38px;padding-right:38px;" : ""));
                                }
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "clock"
                                        ],
                                        value: function() {
                                            return _vm_.clock;
                                        }
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "head-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "h-title"
                                            ],
                                            value: "QQRT"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "h-btn"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openSearch(evt);
                                                }
                                            },
                                            value: "\u641c\u7d22"
                                        }
                                    }, []),
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.offline;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "h-sub"
                                                    ],
                                                    value: "离线"
                                                }
                                            }, [])
                                        ];
                                    }),
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.botText;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "h-sub"
                                                    ],
                                                    value: function() {
                                                        return _vm_.botText;
                                                    }
                                                }
                                            }, [])
                                        ];
                                    }),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "h-btn"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.syncAll(evt);
                                                }
                                            },
                                            value: function() {
                                                return _vm_.syncing ? "\u540C\u6B65\u4E2D" : "\u540C\u6B65";
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "h-btn"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openSettings(evt);
                                                }
                                            },
                                            value: "设置"
                                        }
                                    }, [])
                                ])
                            ]),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return !_vm_.searching;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "filterbar"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "ftab"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.setFilter('all', evt);
                                                    }
                                                },
                                                value: function() {
                                                    return _vm_.tabAllText;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "ftab"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.setFilter('unread', evt);
                                                    }
                                                },
                                                value: function() {
                                                    return _vm_.tabUnreadText;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "ftab"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.setFilter('group', evt);
                                                    }
                                                },
                                                value: function() {
                                                    return _vm_.tabGroupText;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "ftab"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.setFilter('c2c', evt);
                                                    }
                                                },
                                                value: function() {
                                                    return _vm_.tabC2cText;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "ftab"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.setFilter('mention', evt);
                                                    }
                                                },
                                                value: function() {
                                                    return _vm_.tabMentionText;
                                                }
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.searching;
                                    },
                                    classList: [
                                        "searchbar"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "searchbar-t"
                                        ],
                                        value: function() {
                                            return "搜索：" + _vm_.searchKey;
                                        }
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "h-btn"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.openSearch(evt);
                                            }
                                        },
                                        value: "更换"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "h-btn"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.closeSearch(evt);
                                            }
                                        },
                                        value: "取消"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("list", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "list"
                                    ],
                                    style: function() {
                                        return __webpack_require__.g.$translateStyle$("height:" + _vm_.listH + "px");
                                    },
                                    bounces: "true",
                                    events: {
                                        scrollbottom: function(evt) {
                                            return _vm_.onBottom(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__cf__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        exp: function() {
                                            return {
                                                __list__: _vm_.viewList,
                                                __tid__: "id"
                                            };
                                        },
                                        key: "$idx",
                                        value: "$item"
                                    }
                                }, function($idx, $item) {
                                    return [
                                        aiot.__ce__("list-item", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                type: "conv",
                                                classList: [
                                                    "row"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.openChat($item, evt);
                                                    },
                                                    longpress: function(evt) {
                                                        return _vm_.openConvMenu($item, evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "avatar"
                                                    ]
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "avatar-t"
                                                        ],
                                                        value: function() {
                                                            return $item.avatarChar;
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ci__({
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        shown: function() {
                                                            return $item.avatar;
                                                        }
                                                    }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "avatar-i"
                                                                ],
                                                                src: function() {
                                                                    return $item.avatar;
                                                                },
                                                                events: {
                                                                    error: function(evt) {
                                                                        return _vm_.onAvaErr($item, evt);
                                                                    }
                                                                }
                                                            }
                                                        }, [])
                                                    ];
                                                })
                                            ]),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "body"
                                                    ]
                                                }
                                            }, [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "line1"
                                                        ]
                                                    }
                                                }, [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "title"
                                                            ],
                                                            value: function() {
                                                                return ($item.starMark || '') + $item.title;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "time"
                                                            ],
                                                            value: function() {
                                                                return $item.timeText;
                                                            }
                                                        }
                                                    }, [])
                                                ]),
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "line2"
                                                        ]
                                                    }
                                                }, [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "preview"
                                                            ]
                                                        }
                                                    }, [
                                                        aiot.__ci__({
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                shown: function() {
                                                                    return !!$item.eventTag;
                                                                }
                                                            }
                                                        }, function() {
                                                            return [
                                                                aiot.__ce__("span", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        value: function() {
                                                                            return $item.eventTag;
                                                                        },
                                                                        style: function() {
                                                                            return __webpack_require__.g.$translateStyle$("color:#ff4d4f");
                                                                        }
                                                                    }
                                                                }, [])
                                                            ];
                                                        }),
                                                        aiot.__ce__("span", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                value: function() {
                                                                    return ($item.eventTag ? ' ' : '') + $item.preview + ($item.muteMark || '');
                                                                }
                                                            }
                                                        }, [])
                                                    ]),
                                                    aiot.__ci__({
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            shown: function() {
                                                                return $item.unread > 0;
                                                            }
                                                        }
                                                    }, function() {
                                                        return [
                                                            aiot.__ce__("div", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    classList: [
                                                                        "badge"
                                                                    ]
                                                                }
                                                            }, [
                                                                aiot.__ce__("text", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        classList: [
                                                                            "badge-t"
                                                                        ],
                                                                        value: function() {
                                                                            return $item.unreadText;
                                                                        }
                                                                    }
                                                                }, [])
                                                            ])
                                                        ];
                                                    })
                                                ])
                                            ])
                                        ])
                                    ];
                                }),
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return _vm_.empty;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("list-item", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                type: "empty",
                                                classList: [
                                                    "empty"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "empty-t"
                                                    ],
                                                    value: function() {
                                                        return _vm_.emptyText;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ];
                                })
                            ]),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.showMenu;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "menu-mask"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.closeConvMenu(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "menu-box"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "menu-title"
                                                ],
                                                value: function() {
                                                    return _vm_.menuTitle;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "menu-opt"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.togglePin(evt);
                                                    }
                                                },
                                                value: function() {
                                                    return _vm_.menuPinLabel;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "menu-opt"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.toggleMute(evt);
                                                    }
                                                },
                                                value: function() {
                                                    return _vm_.menuMuteLabel;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "menu-opt"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.toggleBottom(evt);
                                                    }
                                                },
                                                value: function() {
                                                    return _vm_.menuBottomLabel;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "menu-opt",
                                                    "menu-cancel"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.clearAndHide(evt);
                                                    }
                                                },
                                                value: "清空消息不再加载"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "menu-opt"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.renameConv(_vm_.menuTarget, evt);
                                                    }
                                                },
                                                value: "修改备注名"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "menu-opt",
                                                    "menu-cancel"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.closeConvMenu(evt);
                                                    }
                                                },
                                                value: "取消"
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "foot"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "foot-t"
                                        ],
                                        value: function() {
                                            return _vm_.footText;
                                        }
                                    }
                                }, [])
                            ])
                        ]);
                    };
                    $app_exports$['entry'] = function($app_exports$) {
                        $app_script$({}, $app_exports$, $app_require$1);
                        $app_exports$.default.template = $app_template$;
                        $app_exports$.default.style = $app_style$;
                    };
                })();
            })();
        };
        return createPageHandler();
    })(global, globalThis, window, $app_exports$, $app_evaluate$);
}
