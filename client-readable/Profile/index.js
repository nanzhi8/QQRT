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
                                height: "48px",
                                flexDirection: "row",
                                alignItems: "center",
                                paddingLeft: "12px",
                                paddingRight: "14px",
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
                                width: "36px",
                                fontSize: "30px",
                                color: "#70b7ff"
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
                                flexGrow: 1,
                                fontSize: "21px",
                                color: "#ffffff",
                                fontWeight: "bold"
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
                                width: "64px",
                                fontSize: "14px",
                                color: "#70b7ff",
                                textAlign: "right"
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
                                width: "336px",
                                flexGrow: 1
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "inner"
                                ]
                            ],
                            {
                                width: "336px",
                                flexDirection: "column",
                                alignItems: "center",
                                paddingTop: "8px",
                                paddingBottom: "10px",
                                paddingLeft: "18px",
                                paddingRight: "18px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "ava-box"
                                ]
                            ],
                            {
                                width: "76px",
                                height: "76px",
                                borderRadius: "38px",
                                backgroundColor: "#2a3a4d",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "ava-t"
                                ]
                            ],
                            {
                                fontSize: "34px",
                                color: "#70b7ff",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "ava-img"
                                ]
                            ],
                            {
                                position: "absolute",
                                width: "76px",
                                height: "76px",
                                borderRadius: "38px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "name"
                                ]
                            ],
                            {
                                marginTop: "6px",
                                fontSize: "21px",
                                color: "#ffffff",
                                fontWeight: "bold",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "sub"
                                ]
                            ],
                            {
                                marginTop: "1px",
                                fontSize: "12px",
                                color: "#999999",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "card"
                                ]
                            ],
                            {
                                width: "300px",
                                marginTop: "8px",
                                flexDirection: "column",
                                backgroundColor: "#14181d",
                                borderRadius: "10px",
                                paddingTop: "2px",
                                paddingBottom: "2px"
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
                                width: "300px",
                                height: "30px",
                                flexDirection: "row",
                                alignItems: "center",
                                paddingLeft: "12px",
                                paddingRight: "12px"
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
                                width: "86px",
                                fontSize: "14px",
                                color: "#aaaaaa"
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
                                textAlign: "right",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "acts"
                                ]
                            ],
                            {
                                width: "300px",
                                marginTop: "8px",
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "act-row"
                                ]
                            ],
                            {
                                width: "300px",
                                flexDirection: "row",
                                marginBottom: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "act"
                                ]
                            ],
                            {
                                width: "146px",
                                height: "38px",
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: "#1b2530",
                                borderRadius: "10px",
                                marginRight: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "act-t"
                                ]
                            ],
                            {
                                fontSize: "16px",
                                color: "#70b7ff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "act-danger"
                                ]
                            ],
                            {
                                width: "300px",
                                height: "38px",
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: "#2a1618",
                                borderRadius: "10px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "act-t-danger"
                                ]
                            ],
                            {
                                fontSize: "16px",
                                color: "#ff6b6b"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "mask"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: 0,
                                top: 0,
                                width: "336px",
                                backgroundColor: "rgba(0, 0, 0, 0.7)",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dlg"
                                ]
                            ],
                            {
                                width: "284px",
                                flexDirection: "column",
                                backgroundColor: "#262626",
                                borderRadius: "16px",
                                paddingTop: "16px",
                                paddingBottom: "8px",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dlg-t"
                                ]
                            ],
                            {
                                fontSize: "19px",
                                color: "#ffffff",
                                fontWeight: "bold",
                                textAlign: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dlg-s"
                                ]
                            ],
                            {
                                fontSize: "13px",
                                color: "#aaaaaa",
                                textAlign: "center",
                                marginTop: "6px",
                                paddingLeft: "14px",
                                paddingRight: "14px",
                                lines: 2
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dlg-btn"
                                ]
                            ],
                            {
                                width: "284px",
                                height: "44px",
                                alignItems: "center",
                                justifyContent: "center",
                                borderTopWidth: "1px",
                                borderTopColor: "#262626",
                                marginTop: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dlg-btn-t"
                                ]
                            ],
                            {
                                fontSize: "17px",
                                color: "#eeeeee"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dlg-btn-t-danger"
                                ]
                            ],
                            {
                                fontSize: "17px",
                                color: "#ff6b6b"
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
                        var _default = exports.default = {
                            protected: {
                                cid: '',
                                openid: '',
                                name0: '',
                                avatar0: '',
                                scope: ''
                            },
                            private: {
                                vh: 480,
                                name: '加载中…',
                                avatarChar: '友',
                                hasAvatar: false,
                                avatarUrl: '',
                                isGroup: false,
                                role: '',
                                roleText: '',
                                joinTime: '',
                                msgCount: 0,
                                outCount: 0,
                                inCount: 0,
                                firstAt: 0,
                                lastAt: 0,
                                lastAtText: '',
                                lastText: '',
                                remarkText: '',
                                sourceText: '',
                                chatStatText: '',
                                firstAtText: '',
                                subLine: '',
                                shortId: '',
                                kickOpen: false,
                                busy: false
                            },
                            onInit () {
                                const g = void 0 !== __webpack_require__.g ? __webpack_require__.g : {};
                                this.vh = g.designH || 480;
                                this.isGroup = 'group' === String(this.scope || '');
                                const oid = String(this.openid || '');
                                this.shortId = oid.length > 16 ? oid.slice(0, 6) + '…' + oid.slice(-4) : oid || '—';
                                if (this.name0) {
                                    this.name = String(this.name0).slice(0, 24);
                                    this.avatarChar = this.name.charAt(0) || '友';
                                }
                                if (this.avatar0) this.setAvatar(this.avatar0);
                                (0, _api.loadAuth)(()=>{
                                    if (!(0, _api.hasAuth)()) return void (0, _api.replace)('Login');
                                    if (!oid) return void (0, _api.back)();
                                    this.load();
                                });
                            },
                            setAvatar (src) {
                                if (!src) return;
                                this.avatarUrl = (0, _api.buildUrl)('/api/watch/avatar', {
                                    o: this.openid,
                                    k: this.isGroup ? 'member' : 'friend'
                                });
                                this.hasAvatar = true;
                            },
                            onAvaErr () {
                                this.hasAvatar = false;
                            },
                            load () {
                                (0, _api.get)('/api/watch/profile', {
                                    c: this.cid,
                                    o: this.openid
                                }, (err, obj)=>{
                                    if (err) {
                                        if ('AUTH' === err.code) return void (0, _api.replace)('Login');
                                        (0, _api.toast)(err.msg || '资料加载失败');
                                        return;
                                    }
                                    if (!obj) return;
                                    this.name = String(obj.name || this.name || '用户').slice(0, 24);
                                    this.avatarChar = this.name.charAt(0) || '友';
                                    this.isGroup = !!obj.isGroup;
                                    this.role = String(obj.role || '');
                                    this.roleText = 'owner' === this.role ? '群主' : 'admin' === this.role ? '管理员' : '';
                                    this.joinTime = this.fmtTime(obj.joinTime);
                                    this.msgCount = Number(obj.msgCount || 0);
                                    this.outCount = Number(obj.outCount || 0);
                                    this.inCount = Number(obj.inCount || 0);
                                    this.firstAt = Number(obj.firstAt || 0);
                                    this.lastAt = Number(obj.lastAt || 0);
                                    this.lastAtText = this.lastAt ? this.ago(this.lastAt) : '';
                                    this.lastText = String(obj.lastText || '').slice(0, 30);
                                    this.remarkText = obj.remark ? String(obj.remark).slice(0, 20) : '';
                                    const sc = String(obj.friendScene || '').toLowerCase();
                                    const sceneMap = {
                                        add: '好友申请',
                                        search: '搜索添加',
                                        group: '群聊添加',
                                        qrcode: '扫码添加',
                                        pc: 'PC 添加'
                                    };
                                    this.sourceText = this.isGroup ? '群成员' + (this.roleText ? ' · ' + this.roleText : '') : obj.friendAt ? sceneMap[sc] || '好友' : sceneMap[sc] || '好友';
                                    this.firstAtText = this.firstAt ? this.fmtDate(this.firstAt) : '';
                                    this.chatStatText = this.msgCount ? '共 ' + this.msgCount + ' 条 · 我发 ' + this.outCount + ' / TA ' + this.inCount : '暂无聊天';
                                    if (obj.avatar) this.setAvatar(obj.avatar);
                                    this.buildSub();
                                });
                            },
                            buildSub () {
                                const bits = [
                                    this.isGroup ? '群成员' : '好友'
                                ];
                                if (this.roleText) bits.push(this.roleText);
                                if (this.joinTime) bits.push(this.joinTime + ' 进群');
                                else if (!this.isGroup && this.sourceText && '好友' !== this.sourceText) bits.push(this.sourceText);
                                this.subLine = bits.join(' · ');
                            },
                            fmtDate (ms) {
                                const t = Number(ms || 0);
                                if (!t) return '';
                                try {
                                    const d = new Date(t > 1e12 ? t : 1000 * t);
                                    const y = d.getFullYear();
                                    const mo = d.getMonth() + 1 < 10 ? '0' + (d.getMonth() + 1) : String(d.getMonth() + 1);
                                    const da = d.getDate() < 10 ? '0' + d.getDate() : String(d.getDate());
                                    return y + '-' + mo + '-' + da;
                                } catch (e) {
                                    return '';
                                }
                            },
                            fmtTime (s) {
                                const t = String(s || '');
                                if (!t) return '';
                                const m = t.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/);
                                return m ? m[1] + '-' + m[2] + '-' + m[3] : t;
                            },
                            ago (ts) {
                                const min = Math.floor((Date.now() - Number(ts || 0)) / 60000);
                                if (min < 1) return '刚刚';
                                if (min < 60) return min + ' 分钟前';
                                const hr = Math.floor(min / 60);
                                if (hr < 24) return hr + ' 小时前';
                                return Math.floor(hr / 24) + ' 天前';
                            },
                            doAt () {
                                if (!this.openid) return;
                                (0, _api.sset)('qq_at', this.openid + '|' + this.name, ()=>{
                                    (0, _api.toast)('已选择 @' + this.name);
                                    (0, _api.back)();
                                });
                            },
                            openChat () {
                                if (!this.cid) return void (0, _api.back)();
                                (0, _api.back)();
                            },
                            doMute () {
                                if (this.busy) return;
                                this.busy = true;
                                (0, _api.post)('/api/watch/group/op', {
                                    conversationId: this.cid,
                                    memberOpenid: this.openid,
                                    action: 'mute',
                                    seconds: 600,
                                    tt: 0
                                }, (err)=>{
                                    this.busy = false;
                                    if (err) return void (0, _api.toast)(err.msg || '禁言失败');
                                    (0, _api.toast)('已禁言 10 分钟');
                                });
                            },
                            confirmKick () {
                                this.kickOpen = true;
                            },
                            closeKick () {
                                this.kickOpen = false;
                            },
                            doKick (blacklist) {
                                if (this.busy) return;
                                this.busy = true;
                                (0, _api.post)('/api/watch/group/op', {
                                    conversationId: this.cid,
                                    memberOpenid: this.openid,
                                    action: 'kick',
                                    seconds: 0,
                                    blacklist: !!blacklist,
                                    tt: 0
                                }, (err)=>{
                                    this.busy = false;
                                    this.kickOpen = false;
                                    if (err) return void (0, _api.toast)(err.msg || '移出失败');
                                    (0, _api.toast)(blacklist ? '已移出并拉黑' : '已移出群聊');
                                    setTimeout(()=>{
                                        (0, _api.back)();
                                    }, 600);
                                });
                            },
                            noop () {},
                            goBack () {
                                (0, _api.back)();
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
                                                return _vm_.goBack(evt);
                                            }
                                        },
                                        value: "‹"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "h-title"
                                        ],
                                        value: "个人资料"
                                    }
                                }, []),
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return _vm_.isGroup;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "h-right"
                                                ],
                                                value: function() {
                                                    return _vm_.roleText;
                                                }
                                            }
                                        }, [])
                                    ];
                                })
                            ]),
                            aiot.__ce__("scroll", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "body"
                                    ],
                                    scrollY: "true"
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "inner"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "ava-box"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "ava-t"
                                                ],
                                                value: function() {
                                                    return _vm_.avatarChar;
                                                }
                                            }
                                        }, []),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.hasAvatar;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("image", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "ava-img"
                                                        ],
                                                        src: function() {
                                                            return _vm_.avatarUrl;
                                                        },
                                                        events: {
                                                            error: function(evt) {
                                                                return _vm_.onAvaErr(evt);
                                                            }
                                                        }
                                                    }
                                                }, [])
                                            ];
                                        })
                                    ]),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "name"
                                            ],
                                            value: function() {
                                                return _vm_.name;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "sub"
                                            ],
                                            value: function() {
                                                return _vm_.subLine;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "card"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "row"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "rk"
                                                    ],
                                                    value: "来源"
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "rv"
                                                    ],
                                                    value: function() {
                                                        return _vm_.sourceText;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.remarkText;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "row"
                                                        ]
                                                    }
                                                }, [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "rk"
                                                            ],
                                                            value: "备注"
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "rv"
                                                            ],
                                                            value: function() {
                                                                return _vm_.remarkText;
                                                            }
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "row"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "rk"
                                                    ],
                                                    value: "聊天"
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "rv"
                                                    ],
                                                    value: function() {
                                                        return _vm_.chatStatText;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.firstAtText;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "row"
                                                        ]
                                                    }
                                                }, [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "rk"
                                                            ],
                                                            value: "首次互动"
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "rv"
                                                            ],
                                                            value: function() {
                                                                return _vm_.firstAtText;
                                                            }
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "row"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "rk"
                                                    ],
                                                    value: "最近发言"
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "rv"
                                                    ],
                                                    value: function() {
                                                        return _vm_.lastAtText || "\u2014";
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.lastText;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "row"
                                                        ]
                                                    }
                                                }, [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "rk"
                                                            ],
                                                            value: "最后消息"
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "rv"
                                                            ],
                                                            value: function() {
                                                                return _vm_.lastText;
                                                            }
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "row"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "rk"
                                                    ],
                                                    value: "编号"
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "rv"
                                                    ],
                                                    value: function() {
                                                        return _vm_.shortId;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "acts"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "act-row"
                                                ]
                                            }
                                        }, [
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.isGroup;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "act"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.doAt(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "act-t"
                                                                ],
                                                                value: "@ 他"
                                                            }
                                                        }, [])
                                                    ])
                                                ];
                                            }),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return !_vm_.isGroup;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "act"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.openChat(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "act-t"
                                                                ],
                                                                value: "发消息"
                                                            }
                                                        }, [])
                                                    ])
                                                ];
                                            }),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.isGroup;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "act"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.doMute(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "act-t"
                                                                ],
                                                                value: "禁言10分"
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
                                                    return _vm_.isGroup;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "act-danger"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.confirmKick(evt);
                                                            }
                                                        }
                                                    }
                                                }, [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "act-t-danger"
                                                            ],
                                                            value: "移出群聊"
                                                        }
                                                    }, [])
                                                ])
                                            ];
                                        })
                                    ])
                                ])
                            ]),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.kickOpen;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "mask"
                                            ],
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("height:" + _vm_.vh + "px");
                                            },
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.closeKick(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "dlg"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.noop(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "dlg-t"
                                                    ],
                                                    value: function() {
                                                        return "把 " + _vm_.name + " 移出群聊？";
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "dlg-s"
                                                    ],
                                                    value: "他会收到被移出通知，之后可以重新申请进群。"
                                                }
                                            }, []),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "dlg-btn"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.doKick(false, evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "dlg-btn-t"
                                                        ],
                                                        value: "确定移出"
                                                    }
                                                }, [])
                                            ]),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "dlg-btn"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.doKick(true, evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "dlg-btn-t-danger"
                                                        ],
                                                        value: "移出并拉黑"
                                                    }
                                                }, [])
                                            ]),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "dlg-btn"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.closeKick(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "dlg-btn-t"
                                                        ],
                                                        value: "算了"
                                                    }
                                                }, [])
                                            ])
                                        ])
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
