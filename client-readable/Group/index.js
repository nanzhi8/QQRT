export default function(global, globalThis, window, $app_exports$, $app_evaluate$) {
    var org_app_require = $app_require$;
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
                                height: "56px",
                                flexDirection: "row",
                                alignItems: "center",
                                paddingLeft: "12px",
                                paddingRight: "12px",
                                borderBottomWidth: "1px",
                                borderBottomColor: "#262626"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "h-back"
                                ]
                            ],
                            {
                                width: "40px",
                                fontSize: "32px",
                                color: "#70b7ff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "h-mid"
                                ]
                            ],
                            {
                                flexGrow: 1,
                                flexDirection: "column",
                                justifyContent: "center"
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
                                fontSize: "21px",
                                color: "#ffffff",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "h-ver"
                                ]
                            ],
                            {
                                fontSize: "11px",
                                color: "#999999"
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
                                width: "44px",
                                fontSize: "15px",
                                color: "#999999",
                                textAlign: "right"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "selbar"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "32px",
                                paddingLeft: "12px",
                                paddingRight: "12px",
                                backgroundColor: "#14202c",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "sel-t"
                                ]
                            ],
                            {
                                fontSize: "13px",
                                color: "#70b7ff",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "tip"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "60px",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "tip-t"
                                ]
                            ],
                            {
                                fontSize: "18px",
                                color: "#aaaaaa"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "menu"
                                ]
                            ],
                            {
                                width: "336px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "result"
                                ]
                            ],
                            {
                                width: "336px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cell"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "64px",
                                flexDirection: "column",
                                justifyContent: "center",
                                paddingLeft: "14px",
                                paddingRight: "14px",
                                borderBottomWidth: "1px",
                                borderBottomColor: "#262626"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cell-t"
                                ]
                            ],
                            {
                                fontSize: "19px",
                                color: "#eeeeee"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cell-s"
                                ]
                            ],
                            {
                                fontSize: "13px",
                                color: "#999999"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "rrow"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "50px",
                                flexDirection: "row",
                                alignItems: "center",
                                paddingLeft: "12px",
                                paddingRight: "12px",
                                borderBottomWidth: "1px",
                                borderBottomColor: "#262626"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "rk"
                                ]
                            ],
                            {
                                width: "110px",
                                fontSize: "13px",
                                color: "#aaaaaa",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "rv"
                                ]
                            ],
                            {
                                flexGrow: 1,
                                fontSize: "14px",
                                color: "#eeeeee",
                                lines: 2,
                                textOverflow: "ellipsis"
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
                        const GROUPS = [
                            {
                                key: 'member',
                                label: '让某个人安静',
                                desc: '禁言、恢复说话',
                                items: [
                                    {
                                        label: '先点一个人',
                                        hint: '从最近发言的人里点，后面都对他生效',
                                        action: 'pick_member'
                                    },
                                    {
                                        label: '让他 10 分钟不能说话',
                                        hint: '时间到了自动恢复',
                                        action: 'op',
                                        memberAction: 'mute',
                                        seconds: 600,
                                        needMember: true,
                                        done: '他 10 分钟内不能说话了'
                                    },
                                    {
                                        label: '让他重新能说话',
                                        hint: '提前解除禁言',
                                        action: 'op',
                                        memberAction: 'unmute',
                                        needMember: true,
                                        done: '他恢复说话了'
                                    }
                                ]
                            },
                            {
                                key: 'kick',
                                label: '把人请出去',
                                desc: '移出群聊，可以顺手拉黑',
                                items: [
                                    {
                                        label: '先点一个人',
                                        hint: '从最近发言的人里选',
                                        action: 'pick_member'
                                    },
                                    {
                                        label: '把他移出群聊',
                                        hint: '他会收到被移出通知',
                                        action: 'op',
                                        memberAction: 'kick',
                                        needMember: true,
                                        danger: true,
                                        done: '已经把他移出群聊'
                                    },
                                    {
                                        label: '移出并拉黑',
                                        hint: '以后不能再申请进群',
                                        action: 'op',
                                        memberAction: 'kick',
                                        blacklist: true,
                                        needMember: true,
                                        danger: true,
                                        done: '已移出并拉黑'
                                    }
                                ]
                            },
                            {
                                key: 'info',
                                label: '看看这个群',
                                desc: '群名、人数、群公告、我说话算不算数',
                                items: [
                                    {
                                        label: '群名和人数',
                                        hint: '这个群叫什么、有多少人',
                                        action: 'info'
                                    },
                                    {
                                        label: '看群公告',
                                        hint: '群主发的通知、入群须知',
                                        action: 'announces'
                                    },
                                    {
                                        label: '我说话算不算数',
                                        hint: '我是不是管理员、能不能主动发消息',
                                        action: 'bot_state'
                                    }
                                ]
                            },
                            {
                                key: 'join',
                                label: '处理进群申请',
                                desc: '谁要进来，同意还是拒绝',
                                items: [
                                    {
                                        label: '谁在申请进群',
                                        hint: '看看有哪些人想进来',
                                        action: 'join_requests'
                                    },
                                    {
                                        label: '同意一个人进来',
                                        hint: '从申请名单里点他',
                                        action: 'approve',
                                        decision: 'approve',
                                        needApplicant: true,
                                        done: '已同意他进群'
                                    },
                                    {
                                        label: '拒绝一个人',
                                        hint: '从申请名单里点他',
                                        action: 'approve',
                                        decision: 'decline',
                                        needApplicant: true,
                                        danger: true,
                                        done: '已拒绝他的申请'
                                    }
                                ]
                            }
                        ];
                        const BUTTON_PRESETS = {
                            vote: {
                                text: '投票：选一个吧',
                                buttons: [
                                    {
                                        id: 'a',
                                        label: '选项 A',
                                        data: 'vote:A'
                                    },
                                    {
                                        id: 'b',
                                        label: '选项 B',
                                        data: 'vote:B'
                                    },
                                    {
                                        id: 'c',
                                        label: '选项 C',
                                        data: 'vote:C'
                                    }
                                ]
                            },
                            checkin: {
                                text: '今日签到',
                                buttons: [
                                    {
                                        id: 'in',
                                        label: '签到',
                                        data: 'checkin:yes'
                                    },
                                    {
                                        id: 'late',
                                        label: '稍后',
                                        data: 'checkin:later'
                                    }
                                ]
                            },
                            approve: {
                                text: '请审批',
                                buttons: [
                                    {
                                        id: 'ok',
                                        label: '同意',
                                        data: 'approve:yes'
                                    },
                                    {
                                        id: 'no',
                                        label: '拒绝',
                                        data: 'approve:no'
                                    }
                                ]
                            }
                        };
                        const FIELD_CN = {
                            group_openid: '群编号',
                            member_openid: '成员',
                            member_role: '身份',
                            joined_at: '什么时候进群的',
                            allow_proactive_msg: '能不能主动发消息',
                            recv_msg_setting: '收消息方式',
                            group_name: '群名',
                            group_member_num: '人数',
                            group_desc: '群介绍',
                            strategy_id: '规则',
                            is_enable: '状态',
                            expire_at: '什么时候失效',
                            whitelist_user_count: '白名单人数',
                            next_cursor: '还有下一页',
                            username: '名字',
                            banned_at: '什么时候拉黑的',
                            apply_at: '什么时候申请的',
                            owner_openid: '群主',
                            owner_union_openid: '群主编号',
                            admin_permissions: '我的管理权限',
                            permission: '权限项',
                            group_authorized: '群主已授权',
                            announces: '群公告',
                            publish_time: '发布时间',
                            pinned: '置顶',
                            publisher_name: '发布人',
                            read_count: '已读人数',
                            type: '类型',
                            content: '公告内容',
                            risk_tips: '风险提示',
                            status: '状态'
                        };
                        const VALUE_CN = {
                            member: '普通成员（说话不算数）',
                            admin: '管理员（能管事）',
                            owner: '群主',
                            all: '所有消息都收',
                            only_mention: '只有 @ 我才收',
                            mention_and_context: '被 @ 时收',
                            on: '开着',
                            off: '关着',
                            true: '能',
                            false: '不能',
                            pending: '还没处理',
                            approved: '已同意',
                            rejected: '已拒绝'
                        };
                        var _default = exports.default = {
                            protected: {
                                cid: '',
                                title0: ''
                            },
                            private: {
                                vh: 480,
                                listH: 424,
                                title: '群管理',
                                subtitle: '点下面的事，我帮你做',
                                groups: GROUPS,
                                items: [],
                                view: 'groups',
                                viewRows: [],
                                busy: false,
                                selText: '',
                                selMember: null,
                                selStrategy: null,
                                selApplicant: null,
                                selMessage: null,
                                pickMode: '',
                                pendingItem: null,
                                curGroup: null
                            },
                            onShow () {
                                this.refreshLayout();
                            },

                            refreshLayout () {
                                const g = __webpack_require__.g;
                                const vh = g && g.designH > 0 ? g.designH : 480;
                                this.vh = vh;
                                this.listH = Math.max(200, vh - 60);
                            },

                            onInit () {
                                const vh = void 0 !== __webpack_require__.g && __webpack_require__.g.designH || 480;
                                this.vh = vh;
                                this.listH = vh - 56;
                                this.refreshLayout();
                                (0, _api.loadAuth)(()=>{
                                    if (!(0, _api.hasAuth)()) return void (0, _api.replace)('Login');
                                    /* 无 cid 时也显示本地群管理菜单，避免黑屏 */
                                });
                            },
                            openGroup (g) {
                                if (!g) return;
                                this.curGroup = g;
                                this.items = g.items || [];
                                this.title = g.label;
                                this.subtitle = g.desc || '';
                                this.view = 'items';
                            },
                            backOne () {
                                if ('result' === this.view) {
                                    this.view = this.curGroup ? 'items' : 'groups';
                                    this.title = this.curGroup ? this.curGroup.label : '群管理';
                                    this.subtitle = this.curGroup ? this.curGroup.desc || '' : '点下面的事，我帮你做';
                                    this.viewRows = [];
                                    this.pickMode = '';
                                    return;
                                }
                                if ('items' === this.view) {
                                    this.view = 'groups';
                                    this.curGroup = null;
                                    this.title = '群管理';
                                    this.subtitle = '点下面的事，我帮你做';
                                    return;
                                }
                                (0, _api.back)();
                            },
                            goBack () {
                                (0, _api.back)();
                            },
                            setRows (rows) {
                                const src = rows && rows.length ? rows : [
                                    {
                                        k: '好了',
                                        v: '已经做完'
                                    }
                                ];
                                const out = [];
                                for(let i = 0; i < src.length; i++){
                                    const r = src[i] || {};
                                    out.push({
                                        k: String(r.k || '—'),
                                        v: String(r.v || '—'),
                                        clickable: !!r.clickable,
                                        isBack: !!r.isBack,
                                        confirmYes: !!r.confirmYes
                                    });
                                }
                                out.push({
                                    k: '‹ 回去',
                                    v: '点这行回上一页',
                                    isBack: true
                                });
                                this.viewRows = out;
                                this.view = 'result';
                                this.busy = false;
                            },
                            humanRows (rows) {
                                const out = [];
                                for(let i = 0; i < (rows || []).length; i++){
                                    const r = rows[i] || {};
                                    const key = String(r.k || '');
                                    const short = key.indexOf('.') >= 0 ? key.slice(key.lastIndexOf('.') + 1) : key;
                                    const label = FIELD_CN[short] || key;
                                    let val = String(null == r.v ? '—' : r.v);
                                    if (void 0 !== VALUE_CN[val]) val = VALUE_CN[val];
                                    if (val.length > 22 && val.indexOf(" ") < 0) val = this.shortId(val);
                                    out.push({
                                        k: label,
                                        v: val
                                    });
                                }
                                return out;
                            },
                            fmtTime (s) {
                                const t = String(s || '');
                                if (!t) return '';
                                const m = t.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/);
                                if (m) return m[1] + '-' + m[2] + '-' + m[3] + ' ' + m[4] + ':' + m[5];
                                return t;
                            },
                            shortId (s) {
                                const t = String(s || '');
                                if (t.length <= 16) return t;
                                return t.slice(0, 6) + '…' + t.slice(-4);
                            },
                            summarize (action, raw) {
                                const out = [];
                                if (!raw) return out;
                                if ('info' === action) {
                                    out.push({
                                        k: '群名',
                                        v: raw.group_name || '—'
                                    });
                                    out.push({
                                        k: '人数',
                                        v: String(raw.group_member_num || '—') + ' 人'
                                    });
                                    if (raw.group_finger_memo) out.push({
                                        k: '群介绍',
                                        v: String(raw.group_finger_memo).slice(0, 40)
                                    });
                                    if (raw.owner_openid) out.push({
                                        k: '群主',
                                        v: this.shortId(raw.owner_openid)
                                    });
                                    return out;
                                }
                                if ('announces' === action) {
                                    var _list = raw.announces || [];
                                    if (!_list.length) {
                                        out.push({ k: '群公告', v: '这个群还没有发过公告' });
                                        return out;
                                    }
                                    out.push({ k: '一共', v: _list.length + ' 条公告' });
                                    for (var _i = 0; _i < _list.length && _i < 10; _i++) {
                                        var _a = _list[_i] || {};
                                        var _kind = 'instruction' === _a.type ? '入群须知' : (_a.pinned ? '置顶' : '公告');
                                        var _body = String(_a.content || '').replace(/\s+/g, ' ').slice(0, 38);
                                        if (!_body) _body = '（有 ' + (((_a.images || []).length) || 1) + ' 张图片）';
                                        var _day = this.fmtTime(_a.publish_time).slice(5);
                                        out.push({ k: _kind, v: _body + (_day ? ' · ' + _day : '') });
                                    }
                                    return out;
                                }
                                if ('bot_state' === action) {
                                    const role = raw.member_role;
                                    out.push({
                                        k: '我的身份',
                                        v: 'owner' === role ? '群主（什么都能做）' : 'admin' === role ? '管理员（能管人）' : '普通成员（管不了人）'
                                    });
                                    out.push({
                                        k: '进群时间',
                                        v: this.fmtTime(raw.joined_at)
                                    });
                                    out.push({
                                        k: '能不能主动发消息',
                                        v: raw.allow_proactive_msg ? '可以' : '不可以'
                                    });
                                    var _perms = raw.admin_permissions || [];
                                    if (_perms.length) {
                                        var _PN = { remove_member: '移人', recall_others_message: '撤消息', at_all_members: '@@所有人' };
                                        var _yes = [];
                                        for (var _pi = 0; _pi < _perms.length; _pi++) {
                                            var _p = _perms[_pi] || {};
                                            if (_p.group_authorized) _yes.push(_PN[_p.permission] || _p.permission);
                                        }
                                        out.push({ k: '群主给我的权限', v: _yes.length ? _yes.join('、') : '暂时都没给' });
                                    }
                                    return out;
                                }
                                if ('strategies' === action) {
                                    const list = raw.strategies || [];
                                    out.push({
                                        k: '一共几条规则',
                                        v: list.length + ' 条'
                                    });
                                    for(let i = 0; i < list.length && i < 8; i++){
                                        const s = list[i] || {};
                                        const on = 'on' === s.is_enable;
                                        const wl = Number(s.whitelist_user_count || 0);
                                        out.push({
                                            k: '规则 ' + (i + 1),
                                            v: (on ? '正在用' : '已停用') + ' · 白名单 ' + wl + ' 人 · ' + this.fmtTime(s.expire_at) + ' 到期'
                                        });
                                    }
                                    return out;
                                }
                                if ('join_requests' === action) {
                                    const list = raw.list || [];
                                    out.push({
                                        k: '几条申请',
                                        v: list.length + ' 条'
                                    });
                                    for(let i = 0; i < list.length && i < 8; i++){
                                        const r = list[i] || {};
                                        let v = this.fmtTime(r.apply_at) + ' 申请';
                                        if (r.risk_tips) v += ' · 平台提示有风险';
                                        out.push({
                                            k: String(r.username || '有人').slice(0, 8),
                                            v: v
                                        });
                                    }
                                    return out;
                                }
                                if ('members' === action) {
                                    const list = raw.members || [];
                                    out.push({
                                        k: '群里有',
                                        v: list.length + ' 人'
                                    });
                                    for(let i = 0; i < list.length && i < 8; i++){
                                        const m = list[i] || {};
                                        out.push({
                                            k: String(m.username || '没名字').slice(0, 8),
                                            v: this.fmtTime(m.joined_at) + ' 进群'
                                        });
                                    }
                                    return out;
                                }
                                if ('blacklist' === action) {
                                    const list = raw.users || [];
                                    out.push({
                                        k: '黑名单',
                                        v: list.length + ' 人'
                                    });
                                    for(let i = 0; i < list.length && i < 8; i++){
                                        const u = list[i] || {};
                                        out.push({
                                            k: String(u.username || '没名字').slice(0, 8),
                                            v: this.fmtTime(u.banned_at) + ' 拉黑'
                                        });
                                    }
                                    return out;
                                }
                                if ('mute_state' === action) {
                                    const mode = raw.global_rule && raw.global_rule.mode || 'none';
                                    out.push({
                                        k: '全员禁言',
                                        v: 'none' === mode ? '没开' : '开着'
                                    });
                                    out.push({
                                        k: '单独被禁言的',
                                        v: String((raw.members || []).length) + ' 人'
                                    });
                                    return out;
                                }
                                return out;
                            },
                            refreshSel () {
                                const parts = [];
                                if (this.selMember) parts.push('选中：' + (this.selMember.name || '这位成员'));
                                if (this.selStrategy) parts.push('规则：' + (this.selStrategy.label || '已选'));
                                if (this.selApplicant) parts.push('申请人：' + (this.selApplicant.name || '这位'));
                                this.selText = parts.join('　');
                            },
                            tapItem (it) {
                                if (!it) return;
                                if ('pick_member' === it.action) return void this.pickMember();
                                if ('pick_message' === it.action) return void this.pickMessage();
                                if ('buttons_send' === it.action) return void this.sendButtons(it);
                                if (it.needMember && !this.selMember) {
                                    (0, _api.toast)('先点一个人');
                                    this.pendingItem = it;
                                    this.pickMember();
                                    return;
                                }
                                if (it.needApplicant && !this.selApplicant) {
                                    this.pendingItem = it;
                                    this.pickApplicant(it);
                                    return;
                                }
                                if (it.needStrategy && !this.selStrategy) {
                                    (0, _api.toast)('先选一条规则');
                                    this.pendingItem = it;
                                    this.pickStrategy();
                                    return;
                                }
                                if (it.danger) return void this.confirm(it);
                                this.run(it);
                            },
                            confirm (it) {
                                const who = it.needMessage && this.selMessage ? this.selMessage.preview : it.needMember && this.selMember ? this.selMember.name || '这位成员' : it.needStrategy && this.selStrategy ? this.selStrategy.label || '这条规则' : '';
                                this.pendingItem = it;
                                this.setRows([
                                    {
                                        k: '要做什么',
                                        v: it.label
                                    },
                                    {
                                        k: '对谁',
                                        v: who || '—'
                                    },
                                    {
                                        k: '确定，就这么办',
                                        v: '点这行执行',
                                        confirmYes: true
                                    },
                                    {
                                        k: '算了，不做了',
                                        v: '点这行返回',
                                        isBack: true
                                    }
                                ]);
                            },
                            agoText (ts) {
                                const t = Number(ts || 0);
                                if (!t) return '';
                                const min = Math.floor((Date.now() - t) / 60000);
                                if (min < 1) return '刚刚';
                                if (min > 120) return '太久撤不了';
                                return min + ' 分钟前';
                            },
                            pickMessage () {
                                if (this.busy) return;
                                this.busy = true;
                                (0, _api.post)('/api/watch/group/api', {
                                    action: 'recent_messages',
                                    conversationId: this.cid,
                                    tt: 0
                                }, (err, obj)=>{
                                    if (err) return void this.setRows([
                                        {
                                            k: '读不到消息',
                                            v: String(err.msg || '失败')
                                        }
                                    ]);
                                    const list = obj && obj.messages || [];
                                    if (!list.length) return void this.setRows([
                                        {
                                            k: '这个群还没聊过天',
                                            v: '没有可撤回的消息'
                                        }
                                    ]);
                                    this.pickMode = 'message';
                                    this.viewRows = [];
                                    for(let i = 0; i < list.length; i++){
                                        const m = list[i] || {};
                                        this.viewRows.push({
                                            k: String(m.senderName || '有人').slice(0, 6),
                                            v: String(m.text || '[非文字消息]').slice(0, 12) + ' · ' + this.agoText(m.createdAt),
                                            clickable: true,
                                            mid: m.id,
                                            qq: m.qqMessageId
                                        });
                                    }
                                    this.viewRows.push({
                                        k: '‹ 回去',
                                        v: '点这行回上一页',
                                        isBack: true
                                    });
                                    this.view = 'result';
                                    this.busy = false;
                                    this.title = '选一条消息';
                                    this.subtitle = '点哪条就撤回哪条';
                                });
                            },
                            pickMember () {
                                if (this.busy) return;
                                this.busy = true;
                                (0, _api.post)('/api/watch/group/api', {
                                    action: 'recent_senders',
                                    conversationId: this.cid,
                                    tt: 0
                                }, (err, obj)=>{
                                    const recent = !err && obj && obj.members ? obj.members : [];
                                    if (recent.length) return void this.showMemberList(recent, '最近在群里说过话的人');
                                    this.pickMemberOfficial();
                                });
                            },
                            pickMemberOfficial () {
                                (0, _api.get)('/api/watch/members', {
                                    conversationId: this.cid
                                }, (err, obj)=>{
                                    if (err) return void this.setRows([
                                        {
                                            k: '选不了人',
                                            v: '群里还没人说过话，我也拿不到名单'
                                        },
                                        {
                                            k: '怎么办',
                                            v: '让想处理的人在群里发句话，再回来点'
                                        },
                                        {
                                            k: '另一条路',
                                            v: '去 QQ 开放平台申请成员权限'
                                        }
                                    ]);
                                    const list = obj && obj.members || [];
                                    if (!list.length) return void this.setRows([
                                        {
                                            k: '名单是空的',
                                            v: '先让群里有人说句话'
                                        }
                                    ]);
                                    this.showMemberList(list, '群成员');
                                });
                            },
                            showMemberList (list, sub) {
                                const out = [];
                                for(let i = 0; i < list.length; i++){
                                    const m = list[i] || {};
                                    const oid = String(m.openid || m.memberOpenid || '');
                                    if (oid) out.push({
                                        k: String(m.name || '没名字的成员').slice(0, 8),
                                        v: '点这行选他',
                                        clickable: true,
                                        oid: oid,
                                        nm: String(m.name || '')
                                    });
                                }
                                if (!out.length) return void this.setRows([
                                    {
                                        k: '没有可选的人',
                                        v: '名单里没有可用的成员'
                                    }
                                ]);
                                this.pickMode = 'member';
                                this.viewRows = out;
                                this.viewRows.push({
                                    k: '‹ 回去',
                                    v: '点这行回上一页',
                                    isBack: true
                                });
                                this.view = 'result';
                                this.busy = false;
                                this.title = '选一个人';
                                this.subtitle = sub || '点谁，后面的操作就对他';
                            },
                            pickStrategy () {
                                if (this.busy) return;
                                this.busy = true;
                                (0, _api.post)('/api/watch/group/api', {
                                    action: 'strategies',
                                    conversationId: this.cid,
                                    tt: 0
                                }, (err, obj)=>{
                                    if (err) return void this.setRows([
                                        {
                                            k: '没读到规则',
                                            v: String(err.msg || '读取失败')
                                        }
                                    ]);
                                    const raw = obj && obj.raw || {};
                                    const list = raw.strategies || [];
                                    if (!list.length) return void this.setRows([
                                        {
                                            k: '还没有自动规则',
                                            v: '先点「以后自动同意」建一条'
                                        }
                                    ]);
                                    this.pickMode = 'strategy';
                                    this.viewRows = [];
                                    for(let i = 0; i < list.length; i++){
                                        const st = list[i] || {};
                                        const id = String(st.strategy_id || '');
                                        const label = String(st.remark || '规则 ' + (i + 1));
                                        this.viewRows.push({
                                            k: label.slice(0, 8),
                                            v: ('on' === st.is_enable ? '正在用' : '已停用') + ' · 白名单 ' + Number(st.whitelist_user_count || 0) + ' 人 · ' + this.fmtTime(st.expire_at) + ' 到期',
                                            clickable: true,
                                            sid: id,
                                            slabel: label
                                        });
                                    }
                                    this.viewRows.push({
                                        k: '‹ 回去',
                                        v: '点这行回上一页',
                                        isBack: true
                                    });
                                    this.view = 'result';
                                    this.busy = false;
                                    this.title = '选一条规则';
                                    this.subtitle = '点哪条，就改哪条';
                                });
                            },
                            pickApplicant (it) {
                                if (this.busy) return;
                                this.busy = true;
                                (0, _api.post)('/api/watch/group/api', {
                                    action: 'join_requests',
                                    conversationId: this.cid,
                                    tt: 0
                                }, (err, obj)=>{
                                    if (err) return void this.setRows([
                                        {
                                            k: '没读到申请',
                                            v: String(err.msg || '读取失败')
                                        }
                                    ]);
                                    const raw = obj && obj.raw || {};
                                    const list = raw.requests || raw.join_requests || raw.list || [];
                                    if (!list.length) return void this.setRows([
                                        {
                                            k: '现在没人申请',
                                            v: '等有人申请了再来'
                                        }
                                    ]);
                                    this.pickMode = 'applicant';
                                    this.pendingItem = it;
                                    this.viewRows = [];
                                    for(let i = 0; i < list.length; i++){
                                        const r = list[i] || {};
                                        const oid = String(r.member_openid || '');
                                        if (oid) this.viewRows.push({
                                            k: String(r.username || '有人').slice(0, 8),
                                            v: this.fmtTime(r.apply_at) + ' 申请' + (r.risk_tips ? ' · 有风险' : ''),
                                            clickable: true,
                                            oid: oid,
                                            nm: String(r.username || ''),
                                            jid: String(r.join_request_id || '')
                                        });
                                    }
                                    if (!this.viewRows.length) return void this.setRows([
                                        {
                                            k: '没有可选的申请人',
                                            v: '申请数据里没有可用的人'
                                        }
                                    ]);
                                    this.viewRows.push({
                                        k: '‹ 回去',
                                        v: '点这行回上一页',
                                        isBack: true
                                    });
                                    this.view = 'result';
                                    this.busy = false;
                                    this.title = '选申请人';
                                    this.subtitle = '点谁就处理谁';
                                });
                            },
                            tapRow (item) {
                                if (!item) return;
                                if (item.isBack) return void this.backOne();
                                if (item.confirmYes) {
                                    const it = this.pendingItem;
                                    this.pendingItem = null;
                                    if (it) this.run(it);
                                    return;
                                }
                                if ('message' === this.pickMode) {
                                    this.selMessage = {
                                        id: item.mid,
                                        qq: item.qq,
                                        preview: item.v
                                    };
                                    this.pickMode = '';
                                    this.confirm({
                                        action: 'recall',
                                        label: '撤回这条消息',
                                        needMessage: true,
                                        danger: true,
                                        done: '消息已撤回'
                                    });
                                    return;
                                }
                                if ('member' === this.pickMode) {
                                    this.selMember = {
                                        openid: item.oid,
                                        name: item.nm
                                    };
                                    this.finishPick(item.nm || '这位成员');
                                    return;
                                }
                                if ('strategy' === this.pickMode) {
                                    this.selStrategy = {
                                        id: item.sid,
                                        label: item.slabel
                                    };
                                    this.finishPick('这条规则');
                                    return;
                                }
                                if ('applicant' === this.pickMode) {
                                    this.selApplicant = {
                                        openid: item.oid,
                                        name: item.nm,
                                        jid: item.jid || ''
                                    };
                                    this.finishPick(item.nm || '这位');
                                    return;
                                }
                            },
                            finishPick (name) {
                                this.pickMode = '';
                                this.refreshSel();
                                this.view = 'items';
                                this.title = this.curGroup ? this.curGroup.label : '群管理';
                                this.subtitle = this.curGroup ? this.curGroup.desc || '' : '';
                                this.viewRows = [];
                                const it = this.pendingItem;
                                this.pendingItem = null;
                                (0, _api.toast)('选中了 ' + name);
                                if (it) this.run(it);
                            },
                            sendButtons (it) {
                                if (this.busy) return;
                                const p = BUTTON_PRESETS[it.preset] || BUTTON_PRESETS.vote;
                                this.busy = true;
                                (0, _api.post)('/api/watch/buttons/send', {
                                    conversationId: this.cid,
                                    text: p.text,
                                    buttons: p.buttons,
                                    tt: 0
                                }, (err)=>{
                                    if (err) return void this.setRows([
                                        {
                                            k: '没发出去',
                                            v: String(err.msg || '发送失败')
                                        }
                                    ]);
                                    this.setRows([
                                        {
                                            k: '好了',
                                            v: it.done || '已经发到群里'
                                        },
                                        {
                                            k: '接下来',
                                            v: '有人在 QQ 里点按钮，聊天里会告诉你'
                                        }
                                    ]);
                                });
                            },
                            run (it) {
                                if (this.busy) return;
                                this.busy = true;
                                const payload = {
                                    action: it.action,
                                    conversationId: this.cid,
                                    tt: 0
                                };
                                if (it.memberAction) {
                                    payload.memberAction = it.memberAction;
                                    payload.memberOpenid = this.selMember ? this.selMember.openid : '';
                                    payload.seconds = it.seconds || 0;
                                    payload.blacklist = !!it.blacklist;
                                }
                                if ('mute_all' === it.action) payload.enabled = !!it.enabled;
                                if ('recall' === it.action) {
                                    payload.messageId = this.selMessage ? this.selMessage.id : '';
                                    payload.qqMessageId = this.selMessage ? this.selMessage.qq : '';
                                }
                                if ('approve' === it.action) {
                                    payload.memberOpenid = this.selApplicant ? this.selApplicant.openid : '';
                                    payload.decision = it.decision || 'approve';
                                    payload.joinRequestId = this.selApplicant ? this.selApplicant.jid || '' : '';
                                }
                                if (0 === String(it.action).indexOf('strategy_') && 'strategy_create' !== it.action) {
                                    payload.strategyId = this.selStrategy ? this.selStrategy.id : '';
                                    if ('strategy_patch' === it.action) payload.patch = {
                                        is_enable: 'off'
                                    };
                                }
                                (0, _api.post)('/api/watch/group/api', payload, (err, obj)=>{
                                    if (err) {
                                        const msg = String(err.msg || '操作失败');
                                        const rows = [];
                                        if (msg.indexOf('11253') >= 0 || msg.indexOf('白名单') >= 0) {
                                            rows.push({
                                                k: '没做成',
                                                v: 'QQ 不让我做这个操作'
                                            });
                                            rows.push({
                                                k: '为什么',
                                                v: '这个功能要去 QQ 开放平台申请权限'
                                            });
                                            rows.push({
                                                k: '怎么申请',
                                                v: '发邮件到 qq_open@tencent.com'
                                            });
                                            rows.push({
                                                k: '现在能用的',
                                                v: '禁言、发通知、看群信息'
                                            });
                                        } else if (msg.indexOf('管理员') >= 0 || msg.indexOf('权限') >= 0) {
                                            rows.push({
                                                k: '没做成',
                                                v: '我在这个群说话不算数'
                                            });
                                            rows.push({
                                                k: '怎么办',
                                                v: '去 QQ 群设置里把我设成管理员'
                                            });
                                        } else {
                                            rows.push({
                                                k: '没做成',
                                                v: msg.slice(0, 40)
                                            });
                                            rows.push({
                                                k: '试试',
                                                v: '过一会儿再点一次'
                                            });
                                        }
                                        this.setRows(rows);
                                        return;
                                    }
                                    if (it.done) return void this.setRows([
                                        {
                                            k: '好了',
                                            v: it.done
                                        }
                                    ]);
                                    let rows = this.summarize(it.action, obj && obj.raw || {});
                                    if (!rows.length) rows = this.humanRows(obj && obj.rows || []);
                                    if (!rows.length) rows.push({
                                        k: '好了',
                                        v: '已经做完'
                                    });
                                    this.setRows(rows);
                                });
                            }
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
                                            "h-back"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.backOne(evt);
                                            }
                                        },
                                        value: "‹"
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "h-mid"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "h-title"
                                            ],
                                            value: function() {
                                                return _vm_.title;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "h-ver"
                                            ],
                                            value: function() {
                                                return _vm_.subtitle;
                                            }
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "h-right"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.goBack(evt);
                                            }
                                        },
                                        value: "退出"
                                    }
                                }, [])
                            ]),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.selText;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "selbar"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "sel-t"
                                                ],
                                                value: function() {
                                                    return _vm_.selText;
                                                }
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.busy;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "tip"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "tip-t"
                                                ],
                                                value: "正在处理…"
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return "groups" === _vm_.view;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("list", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "menu"
                                            ],
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("height:" + _vm_.listH + "px");
                                            }
                                        }
                                    }, [
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return _vm_.groups;
                                                },
                                                key: "$idx",
                                                value: "$item"
                                            }
                                        }, function($idx, $item) {
                                            return [
                                                aiot.__ce__("list-item", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        type: "g",
                                                        classList: [
                                                            "cell"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.openGroup($item, evt);
                                                            }
                                                        }
                                                    }
                                                }, [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "cell-t"
                                                            ],
                                                            value: function() {
                                                                return $item.label;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "cell-s"
                                                            ],
                                                            value: function() {
                                                                return $item.desc;
                                                            }
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("list-item", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                type: "g2",
                                                classList: [
                                                    "cell"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.goBack(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cell-t"
                                                    ],
                                                    value: "‹ 回到聊天"
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cell-s"
                                                    ],
                                                    value: "这里只改这个群"
                                                }
                                            }, [])
                                        ])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return "items" === _vm_.view;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("list", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "menu"
                                            ],
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("height:" + _vm_.listH + "px");
                                            }
                                        }
                                    }, [
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return _vm_.items;
                                                },
                                                key: "$idx",
                                                value: "$item"
                                            }
                                        }, function($idx, $item) {
                                            return [
                                                aiot.__ce__("list-item", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        type: "i",
                                                        classList: [
                                                            "cell"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.tapItem($item, evt);
                                                            }
                                                        }
                                                    }
                                                }, [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "cell-t"
                                                            ],
                                                            value: function() {
                                                                return $item.label;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "cell-s"
                                                            ],
                                                            value: function() {
                                                                return $item.hint;
                                                            }
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("list-item", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                type: "i2",
                                                classList: [
                                                    "cell"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.backOne(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cell-t"
                                                    ],
                                                    value: "‹ 回去"
                                                }
                                            }, [])
                                        ])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return "result" === _vm_.view;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("list", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "result"
                                            ],
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("height:" + _vm_.listH + "px");
                                            }
                                        }
                                    }, [
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return _vm_.viewRows;
                                                },
                                                key: "$idx",
                                                value: "$item"
                                            }
                                        }, function($idx, $item) {
                                            return [
                                                aiot.__ce__("list-item", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        type: "r",
                                                        classList: [
                                                            "rrow"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.tapRow($item, evt);
                                                            }
                                                        }
                                                    }
                                                }, [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "rk"
                                                            ],
                                                            value: function() {
                                                                return $item.k;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "rv"
                                                            ],
                                                            value: function() {
                                                                return $item.v;
                                                            }
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        })
                                    ])
                                ];
                            })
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
