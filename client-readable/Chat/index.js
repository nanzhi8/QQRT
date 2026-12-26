export default function(global, globalThis, window, $app_exports$, $app_evaluate$) {
    var org_app_require = $app_require$;
    (function(global, globalThis, window, $app_exports$, $app_evaluate$) {
        var setTimeout = global.setTimeout;
        var setInterval = global.setInterval;
        var clearTimeout = global.clearTimeout;
        var clearInterval = global.clearInterval;
        var $app_require$1 = global.$app_require$ || org_app_require;
        var createPageHandler = function() {
            // 内存优化：消息计算缓存限定在页面闭包内，固定容量上限（120 条），
            // 超出即淘汰最早条目，避免长时间/多会话累积导致内存暴涨闪退。
            // 每个页面实例独立，页面销毁即被回收，不挂到响应式 this 上。
            var MAX_CALC = 120;
            var calcCache = {};
            var calcKeys = [];
            var lastTypingAt = 0;
            var scrollTimer = 0;
            // 轻量 FNV-1a 哈希：把含完整正文的长 key 压成 8 位十六进制短串，
            // 大幅降低 sigMap / calcCache 每个键值的内存占用（碰撞概率极低）。
            function shortHash(s) {
                var h = 2166136261 >>> 0;
                for (var i = 0; i < s.length; i++) {
                    h ^= s.charCodeAt(i);
                    h = Math.imul(h, 16777619) >>> 0;
                }
                return h.toString(36);
            }
            function calcGet(key, compute) {
                var v = calcCache[key];
                if (void 0 !== v) return v;
                v = compute();
                if (calcKeys.length >= MAX_CALC) {
                    var old = calcKeys.shift();
                    if (void 0 !== old) delete calcCache[old];
                }
                calcCache[key] = v;
                calcKeys.push(key);
                return v;
            }
            function calcReset() {
                calcCache = {};
                calcKeys = [];
            }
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
                        function fmtFileSize(n) {
                            const v = Number(n) || 0;
                            if (!isFinite(v) || v <= 0) return '';
                            if (v < 1024) return Math.round(v) + 'B';
                            if (v < 1048576) return (v / 1024).toFixed(1) + 'KB';
                            if (v < 1073741824) return (v / 1048576).toFixed(1) + 'MB';
                            return (v / 1073741824).toFixed(1) + 'GB';
                        }
                        function fileLabelOf(item) {
                            const atts = (item && item.attachments) || [];
                            let name = '', size = 0;
                            for (let i = 0; i < atts.length; i++) {
                                const a = atts[i] || {};
                                const kind = String(a.kind || '');
                                const fn = String(a.filename || '').trim();
                                if ('file' === kind || /\.(pdf|doc|docx|xls|xlsx|ppt|pptx|txt|zip|rar|7z|apk|csv)$/i.test(fn)) {
                                    name = fn; size = Number(a.size) || 0; break;
                                }
                                if (!name && fn) { name = fn; size = Number(a.size) || 0; }
                            }
                            const sz = fmtFileSize(size);
                            if (name && sz) return name + ' · ' + sz;
                            return name || (sz ? '[文件] ' + sz : '');
                        }
                        function msgTag(item) {
                            const t = item && item.msgType || '';
                            if ('image' === t) return '[图片]';
                            if ('video' === t) return '[视频]';
                            if ('voice' === t || 'audio' === t) return '[语音]';
                            if ('music' === t) return '[音乐]';
                            if ('file' === t) { const f = fileLabelOf(item); return f ? ('[文件] ' + f) : '[文件]'; }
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
                                position: "relative",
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
                                backgroundColor: "#000000",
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
                                alignItems: "center",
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
                                fontSize: "23px",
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
                                    "h-sub"
                                ]
                            ],
                            {
                                fontSize: "15px",
                                color: "#aaaaaa"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "h-btn-mini"
                                ]
                            ],
                            {
                                width: "44px",
                                fontSize: "16px",
                                color: "#70b7ff",
                                textAlign: "center"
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
                                width: "56px",
                                fontSize: "19px",
                                color: "#70b7ff",
                                textAlign: "right"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "reply"
                                ]
                            ],
                            {
                                position: "absolute",
                                bottom: "72px",
                                left: "0px",
                                width: "336px",
                                height: "44px",
                                flexDirection: "row",
                                alignItems: "center",
                                paddingLeft: "12px",
                                paddingRight: "8px",
                                backgroundColor: "#1a1610",
                                borderBottomWidth: "1px",
                                borderBottomColor: "#262626"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "reply-t"
                                ]
                            ],
                            {
                                flexGrow: 1,
                                fontSize: "17px",
                                color: "#b8a68c",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "reply-x"
                                ]
                            ],
                            {
                                width: "34px",
                                fontSize: "24px",
                                color: "#aaaaaa",
                                textAlign: "right"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dbgline"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "22px",
                                fontSize: "14px",
                                color: "#999999",
                                textAlign: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "msg-area"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "352px",
                                backgroundColor: "#000000"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "mrow-inner"
                                ]
                            ],
                            {
                                width: "336px",
                                flexDirection: "column"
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
                                height: "90px",
                                flexDirection: "column",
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
                                fontSize: "19px",
                                color: "#999999"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "mrow"
                                ]
                            ],
                            {
                                width: "336px",
                                flexDirection: "column",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "mtime"
                                ]
                            ],
                            {
                                width: "336px",
                                fontSize: "15px",
                                color: "#999999",
                                textAlign: "center",
                                marginTop: "6px",
                                marginBottom: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "mname"
                                ]
                            ],
                            {
                                fontSize: "15px",
                                color: "#aaaaaa",
                                marginBottom: "3px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "mreply"
                                ]
                            ],
                            {
                                borderLeftWidth: "3px",
                                borderLeftColor: "#70b7ff",
                                paddingLeft: "8px",
                                marginBottom: "5px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "mreply-t"
                                ]
                            ],
                            {
                                fontSize: "16px",
                                color: "#aaaaaa",
                                lines: 2
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "mimg"
                                ]
                            ],
                            {
                                width: "220px",
                                height: "200px",
                                borderRadius: "12px",
                                objectFit: "cover",
                                marginBottom: "6px",
                                backgroundColor: "#262626"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bar"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: 0,
                                bottom: 0,
                                width: "336px",
                                height: "72px",
                                flexDirection: "row",
                                alignItems: "center",
                                paddingLeft: "10px",
                                paddingRight: "10px",
                                backgroundColor: "#000000"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bar-btn"
                                ]
                            ],
                            {
                                width: "46px",
                                height: "46px",
                                borderRadius: "12px",
                                backgroundColor: "#262626",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bar-at"
                                ]
                            ],
                            {
                                height: "44px",
                                paddingLeft: "8px",
                                paddingRight: "8px",
                                marginRight: "4px",
                                borderRadius: "12px",
                                backgroundColor: "#1f2a36",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bar-at-t"
                                ]
                            ],
                            {
                                fontSize: "15px",
                                color: "#70b7ff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bar-btn-t"
                                ]
                            ],
                            {
                                fontSize: "24px",
                                color: "#70b7ff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bar-input"
                                ]
                            ],
                            {
                                flexGrow: 1,
                                height: "50px",
                                marginLeft: "8px",
                                marginRight: "8px",
                                borderRadius: "100px",
                                backgroundColor: "#262626",
                                borderTopWidth: "3px",
                                borderRightWidth: "3px",
                                borderBottomWidth: "3px",
                                borderLeftWidth: "3px",
                                borderTopColor: "rgba(255,255,255,0.06)",
                                borderRightColor: "rgba(255,255,255,0.06)",
                                borderBottomColor: "rgba(255,255,255,0.06)",
                                borderLeftColor: "rgba(255,255,255,0.06)",
                                justifyContent: "center",
                                paddingLeft: "12px",
                                paddingRight: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bar-input-t"
                                ]
                            ],
                            {
                                fontSize: "19px",
                                color: "#ffffff",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bar-input-ph"
                                ]
                            ],
                            {
                                fontSize: "19px",
                                color: "#999999"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bar-send"
                                ]
                            ],
                            {
                                width: "62px",
                                height: "46px",
                                borderRadius: "12px",
                                backgroundColor: "#262626",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bar-send-on"
                                ]
                            ],
                            {
                                backgroundColor: "#70b7ff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bar-send-t"
                                ]
                            ],
                            {
                                fontSize: "20px",
                                color: "#ffffff",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bar-send-t-on"
                                ]
                            ],
                            {
                                color: "#ffffff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "emoji-panel"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: 0,
                                width: "336px",
                                height: "286px",
                                backgroundColor: "#000000",
                                borderTopWidth: "1px",
                                borderTopColor: "#262626",
                                flexDirection: "column",
                                paddingLeft: "6px",
                                paddingRight: "6px",
                                paddingTop: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "emoji-row"
                                ]
                            ],
                            {
                                width: "324px",
                                height: "54px",
                                flexDirection: "row"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "emoji-cell"
                                ]
                            ],
                            {
                                width: "48px",
                                height: "50px",
                                marginLeft: "3px",
                                marginRight: "3px",
                                marginBottom: "4px",
                                borderRadius: "10px",
                                backgroundColor: "#262626",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "emoji-t"
                                ]
                            ],
                            {
                                fontSize: "18px",
                                color: "#ffffff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "emoji-foot"
                                ]
                            ],
                            {
                                width: "324px",
                                height: "40px",
                                flexDirection: "row",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "emoji-page-btn"
                                ]
                            ],
                            {
                                width: "40px",
                                height: "40px",
                                borderRadius: "10px",
                                backgroundColor: "#262626",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "emoji-page-t"
                                ]
                            ],
                            {
                                fontSize: "26px",
                                color: "#eeeeee"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "emoji-page-num"
                                ]
                            ],
                            {
                                width: "50px",
                                fontSize: "15px",
                                color: "#aaaaaa",
                                textAlign: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "emoji-close"
                                ]
                            ],
                            {
                                flexGrow: 1,
                                height: "40px",
                                marginLeft: "8px",
                                borderRadius: "10px",
                                backgroundColor: "#262626",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "emoji-close-t"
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
                                    "mask"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: 0,
                                top: 0,
                                width: "336px",
                                height: "480px",
                                backgroundColor: "rgba(0, 0, 0, 0.6)",
                                justifyContent: "center",
                                alignItems: "center"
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
                                width: "260px",
                                flexDirection: "column",
                                backgroundColor: "#1a1610",
                                borderRadius: "16px",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "#262626",
                                borderRightColor: "#262626",
                                borderBottomColor: "#262626",
                                borderLeftColor: "#262626",
                                paddingTop: "6px",
                                paddingRight: "10px",
                                paddingBottom: "6px",
                                paddingLeft: "10px"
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
                                width: "240px",
                                fontSize: "15px",
                                color: "#aaaaaa",
                                textAlign: "center",
                                lines: 1,
                                textOverflow: "ellipsis",
                                marginBottom: "3px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "menu-btn"
                                ]
                            ],
                            {
                                width: "240px",
                                height: "34px",
                                borderRadius: "10px",
                                backgroundColor: "#262626",
                                alignItems: "center",
                                justifyContent: "center",
                                marginBottom: "3px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "menu-btn-t"
                                ]
                            ],
                            {
                                fontSize: "21px",
                                color: "#ffffff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "menu-danger"
                                ]
                            ],
                            {
                                backgroundColor: "#2a1512"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "danger"
                                ]
                            ],
                            {
                                color: "#ff6b5e"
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
                                backgroundColor: "#262626",
                                marginBottom: 0
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "line-in"
                                ]
                            ],
                            {
                                width: "336px",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                paddingLeft: "12px",
                                paddingRight: "40px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "in-row"
                                ]
                            ],
                            {
                                width: "100%",
                                flexDirection: "row",
                                alignItems: "flex-start"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "in-col"
                                ]
                            ],
                            {
                                flexGrow: 1,
                                flexDirection: "column",
                                alignItems: "flex-start"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "ava"
                                ]
                            ],
                            {
                                width: "34px",
                                height: "34px",
                                borderRadius: "17px",
                                backgroundColor: "#2a3a4d",
                                alignItems: "center",
                                justifyContent: "center",
                                marginRight: "6px"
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
                                fontSize: "17px",
                                color: "#70b7ff",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "ava-i"
                                ]
                            ],
                            {
                                position: "absolute",
                                width: "34px",
                                height: "34px",
                                borderRadius: "17px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "sys-line"
                                ]
                            ],
                            {
                                width: "336px",
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "center",
                                paddingLeft: "20px",
                                paddingRight: "20px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "sys-t"
                                ]
                            ],
                            {
                                fontSize: "14px",
                                color: "#999999",
                                textAlign: "center",
                                lines: 2
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "btn-row"
                                ]
                            ],
                            {
                                flexDirection: "row",
                                marginTop: "6px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "btn-chip"
                                ]
                            ],
                            {
                                height: "32px",
                                paddingLeft: "10px",
                                paddingRight: "10px",
                                marginRight: "6px",
                                borderRadius: "10px",
                                backgroundColor: "#1d3a55",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "btn-chip-t"
                                ]
                            ],
                            {
                                fontSize: "15px",
                                color: "#70b7ff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "name-in"
                                ]
                            ],
                            {
                                fontSize: "16px",
                                color: "#aaaaaa",
                                lines: 1,
                                textOverflow: "ellipsis",
                                marginBottom: "2px",
                                paddingLeft: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "emoji-line"
                                ]
                            ],
                            {
                                flexDirection: "row",
                                alignItems: "center",
                                marginTop: "2px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "emoji-img"
                                ]
                            ],
                            {
                                width: "30px",
                                height: "30px",
                                marginRight: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "quote"
                                ]
                            ],
                            {
                                flexDirection: "row",
                                alignItems: "center",
                                width: "100%",
                                height: "26px",
                                marginBottom: "4px",
                                paddingLeft: "6px",
                                borderLeftWidth: "3px",
                                borderLeftColor: "#70b7ff",
                                backgroundColor: "rgba(112, 183, 255, 0.12)",
                                borderRadius: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "quote-t"
                                ]
                            ],
                            {
                                fontSize: "15px",
                                color: "#aaaaaa",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "msg-img"
                                ]
                            ],
                            {
                                borderRadius: "10px",
                                marginBottom: "2px",
                                objectFit: "contain",
                                backgroundColor: "#262626"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bar-btn-i"
                                ]
                            ],
                            {
                                width: "30px",
                                height: "30px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "emoji-cell-i"
                                ]
                            ],
                            {
                                width: "34px",
                                height: "34px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "line-out"
                                ]
                            ],
                            {
                                width: "336px",
                                flexDirection: "row",
                                justifyContent: "flex-end",
                                paddingLeft: "40px",
                                paddingRight: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bub-in"
                                ]
                            ],
                            {
                                flexDirection: "column",
                                justifyContent: "center",
                                borderRadius: "16px",
                                paddingTop: "9px",
                                paddingRight: "12px",
                                paddingBottom: "9px",
                                paddingLeft: "12px",
                                backgroundColor: "#262626",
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
                                    "bub-out"
                                ]
                            ],
                            {
                                flexDirection: "column",
                                justifyContent: "center",
                                borderRadius: "16px",
                                paddingTop: "9px",
                                paddingRight: "12px",
                                paddingBottom: "9px",
                                paddingLeft: "12px",
                                backgroundColor: "#70b7ff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "erow"
                                ]
                            ],
                            {
                                width: "220px",
                                flexDirection: "row",
                                marginBottom: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "eimg"
                                ]
                            ],
                            {
                                width: "40px",
                                height: "40px",
                                marginRight: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "txt-in"
                                ]
                            ],
                            {
                                fontSize: "21px",
                                lineHeight: "28px",
                                color: "#ffffff",
                                lines: 8
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "txt-out"
                                ]
                            ],
                            {
                                fontSize: "21px",
                                lineHeight: "28px",
                                color: "#ffffff",
                                lines: 8
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "tag-in"
                                ]
                            ],
                            {
                                width: "220px",
                                fontSize: "16px",
                                color: "#aaaaaa",
                                marginTop: "3px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "tag-out"
                                ]
                            ],
                            {
                                width: "220px",
                                fontSize: "16px",
                                color: "#eeeeee",
                                marginTop: "3px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "menu-btn-danger"
                                ]
                            ],
                            {
                                width: "240px",
                                height: "34px",
                                borderRadius: "10px",
                                backgroundColor: "#2a1512",
                                alignItems: "center",
                                justifyContent: "center",
                                marginBottom: "3px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "menu-btn-t-danger"
                                ]
                            ],
                            {
                                fontSize: "21px",
                                color: "#ff6b5e"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "menu-btn-cancel"
                                ]
                            ],
                            {
                                width: "240px",
                                height: "34px",
                                borderRadius: "10px",
                                backgroundColor: "#262626",
                                alignItems: "center",
                                justifyContent: "center"
                            }
                        ],
                        [
                            {
                                condition: "screen and (shape:circle)"
                            },
                            [
                                [
                                    0,
                                    "head"
                                ]
                            ],
                            {
                                height: "66px",
                                paddingTop: "10px",
                                paddingLeft: "52px",
                                paddingRight: "52px"
                            }
                        ],
                        [
                            {
                                condition: "screen and (shape:circle)"
                            },
                            [
                                [
                                    0,
                                    "bar"
                                ]
                            ],
                            {
                                height: "64px",
                                bottom: "12px",
                                paddingLeft: "50px",
                                paddingRight: "50px"
                            }
                        ],
                        [
                            {
                                condition: "screen and (shape:circle)"
                            },
                            [
                                [
                                    0,
                                    "reply"
                                ]
                            ],
                            {
                                left: "40px",
                                width: "256px",
                                bottom: "84px"
                            }
                        ],
                        [
                            {
                                condition: "screen and (shape:circle)"
                            },
                            [
                                [
                                    0,
                                    "emoji-panel"
                                ]
                            ],
                            {
                                bottom: "84px",
                                height: "236px"
                            }
                        ],
                        /* ── 工具浮层：快捷语 / 图片收藏 / 分享 / 多选 ── */
                        [
                            [[0, "tool-mask"]],
                            { position: "absolute", left: 0, top: 0, width: "336px", height: "480px", backgroundColor: "rgba(0,0,0,0.7)" }
                        ],
                        [
                            [[0, "tool-box"]],
                            { position: "absolute", left: "16px", top: "60px", width: "304px", maxHeight: "360px", backgroundColor: "#1c1c1c", borderRadius: "18px", borderWidth: "3px", borderColor: "rgba(255,255,255,0.08)", paddingTop: "10px", paddingBottom: "10px", flexDirection: "column" }
                        ],
                        [
                            [[0, "tool-title"]],
                            { width: "100%", height: "38px", fontSize: "19px", color: "#ffffff", fontWeight: "bold", textAlign: "center", paddingLeft: "10px", paddingRight: "10px" }
                        ],
                        [
                            [[0, "tool-scroll"]],
                            { width: "100%", height: "170px", marginTop: "4px", marginBottom: "4px" }
                        ],
                        [
                            [[0, "tool-row"]],
                            { width: "100%", minHeight: "46px", paddingLeft: "14px", paddingRight: "14px", marginTop: "4px", marginBottom: "4px", backgroundColor: "#262626", borderRadius: "12px", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }
                        ],
                        [
                            [[0, "tool-row-t"]],
                            { fontSize: "17px", color: "#eeeeee", flexGrow: 1, lines: 2 }
                        ],
                        [
                            [[0, "tool-row-x"]],
                            { fontSize: "18px", color: "#999999", width: "30px", textAlign: "center" }
                        ],
                        [
                            [[0, "tool-btn"]],
                            { width: "100%", height: "44px", marginTop: "6px", backgroundColor: "#70b7ff", borderRadius: "12px", alignItems: "center", justifyContent: "center" }
                        ],
                        [
                            [[0, "tool-btn-t"]],
                            { fontSize: "17px", color: "#000000", fontWeight: "bold" }
                        ],
                        [
                            [[0, "tool-opt"]],
                            { width: "100%", height: "40px", paddingLeft: "14px", paddingRight: "14px", fontSize: "16px", color: "#eeeeee", backgroundColor: "#262626", borderRadius: "10px", marginTop: "4px", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }
                        ],
                        [
                            [[0, "tool-opt-on"]],
                            { fontSize: "16px", color: "#70b7ff" }
                        ],
                        [
                            [[0, "tool-thumb"]],
                            { width: "56px", height: "56px", borderRadius: "8px", marginRight: "8px" }
                        ],
                        [
                            [[0, "bar-tool"]],
                            { width: "40px", height: "46px", borderRadius: "12px", backgroundColor: "#262626", alignItems: "center", justifyContent: "center", marginRight: "4px" }
                        ],
                        [
                            [[0, "bar-tool-t"]],
                            { fontSize: "14px", color: "#70b7ff" }
                        ],
                        [
                            [[0, "multi-check"]],
                            { width: "26px", height: "26px", borderRadius: "13px", borderWidth: "2px", borderColor: "#70b7ff", marginRight: "8px", alignItems: "center", justifyContent: "center" }
                        ],
                        [
                            [[0, "multi-check-on"]],
                            { width: "26px", height: "26px", borderRadius: "13px", backgroundColor: "#70b7ff", marginRight: "8px", alignItems: "center", justifyContent: "center" }
                        ],
                        [
                            [[0, "multi-check-t"]],
                            { fontSize: "16px", color: "#000000", fontWeight: "bold" }
                        ],
                        [
                            [[0, "multi-bar"]],
                            { position: "absolute", left: 0, bottom: 0, width: "336px", height: "72px", flexDirection: "row", alignItems: "center", justifyContent: "space-around", backgroundColor: "#101010", borderTopWidth: "2px", borderTopColor: "#262626" }
                        ],
                        [
                            [[0, "multi-btn"]],
                            { height: "44px", paddingLeft: "12px", paddingRight: "12px", backgroundColor: "#262626", borderRadius: "12px", alignItems: "center", justifyContent: "center" }
                        ],
                        [
                            [[0, "multi-btn-t"]],
                            { fontSize: "16px", color: "#70b7ff" }
                        ]
                    ];
                    var $app_script$ = function __scriptModule__(module, exports, $app_require$1) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports.default = void 0;
                        var _api = __webpack_require__("./src/common/api.js");
                        const LP_HOLD_MS = 15000;
                        const MIN_INIT_GAP = 3100;
                        const QQ_FACE_BY_NAME = {"惊讶":"0","撇嘴":"1","色":"2","发呆":"3","得意":"4","流泪":"5","害羞":"6","闭嘴":"7","睡":"8","大哭":"9","尴尬":"10","发怒":"11","调皮":"12","呲牙":"13","微笑":"14","难过":"15","酷":"16","抓狂":"18","吐":"19","偷笑":"20","可爱":"21","白眼":"22","傲慢":"23","饥饿":"24","困":"25","惊恐":"26","流汗":"27","憨笑":"28","悠闲":"29","奋斗":"30","咒骂":"31","疑问":"32","嘘":"33","晕":"34","折磨":"35","衰":"36","骷髅":"37","敲打":"38","再见":"39","发抖":"41","爱情":"42","跳跳":"43","猪头":"46","拥抱":"49","蛋糕":"53","炸弹":"55","刀":"56","便便":"59","咖啡":"60","玫瑰":"63","凋谢":"64","爱心":"66","心碎":"67","太阳":"74","月亮":"75","赞":"76","踩":"77","握手":"78","胜利":"79","飞吻":"85","怄火":"86","西瓜":"89","冷汗":"96","擦汗":"97","抠鼻":"98","鼓掌":"99","糗大了":"100","坏笑":"101","左哼哼":"102","右哼哼":"103","哈欠":"104","鄙视":"105","委屈":"106","快哭了":"107","阴险":"108","左亲亲":"109","吓":"110","可怜":"111","菜刀":"112","篮球":"114","示爱":"116","抱拳":"118","勾引":"119","拳头":"120","差劲":"121","NO":"123","OK":"124","转圈":"125","挥手":"129","鞭炮":"137","喝彩":"144","爆筋":"146","棒棒糖":"147","喝奶":"148","手枪":"169","茶":"171","眨眼睛":"172","泪奔":"173","无奈":"174","卖萌":"175","小纠结":"176","喷血":"177","斜眼笑":"178","doge":"179","戳一戳":"181","笑哭":"182","我最美":"183","羊驼":"185","幽灵":"187","点赞":"201","托腮":"212","脑阔疼":"262","沧桑":"263","捂脸":"264","辣眼睛":"265","哦哟":"266","头秃":"267","问号脸":"268","暗中观察":"269","emm":"270","吃瓜":"271","呵呵哒":"272","我酸了":"273","汪汪":"277","无眼笑":"281","敬礼":"282","狂笑":"283","面无表情":"284","摸鱼":"285","魔鬼笑":"286","哦":"287","睁眼":"289","摸锦鲤":"293","期待":"294","拿到红包":"295","拜谢":"297","元宝":"298","牛啊":"299","胖三斤":"300","左拜年":"302","右拜年":"303","右亲亲":"305","牛气冲天":"306","喵喵":"307","打call":"311","变形":"312","仔细分析":"314","菜汪":"317","崇拜":"318","比心":"319","庆祝":"320","嫌弃":"323","吃糖":"324","惊吓":"325","生气":"326","举牌牌":"332","烟花":"333","虎虎生威":"334","豹富":"336","花朵脸":"337","我想开了":"338","舔屏":"339","打招呼":"341","酸Q":"342","我方了":"343","大怨种":"344","红包多多":"345","你真棒棒":"346","大展宏兔":"347","坚强":"349","贴贴":"350","敲敲":"351","咦":"352","拜托":"353","尊嘟假嘟":"354","耶":"355","666":"356","裂开":"357","骰子":"358","包剪锤":"359","亲亲":"360","狗狗笑哭":"361","好兄弟":"362","狗狗可怜":"363","超级赞":"364","狗狗生气":"365","芒狗":"366","狗狗疑问":"367","奥特笑哭":"368","彩虹":"369","祝贺":"370","冒泡":"371","气呼呼":"372","忙":"373","波波流泪":"374","超级鼓掌":"375","跺脚":"376","嗨":"377","企鹅笑哭":"378","企鹅流泪":"379","真棒":"380","路过":"381","emo":"382","企鹅爱心":"383","晚安":"384","太气了":"385","呜呜呜":"386","太好笑":"387","太头疼":"388","太赞了":"389","太头秃":"390","太沧桑":"391","龙年快乐":"392","新年中龙":"393","新年大龙":"394","略略略":"395","狼狗":"396","抛媚眼":"397","超级ok":"398","tui":"399","快乐":"400","超级转圈":"401","别说话":"402","出去玩":"403","闪亮登场":"404","好运来":"405","姐是女王":"406","我听听":"407","臭美":"408","送你花花":"409","么么哒":"410","一起嗨":"411","开心":"412","摇起来":"413","划龙舟":"415","中龙舟":"416","大龙舟":"417","填罐罐":"418","火车":"419","中火车":"420","大火车":"421","粽于等到你":"422","复兴号":"423","续标识":"424","求放过":"425","玩火":"426","偷感":"427","收到":"428","蛇年快乐":"429","蛇身":"430","蛇尾":"431","灵蛇献瑞":"432","大鸽":"433","鸽来了":"434","关我鸟事":"435","跟鸽走":"436","鸽鸽生气":"437","可靠":"438","鸽瞅瞅":"439","鸽喜欢":"440","相信鸽":"441","鸽王":"442","戳一下":"443","超级6":"444","比个心":"445","超级心碎":"446","放大招":"448","+1":"449","我吗":"458","优雅":"459","硬撑":"460","宕机":"461","无语":"462","新年快乐":"463","马上到":"464","拆红包":"465","羞羞哒":"466","摇花手":"467","失眠":"468","坚毅":"469","马到成功":"470","深情":"471","心动":"472","爱意":"473","给你一拳":"474","干饭":"475","不是吧":"476","你懂的":"477","对的对的":"478","不对不对":"479","散味儿":"480","学习":"481","热化了":"482","略":"483","比爱心":"484","开学啦":"485","开学啦2":"486","开学啦3":"487","开学大吉":"488","知识增加":"489","能送我吗":"490","自信学霸":"491","让我细品":"492","又是早八":"493","举杯邀月":"494","兔来":"495","阴晴圆缺":"496","休假了":"497","中!":"498","观月C位":"499","秋秋赏月":"500","秋秋之约":"501","秋秋泛舟":"502","秋愿达成":"503","同你玩":"504","送花花":"505","捡到宝了":"506","被发现了":"507","马可波罗":"508","李白":"509","妲己":"510","朵莉亚":"511","王者召唤":"512","王者开大":"513","王者连招":"514","王者再战":"515","太赞了·新":"447","撇嘴·新":"450","色·新":"451","微笑·新":"452","发呆·新":"453","得意·新":"454","害羞·新":"455","闭嘴·新":"456","睡·新":"457","朵莉亚·新":"524"};
                        const QQ_FACE_BY_CP = {"128578":"14","128533":"1","128525":"u1f60d","128528":"3","128527":"u1f60f","128546":"5","128522":"u1f60a","129296":"7","128564":"8","128557":"u1f62d","128517":"10","128544":"11","128539":"12","128513":"u1f601","128558":"0","128542":"15","128526":"16","128560":"u1f630","128555":"18","129314":"19","129325":"20","129402":"21","128580":"22","128548":"23","129316":"24","129393":"25","128561":"u1f631","128531":"u1f613","128516":"u1f604","128524":"u1f60c","128170":"u1f4aa","129324":"31","10067":"32","129323":"33","128565":"34","128074":"u1f44a","128075":"39","128549":"97","128079":"u1f44f","128520":"101","128536":"u1f618","128552":"110","128298":"112","127817":"u1f349","127936":"114","9749":"u2615","128055":"u1f437","127801":"u1f339","10084":"66","128148":"67","127874":"53","128163":"u1f4a3","128169":"u1f4a9","127769":"75","9728":"u2600","129303":"49","129309":"78","9996":"79","128591":"u1f64f","9994":"120","128076":"u1f44c","128131":"125","128128":"37","129344":"64","127881":"u1f389","127878":"333","9786":"u263a","10024":"u2728","10068":"u2754","127822":"u1f34e","127827":"u1f353","127836":"u1f35c","127838":"u1f35e","127847":"u1f367","127866":"u1f37a","127867":"u1f37b","127978":"u1f3ea","128014":"u1f40e","128020":"u1f414","128027":"u1f41b","128046":"u1f42e","128051":"u1f433","128053":"u1f435","128054":"u1f436","128056":"u1f438","128064":"u1f440","128070":"u1f446","128077":"u1f44d","128078":"u1f44e","128098":"u1f462","128102":"u1f466","128103":"u1f467","128123":"u1f47b","128137":"u1f489","128147":"u1f493","128157":"u1f49d","128164":"u1f4a4","128166":"u1f4a6","128168":"u1f4a8","128235":"u1f4eb","128293":"u1f525","128299":"u1f52b","128514":"u1f602","128530":"u1f612","128532":"u1f614","128538":"u1f61a","128540":"u1f61c","128541":"u1f61d","128563":"u1f633","128684":"u1f6ac"};
                        const QQ_FACE_SHORTCODES = {"smile":"14","grin":"13","joy":"5","laughing":"28","blush":"6","heart_eyes":"2","sad":"15","cry":"9","angry":"11","sunglasses":"16","sweat_smile":"10","relieved":"29","sleepy":"25","hugs":"49","thumbsup":"76","+1":"76","thumbsdown":"77","-1":"77","clap":"99","ok_hand":"124","wave":"39","pray":"78","heart":"66","broken_heart":"67","tada":"320","check":"78","question":"32","coffee":"60","cake":"53","sun":"74","moon":"75","rainbow":"369","rose":"63","100":"76","poop":"59","skull":"37","ghost":"187","sob":"9","joy_cat":"13","smirk":"101","imp":"12","cowboy":"16","kissing":"360","starching":"29","dizzy":"34","exploding_head":"18","face_with_monocle":"23","shushing_face":"33","handshake":"78","ok":"124","v":"79","fist":"120","heartpulse":"472","two_hearts":"66","sunflower":"74","tropical_drink":"60","tea":"60","watermelon":"89","basketball":"114","game_die":"358","knife":"56","speak_no_evil":"7","see_no_evil":"7","hear_no_evil":"7"};
                        const QQ_FACE_ID_SET = {"0":1,"1":1,"10":1,"100":1,"101":1,"102":1,"103":1,"104":1,"105":1,"106":1,"107":1,"108":1,"109":1,"11":1,"110":1,"111":1,"112":1,"114":1,"116":1,"118":1,"119":1,"12":1,"120":1,"121":1,"123":1,"124":1,"125":1,"129":1,"13":1,"137":1,"14":1,"144":1,"146":1,"147":1,"148":1,"15":1,"16":1,"169":1,"171":1,"172":1,"173":1,"174":1,"175":1,"176":1,"177":1,"178":1,"179":1,"18":1,"181":1,"182":1,"183":1,"185":1,"187":1,"19":1,"2":1,"20":1,"201":1,"21":1,"212":1,"22":1,"23":1,"24":1,"25":1,"26":1,"262":1,"263":1,"264":1,"265":1,"266":1,"267":1,"268":1,"269":1,"27":1,"270":1,"271":1,"272":1,"273":1,"277":1,"28":1,"281":1,"282":1,"283":1,"284":1,"285":1,"286":1,"287":1,"289":1,"29":1,"293":1,"294":1,"295":1,"297":1,"298":1,"299":1,"3":1,"30":1,"300":1,"302":1,"303":1,"305":1,"306":1,"307":1,"31":1,"311":1,"312":1,"314":1,"317":1,"318":1,"319":1,"32":1,"320":1,"323":1,"324":1,"325":1,"326":1,"33":1,"332":1,"333":1,"334":1,"336":1,"337":1,"338":1,"339":1,"34":1,"341":1,"342":1,"343":1,"344":1,"345":1,"346":1,"347":1,"349":1,"35":1,"350":1,"351":1,"352":1,"353":1,"354":1,"355":1,"356":1,"357":1,"358":1,"359":1,"36":1,"360":1,"361":1,"362":1,"363":1,"364":1,"365":1,"366":1,"367":1,"368":1,"369":1,"37":1,"370":1,"371":1,"372":1,"373":1,"374":1,"375":1,"376":1,"377":1,"378":1,"379":1,"38":1,"380":1,"381":1,"382":1,"383":1,"384":1,"385":1,"386":1,"387":1,"388":1,"389":1,"39":1,"390":1,"391":1,"392":1,"393":1,"394":1,"395":1,"396":1,"397":1,"398":1,"399":1,"4":1,"400":1,"401":1,"402":1,"403":1,"404":1,"405":1,"406":1,"407":1,"408":1,"409":1,"41":1,"410":1,"411":1,"412":1,"413":1,"415":1,"416":1,"417":1,"418":1,"419":1,"42":1,"420":1,"421":1,"422":1,"423":1,"424":1,"425":1,"426":1,"427":1,"428":1,"429":1,"43":1,"430":1,"431":1,"432":1,"433":1,"434":1,"435":1,"436":1,"437":1,"438":1,"439":1,"440":1,"441":1,"442":1,"443":1,"444":1,"445":1,"446":1,"447":1,"448":1,"449":1,"450":1,"451":1,"452":1,"453":1,"454":1,"455":1,"456":1,"457":1,"458":1,"459":1,"46":1,"460":1,"461":1,"462":1,"463":1,"464":1,"465":1,"466":1,"467":1,"468":1,"469":1,"470":1,"471":1,"472":1,"473":1,"474":1,"475":1,"476":1,"477":1,"478":1,"479":1,"480":1,"481":1,"482":1,"483":1,"484":1,"485":1,"486":1,"487":1,"488":1,"489":1,"49":1,"490":1,"491":1,"492":1,"493":1,"494":1,"495":1,"496":1,"497":1,"498":1,"499":1,"5":1,"500":1,"501":1,"502":1,"503":1,"504":1,"505":1,"506":1,"507":1,"508":1,"509":1,"510":1,"511":1,"512":1,"513":1,"514":1,"515":1,"524":1,"53":1,"55":1,"56":1,"59":1,"6":1,"60":1,"63":1,"64":1,"66":1,"67":1,"7":1,"74":1,"75":1,"76":1,"77":1,"78":1,"79":1,"8":1,"85":1,"86":1,"89":1,"9":1,"96":1,"97":1,"98":1,"99":1,"u1f339":1,"u1f349":1,"u1f34e":1,"u1f353":1,"u1f35c":1,"u1f35e":1,"u1f367":1,"u1f37a":1,"u1f37b":1,"u1f389":1,"u1f3ea":1,"u1f40e":1,"u1f414":1,"u1f41b":1,"u1f42e":1,"u1f433":1,"u1f435":1,"u1f436":1,"u1f437":1,"u1f438":1,"u1f440":1,"u1f446":1,"u1f44a":1,"u1f44c":1,"u1f44d":1,"u1f44e":1,"u1f44f":1,"u1f462":1,"u1f466":1,"u1f467":1,"u1f47b":1,"u1f489":1,"u1f493":1,"u1f49d":1,"u1f4a3":1,"u1f4a4":1,"u1f4a6":1,"u1f4a8":1,"u1f4a9":1,"u1f4aa":1,"u1f4eb":1,"u1f525":1,"u1f52b":1,"u1f601":1,"u1f602":1,"u1f604":1,"u1f60a":1,"u1f60c":1,"u1f60d":1,"u1f60f":1,"u1f612":1,"u1f613":1,"u1f614":1,"u1f618":1,"u1f61a":1,"u1f61c":1,"u1f61d":1,"u1f62d":1,"u1f630":1,"u1f631":1,"u1f633":1,"u1f64f":1,"u1f6ac":1,"u2600":1,"u2615":1,"u263a":1,"u2728":1,"u2754":1};
                        function qqFaceImgById(id) {
                            const k = String(id || '');
                            return QQ_FACE_ID_SET[k] ? '/common/qqface/' + k + '.png' : '';
                        }
                        function qqFaceImgByName(nm) {
                            let key = String(nm || '').trim().replace(/^\[/, '').replace(/\]$/, '').replace(/^\//, '').trim();
                            const id = QQ_FACE_BY_NAME[key];
                            return id ? qqFaceImgById(id) : '';
                        }
                        function splitQqFaces(text, msgType) {
                            let work = String(text || '').replace(/\n/g, '\u0001');
                            const imgs = [];
                            const pushImg = (p) => { if (p && imgs.length < 12 && imgs.indexOf(p) < 40) imgs.push(p); };
                            if ('sticker' === String(msgType || '') && work.trim()) {
                                const keep = [];
                                const toks = work.trim().split(/\s+/);
                                for (let ti = 0; ti < toks.length; ti++) {
                                    const p = qqFaceImgByName(toks[ti]);
                                    if (p && imgs.length < 12) pushImg(p);
                                    else if (toks[ti]) keep.push(toks[ti]);
                                }
                                work = keep.join(' ');
                            }
                            const rx = /<faceType=(\d+),faceId="([^"]*)"[^>]*>|<face\s*,\s*id=(\d+)\s*\/?>|\[表情[:：]\s*([^\]]{1,24})\]|【表情[:：]\s*([^】]{1,24})】|\[([^\[\]\n]{1,16})\]|:([a-z0-9_+\-]{1,24}):/gi;
                            work = work.replace(rx, function(m, ft, fid, oldId, t1, t2, bname, scode) {
                                let p = '';
                                if (fid) p = qqFaceImgById(fid);
                                else if (oldId) p = qqFaceImgById(oldId);
                                else if (t1 || t2) p = qqFaceImgByName(t1 || t2);
                                else if (bname) p = qqFaceImgByName(bname);
                                else if (scode) p = qqFaceImgById(QQ_FACE_SHORTCODES[String(scode).toLowerCase()]);
                                if (!p || imgs.length >= 12) return m;
                                pushImg(p);
                                return ' ';
                            });
                            let uniClean = '';
                            for (let ci = 0; ci < work.length; ci++) {
                                const c = work.charCodeAt(ci);
                                let cp = c, endIdx = ci;
                                if (c >= 0xd800 && c <= 0xdbff && ci + 1 < work.length) {
                                    const lo = work.charCodeAt(ci + 1);
                                    if (lo >= 0xdc00 && lo <= 0xdfff) {
                                        cp = ((c - 0xd800) << 10) + (lo - 0xdc00) + 0x10000;
                                        endIdx = ci + 1;
                                    }
                                }
                                const fid = QQ_FACE_BY_CP[String(cp)];
                                if (fid && imgs.length < 12) {
                                    pushImg(qqFaceImgById(fid));
                                    uniClean += ' ';
                                } else {
                                    uniClean += work.slice(ci, endIdx + 1);
                                }
                                ci = endIdx;
                            }
                            work = uniClean;
                            work = work.replace(/[ \t]+/g, ' ').replace(/ ?\u0001 ?/g, '\u0001').replace(/^[\s\u0001]+|[\s\u0001]+$/g, '');
                            return { text: work.replace(/\u0001/g, '\n'), imgs: imgs };
                        }
                        const EMOJI_SHORTCODES = {
                            smile: '\u{1f604}', grin: '\u{1f601}', joy: '\u{1f602}', laughing: '\u{1f606}',
                            wink: '\u{1f609}', blush: '\u{1f60a}', heart_eyes: '\u{1f60d}', thinking: '\u{1f914}',
                            sad: '\u{1f622}', cry: '\u{1f62d}', angry: '\u{1f620}', sunglasses: '\u{1f60e}',
                            sweat_smile: '\u{1f605}', yum: '\u{1f60b}', relieved: '\u{1f60c}', sleepy: '\u{1f634}',
                            hugs: '\u{1f917}', thumbsup: '\u{1f44d}', '+1': '\u{1f44d}', thumbsdown: '\u{1f44e}',
                            '-1': '\u{1f44e}', clap: '\u{1f44f}', ok_hand: '\u{1f44c}', wave: '\u{1f44b}',
                            pray: '\u{1f64f}', heart: '\u2764\ufe0f', broken_heart: '\u{1f494}',
                            star: '\u2b50', fire: '\u{1f525}', sparkles: '\u2728', tada: '\u{1f389}',
                            rocket: '\u{1f680}', check: '\u2705', x: '\u274c', warning: '\u26a0\ufe0f',
                            question: '\u2753', coffee: '\u2615', cake: '\u{1f382}', gift: '\u{1f381}',
                            sun: '\u2600\ufe0f', moon: '\u{1f319}', rainbow: '\u{1f308}',
                            dog: '\u{1f436}', cat: '\u{1f431}', pig: '\u{1f437}', frog: '\u{1f438}',
                            rose: '\u{1f339}', '100': '\u{1f4af}', poop: '\u{1f4a9}', clown: '\u{1f921}',
                            skull: '\u{1f480}', ghost: '\u{1f47b}', robot: '\u{1f916}'
                        };
                        function mdEmojiShortcodes(text) {
                            return String(text || '').replace(/:([a-z0-9_+\-]+):/gi, function(m, k) {
                                const v = EMOJI_SHORTCODES[k.toLowerCase()];
                                return v || m;
                            });
                        }
                        function mdSplitInline(text, base) {
                            const rx = /(\*\*[^*\n]+\*\*|~~[^~\n]+~~|==[^=\n]+==|`[^`\n]+`)/g;
                            const out = [];
                            let pos = 0;
                            let hit;
                            const push = (t, style)=>{
                                if (t) out.push(Object.assign({}, base, style || {}, { text: t }));
                            };
                            while ((hit = rx.exec(text)) !== null) {
                                if (hit.index > pos) push(text.slice(pos, hit.index), {});
                                const tok = hit[0];
                                if (0 === tok.indexOf('**')) push(tok.slice(2, -2), { bold: true });
                                else if (0 === tok.indexOf('~~')) push(tok.slice(2, -2), { strike: true });
                                else if (0 === tok.indexOf('==')) push(tok.slice(2, -2), { mark: true });
                                else push(tok.slice(1, -1), { code: true });
                                pos = hit.index + tok.length;
                            }
                            if (pos < text.length) push(text.slice(pos), {});
                            if (!out.length) out.push(Object.assign({}, base, { text: text }));
                            return out;
                        }
                        function mdParseSegments(display, atList) {
                            // 1) @ 分段：@自己 红字、@别人 蓝字（点蓝字打开资料）
                            let baseSegs = [];
                            if (display && display.indexOf('@') >= 0) {
                                const atMap = [];
                                const rawAt = Array.isArray(atList) ? atList : [];
                                for (let ai = 0; ai < rawAt.length && atMap.length < 12; ai++) {
                                    const a = rawAt[ai] || {};
                                    const nm = String(a.name || '').replace(/^@/, '');
                                    if (nm) atMap.push({ name: nm, openid: String(a.openid || ''), isMe: !!a.isMe, raw: String(a.raw || ('@' + nm)) });
                                }
                                if (!atMap.length) {
                                    const rx = /@([^\s@<，。！？、；：,.!?:;【】（）()\[\]"'“”‘’~～]+)/g;
                                    let h;
                                    while ((h = rx.exec(display)) !== null && atMap.length < 12) {
                                        const nm = h[1].replace(/[!！?？。.,，;；:：]+$/, '');
                                        if (!nm || nm.length > 24) continue;
                                        atMap.push({ name: nm, openid: '', isMe: /^(全体成员|everyone|all|所有人)$/i.test(nm), raw: '@' + nm });
                                    }
                                }
                                let pos = 0;
                                for (let ai = 0; ai < atMap.length; ai++) {
                                    const a = atMap[ai];
                                    const token = a.raw || ('@' + a.name);
                                    const at = display.indexOf(token, pos);
                                    if (at < 0) continue;
                                    if (at > pos) baseSegs.push({ text: display.slice(pos, at), color: '' });
                                    baseSegs.push({
                                        text: '@' + a.name,
                                        color: a.isMe ? '#ff4d4f' : '#4a9eff',
                                        isAt: true,
                                        name: a.name,
                                        openid: a.openid,
                                        isMe: a.isMe
                                    });
                                    pos = at + token.length;
                                }
                                if (pos > 0 && pos < display.length) baseSegs.push({ text: display.slice(pos), color: '' });
                                else if (pos > 0) baseSegs = [];
                            }
                            if (!baseSegs.length) baseSegs = [{ text: display || '', color: '' }];
                            // 2) 逐段做 Markdown / emoji 短代码 / 列表 / 标题解析
                            const out = [];
                            for (let si = 0; si < baseSegs.length; si++) {
                                const seg = baseSegs[si];
                                const t = mdEmojiShortcodes(seg.text || '');
                                const lines = t.split('\n');
                                for (let li = 0; li < lines.length; li++) {
                                    let line = lines[li];
                                    let lineStyle = {};
                                    const ul = line.match(/^(\s*)[-*+]\s+(.*)$/);
                                    const ol = line.match(/^(\s*)(\d+)[.)]\s+(.*)$/);
                                    const hd = line.match(/^(#{1,4})\s+(.*)$/);
                                    if (ul) line = ul[1] + '\u2022 ' + ul[2];
                                    else if (ol) line = ol[1] + ol[2] + '. ' + ol[3];
                                    else if (hd) { line = hd[2]; lineStyle = { bold: true }; }
                                    const parts = mdSplitInline(line, Object.assign({}, seg, lineStyle));
                                    if (li > 0 && parts.length) parts[0].text = '\n' + parts[0].text;
                                    for (let pi = 0; pi < parts.length; pi++) out.push(parts[pi]);
                                }
                            }
                            return out;
                        }
                        var _default = exports.default = {
                            protected: {
                                id: '',
                                title: '',
                                scope: ''
                            },
                            private: {
                                cid: '',
                                ctitle: '聊天',
                                cscope: 'c2c',
                                subTitle: '',
                                messages: [],
                                lastSeq: 0,
                                loading: true,
                                empty: false,
                                emptyText: '暂无消息',
                                dbg: 'init',
                                scrollTop: 0,
                                vh: 480,
                                listH: 352,
                                followBottom: true,
                                draft: '',
                                replyId: '',
                                replySender: '',
                                replyPreview: '',
                                clarityPx: 240,
                                replyFilename: '',
                                replyMsgType: '',
                                replyDetailOpen: false,
                                replyDetailTitle: '引用详情',
                                replyDetailSender: '',
                                replyDetailText: '',
                                replyDetailMeta: '',
                                replyDetailItem: null,
                                menuOpen: false,
                                menuData: null,
                                menuTitle: '',
                                menuCanRecall: false,
                                menuCanRecallEdit: false,
                                menuHasReply: false,
                                hlId: '',
                                menuHasReply: false,
                                hlId: '',
                                menuCanResend: false,
                                menuCanAt: false,
                                menuHasImage: false,
                                menuHasForward: false,
                                mergeOpen: false,
                                mergeItems: [],
                                mergeTargetId: '',
                                forwardOpen: false,
                                forwardTitle: '',
                                forwardItems: [],
                                forwardSource: '',
                                forwardStack: [],
                                transOpen: false,
                                transText: '',
                                transResult: '',
                                transBusy: false,
                                summaryOpen: false,
                                summaryText: '',
                                summaryBusy: false,
                                repeatCountText: '',
                                copyOpen: false,
                                copyTitle: '部分复制',
                                copyPieces: [],
                                copySelected: [],
                                copyBuf: '',
                                multiRepeatText: '',
                                multiRepeatRound: 1,
                                aiReplyOpen: false,
                                aiReplyText: '',
                                aiReplyBusy: false,
                                aiReplyMid: '',
                                ctxCountText: '',
                                menuCanRepeat: false,
                                menuSenderName: '',
                                phrases: [],
                                phraseOpen: false,
                                phraseUse: {},
                                phraseRecent: [],
                                phraseMulti: false,
                                phraseSel: [],
                                phraseEdit: '',
                                drafts: {},
                                favImgs: [],
                                favOpen: false,
                                favMulti: false,
                                favSel: [],
                                imgUse: {},
                                imgRecent: [],
                                multiMode: false,
                                multiSel: [],
                                shareOpen: false,
                                shareConvList: [],
                                shareTargetId: '',
                                shareText: '',
                                shareWithName: true,
                                shareAllRange: true,
                                timer: null,
                                busy: false,
                                polling: false,
                                lpMode: 'long',
                                lastInitAt: 0,
                                sending: false,
                                ready: false,
                                active: false,
                                offline: false,
                                atOpenid: '',
                                atAll: false,
                                atName: '',
                                emojiOpen: false,
                                emojiBottom: 72,
                                emojiPage: 0,
                                emojiPageLabel: '1/17',
                                activeEmojiRows: [],
                                emojiRows: [
                                    [
                                        {
                                            c: '[微笑]',
                                            i: '/common/emoji/1f642.png'
                                        },
                                        {
                                            c: '[撇嘴]',
                                            i: '/common/emoji/1f615.png'
                                        },
                                        {
                                            c: '[色]',
                                            i: '/common/emoji/1f60d.png'
                                        },
                                        {
                                            c: '[发呆]',
                                            i: '/common/emoji/1f610.png'
                                        },
                                        {
                                            c: '[得意]',
                                            i: '/common/emoji/1f60f.png'
                                        },
                                        {
                                            c: '[流泪]',
                                            i: '/common/emoji/1f622.png'
                                        }
                                    ],
                                    [
                                        {
                                            c: '[害羞]',
                                            i: '/common/emoji/1f60a.png'
                                        },
                                        {
                                            c: '[闭嘴]',
                                            i: '/common/emoji/1f910.png'
                                        },
                                        {
                                            c: '[睡]',
                                            i: '/common/emoji/1f634.png'
                                        },
                                        {
                                            c: '[大哭]',
                                            i: '/common/emoji/1f62d.png'
                                        },
                                        {
                                            c: '[尴尬]',
                                            i: '/common/emoji/1f605.png'
                                        },
                                        {
                                            c: '[发怒]',
                                            i: '/common/emoji/1f620.png'
                                        }
                                    ],
                                    [
                                        {
                                            c: '[调皮]',
                                            i: '/common/emoji/1f61b.png'
                                        },
                                        {
                                            c: '[呲牙]',
                                            i: '/common/emoji/1f601.png'
                                        },
                                        {
                                            c: '[惊讶]',
                                            i: '/common/emoji/1f62e.png'
                                        },
                                        {
                                            c: '[难过]',
                                            i: '/common/emoji/1f61e.png'
                                        },
                                        {
                                            c: '[酷]',
                                            i: '/common/emoji/1f60e.png'
                                        },
                                        {
                                            c: '[冷汗]',
                                            i: '/common/emoji/1f630.png'
                                        }
                                    ],
                                    [
                                        {
                                            c: '[抓狂]',
                                            i: '/common/emoji/1f62b.png'
                                        },
                                        {
                                            c: '[吐]',
                                            i: '/common/emoji/1f922.png'
                                        },
                                        {
                                            c: '[偷笑]',
                                            i: '/common/emoji/1f92d.png'
                                        },
                                        {
                                            c: '[可爱]',
                                            i: '/common/emoji/1f97a.png'
                                        },
                                        {
                                            c: '[白眼]',
                                            i: '/common/emoji/1f644.png'
                                        },
                                        {
                                            c: '[傲慢]',
                                            i: '/common/emoji/1f624.png'
                                        }
                                    ]
                                ],
                                emojiPages: [
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[微笑]",
                                                                                                                                                "i": "/common/qqface/14.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[撇嘴]",
                                                                                                                                                "i": "/common/qqface/1.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[色]",
                                                                                                                                                "i": "/common/qqface/2.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[发呆]",
                                                                                                                                                "i": "/common/qqface/3.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[得意]",
                                                                                                                                                "i": "/common/qqface/4.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[流泪]",
                                                                                                                                                "i": "/common/qqface/5.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[害羞]",
                                                                                                                                                "i": "/common/qqface/6.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[闭嘴]",
                                                                                                                                                "i": "/common/qqface/7.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[睡]",
                                                                                                                                                "i": "/common/qqface/8.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[大哭]",
                                                                                                                                                "i": "/common/qqface/9.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[尴尬]",
                                                                                                                                                "i": "/common/qqface/10.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[发怒]",
                                                                                                                                                "i": "/common/qqface/11.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[调皮]",
                                                                                                                                                "i": "/common/qqface/12.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[呲牙]",
                                                                                                                                                "i": "/common/qqface/13.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[惊讶]",
                                                                                                                                                "i": "/common/qqface/0.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[难过]",
                                                                                                                                                "i": "/common/qqface/15.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[酷]",
                                                                                                                                                "i": "/common/qqface/16.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[抓狂]",
                                                                                                                                                "i": "/common/qqface/18.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[吐]",
                                                                                                                                                "i": "/common/qqface/19.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[偷笑]",
                                                                                                                                                "i": "/common/qqface/20.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[可爱]",
                                                                                                                                                "i": "/common/qqface/21.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[白眼]",
                                                                                                                                                "i": "/common/qqface/22.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[傲慢]",
                                                                                                                                                "i": "/common/qqface/23.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[困]",
                                                                                                                                                "i": "/common/qqface/25.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[惊恐]",
                                                                                                                                                "i": "/common/qqface/26.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[流汗]",
                                                                                                                                                "i": "/common/qqface/27.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[憨笑]",
                                                                                                                                                "i": "/common/qqface/28.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[悠闲]",
                                                                                                                                                "i": "/common/qqface/29.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[奋斗]",
                                                                                                                                                "i": "/common/qqface/30.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[咒骂]",
                                                                                                                                                "i": "/common/qqface/31.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[疑问]",
                                                                                                                                                "i": "/common/qqface/32.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[嘘]",
                                                                                                                                                "i": "/common/qqface/33.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[晕]",
                                                                                                                                                "i": "/common/qqface/34.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[敲打]",
                                                                                                                                                "i": "/common/qqface/38.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[再见]",
                                                                                                                                                "i": "/common/qqface/39.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[擦汗]",
                                                                                                                                                "i": "/common/qqface/97.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[鼓掌]",
                                                                                                                                                "i": "/common/qqface/99.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[坏笑]",
                                                                                                                                                "i": "/common/qqface/101.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[大怨种]",
                                                                                                                                                "i": "/common/qqface/344.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[赞]",
                                                                                                                                                "i": "/common/qqface/76.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[握手]",
                                                                                                                                                "i": "/common/qqface/78.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[胜利]",
                                                                                                                                                "i": "/common/qqface/79.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[猪头]",
                                                                                                                                                "i": "/common/qqface/46.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[玫瑰]",
                                                                                                                                                "i": "/common/qqface/63.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[咖啡]",
                                                                                                                                                "i": "/common/qqface/60.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[蛋糕]",
                                                                                                                                                "i": "/common/qqface/53.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[便便]",
                                                                                                                                                "i": "/common/qqface/59.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[骷髅]",
                                                                                                                                                "i": "/common/qqface/37.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[饥饿]",
                                                                                                                                                "i": "/common/qqface/24.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[折磨]",
                                                                                                                                                "i": "/common/qqface/35.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[衰]",
                                                                                                                                                "i": "/common/qqface/36.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[发抖]",
                                                                                                                                                "i": "/common/qqface/41.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[爱情]",
                                                                                                                                                "i": "/common/qqface/42.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[跳跳]",
                                                                                                                                                "i": "/common/qqface/43.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[拥抱]",
                                                                                                                                                "i": "/common/qqface/49.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[炸弹]",
                                                                                                                                                "i": "/common/qqface/55.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[刀]",
                                                                                                                                                "i": "/common/qqface/56.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[凋谢]",
                                                                                                                                                "i": "/common/qqface/64.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[爱心]",
                                                                                                                                                "i": "/common/qqface/66.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[心碎]",
                                                                                                                                                "i": "/common/qqface/67.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[太阳]",
                                                                                                                                                "i": "/common/qqface/74.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[月亮]",
                                                                                                                                                "i": "/common/qqface/75.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[踩]",
                                                                                                                                                "i": "/common/qqface/77.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[飞吻]",
                                                                                                                                                "i": "/common/qqface/85.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[怄火]",
                                                                                                                                                "i": "/common/qqface/86.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[西瓜]",
                                                                                                                                                "i": "/common/qqface/89.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[冷汗]",
                                                                                                                                                "i": "/common/qqface/96.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[抠鼻]",
                                                                                                                                                "i": "/common/qqface/98.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[糗大了]",
                                                                                                                                                "i": "/common/qqface/100.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[左哼哼]",
                                                                                                                                                "i": "/common/qqface/102.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[右哼哼]",
                                                                                                                                                "i": "/common/qqface/103.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[哈欠]",
                                                                                                                                                "i": "/common/qqface/104.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[鄙视]",
                                                                                                                                                "i": "/common/qqface/105.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[委屈]",
                                                                                                                                                "i": "/common/qqface/106.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[快哭了]",
                                                                                                                                                "i": "/common/qqface/107.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[阴险]",
                                                                                                                                                "i": "/common/qqface/108.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[左亲亲]",
                                                                                                                                                "i": "/common/qqface/109.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[吓]",
                                                                                                                                                "i": "/common/qqface/110.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[可怜]",
                                                                                                                                                "i": "/common/qqface/111.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[菜刀]",
                                                                                                                                                "i": "/common/qqface/112.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[篮球]",
                                                                                                                                                "i": "/common/qqface/114.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[示爱]",
                                                                                                                                                "i": "/common/qqface/116.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[抱拳]",
                                                                                                                                                "i": "/common/qqface/118.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[勾引]",
                                                                                                                                                "i": "/common/qqface/119.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[拳头]",
                                                                                                                                                "i": "/common/qqface/120.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[差劲]",
                                                                                                                                                "i": "/common/qqface/121.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[NO]",
                                                                                                                                                "i": "/common/qqface/123.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[OK]",
                                                                                                                                                "i": "/common/qqface/124.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[转圈]",
                                                                                                                                                "i": "/common/qqface/125.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[挥手]",
                                                                                                                                                "i": "/common/qqface/129.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[鞭炮]",
                                                                                                                                                "i": "/common/qqface/137.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[喝彩]",
                                                                                                                                                "i": "/common/qqface/144.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[爆筋]",
                                                                                                                                                "i": "/common/qqface/146.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[棒棒糖]",
                                                                                                                                                "i": "/common/qqface/147.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[喝奶]",
                                                                                                                                                "i": "/common/qqface/148.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[手枪]",
                                                                                                                                                "i": "/common/qqface/169.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[茶]",
                                                                                                                                                "i": "/common/qqface/171.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[眨眼睛]",
                                                                                                                                                "i": "/common/qqface/172.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[泪奔]",
                                                                                                                                                "i": "/common/qqface/173.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[无奈]",
                                                                                                                                                "i": "/common/qqface/174.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[卖萌]",
                                                                                                                                                "i": "/common/qqface/175.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[小纠结]",
                                                                                                                                                "i": "/common/qqface/176.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[喷血]",
                                                                                                                                                "i": "/common/qqface/177.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[斜眼笑]",
                                                                                                                                                "i": "/common/qqface/178.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[doge]",
                                                                                                                                                "i": "/common/qqface/179.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[戳一戳]",
                                                                                                                                                "i": "/common/qqface/181.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[笑哭]",
                                                                                                                                                "i": "/common/qqface/182.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[我最美]",
                                                                                                                                                "i": "/common/qqface/183.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[羊驼]",
                                                                                                                                                "i": "/common/qqface/185.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[幽灵]",
                                                                                                                                                "i": "/common/qqface/187.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[点赞]",
                                                                                                                                                "i": "/common/qqface/201.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[托腮]",
                                                                                                                                                "i": "/common/qqface/212.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[脑阔疼]",
                                                                                                                                                "i": "/common/qqface/262.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[沧桑]",
                                                                                                                                                "i": "/common/qqface/263.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[捂脸]",
                                                                                                                                                "i": "/common/qqface/264.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[辣眼睛]",
                                                                                                                                                "i": "/common/qqface/265.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[哦哟]",
                                                                                                                                                "i": "/common/qqface/266.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[头秃]",
                                                                                                                                                "i": "/common/qqface/267.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[问号脸]",
                                                                                                                                                "i": "/common/qqface/268.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[暗中观察]",
                                                                                                                                                "i": "/common/qqface/269.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[emm]",
                                                                                                                                                "i": "/common/qqface/270.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[吃瓜]",
                                                                                                                                                "i": "/common/qqface/271.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[呵呵哒]",
                                                                                                                                                "i": "/common/qqface/272.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[我酸了]",
                                                                                                                                                "i": "/common/qqface/273.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[汪汪]",
                                                                                                                                                "i": "/common/qqface/277.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[无眼笑]",
                                                                                                                                                "i": "/common/qqface/281.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[敬礼]",
                                                                                                                                                "i": "/common/qqface/282.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[狂笑]",
                                                                                                                                                "i": "/common/qqface/283.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[面无表情]",
                                                                                                                                                "i": "/common/qqface/284.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[摸鱼]",
                                                                                                                                                "i": "/common/qqface/285.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[魔鬼笑]",
                                                                                                                                                "i": "/common/qqface/286.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[哦]",
                                                                                                                                                "i": "/common/qqface/287.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[睁眼]",
                                                                                                                                                "i": "/common/qqface/289.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[摸锦鲤]",
                                                                                                                                                "i": "/common/qqface/293.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[期待]",
                                                                                                                                                "i": "/common/qqface/294.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[拿到红包]",
                                                                                                                                                "i": "/common/qqface/295.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[拜谢]",
                                                                                                                                                "i": "/common/qqface/297.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[元宝]",
                                                                                                                                                "i": "/common/qqface/298.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[牛啊]",
                                                                                                                                                "i": "/common/qqface/299.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[胖三斤]",
                                                                                                                                                "i": "/common/qqface/300.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[左拜年]",
                                                                                                                                                "i": "/common/qqface/302.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[右拜年]",
                                                                                                                                                "i": "/common/qqface/303.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[右亲亲]",
                                                                                                                                                "i": "/common/qqface/305.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[牛气冲天]",
                                                                                                                                                "i": "/common/qqface/306.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[喵喵]",
                                                                                                                                                "i": "/common/qqface/307.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[打call]",
                                                                                                                                                "i": "/common/qqface/311.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[变形]",
                                                                                                                                                "i": "/common/qqface/312.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[仔细分析]",
                                                                                                                                                "i": "/common/qqface/314.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[菜汪]",
                                                                                                                                                "i": "/common/qqface/317.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[崇拜]",
                                                                                                                                                "i": "/common/qqface/318.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[比心]",
                                                                                                                                                "i": "/common/qqface/319.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[庆祝]",
                                                                                                                                                "i": "/common/qqface/320.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[嫌弃]",
                                                                                                                                                "i": "/common/qqface/323.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[吃糖]",
                                                                                                                                                "i": "/common/qqface/324.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[惊吓]",
                                                                                                                                                "i": "/common/qqface/325.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[生气]",
                                                                                                                                                "i": "/common/qqface/326.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[举牌牌]",
                                                                                                                                                "i": "/common/qqface/332.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[烟花]",
                                                                                                                                                "i": "/common/qqface/333.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[虎虎生威]",
                                                                                                                                                "i": "/common/qqface/334.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[豹富]",
                                                                                                                                                "i": "/common/qqface/336.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[花朵脸]",
                                                                                                                                                "i": "/common/qqface/337.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[我想开了]",
                                                                                                                                                "i": "/common/qqface/338.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[舔屏]",
                                                                                                                                                "i": "/common/qqface/339.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[打招呼]",
                                                                                                                                                "i": "/common/qqface/341.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[酸Q]",
                                                                                                                                                "i": "/common/qqface/342.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[我方了]",
                                                                                                                                                "i": "/common/qqface/343.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[红包多多]",
                                                                                                                                                "i": "/common/qqface/345.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[你真棒棒]",
                                                                                                                                                "i": "/common/qqface/346.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[大展宏兔]",
                                                                                                                                                "i": "/common/qqface/347.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[坚强]",
                                                                                                                                                "i": "/common/qqface/349.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[贴贴]",
                                                                                                                                                "i": "/common/qqface/350.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[敲敲]",
                                                                                                                                                "i": "/common/qqface/351.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[咦]",
                                                                                                                                                "i": "/common/qqface/352.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[拜托]",
                                                                                                                                                "i": "/common/qqface/353.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[尊嘟假嘟]",
                                                                                                                                                "i": "/common/qqface/354.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[耶]",
                                                                                                                                                "i": "/common/qqface/355.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[666]",
                                                                                                                                                "i": "/common/qqface/356.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[裂开]",
                                                                                                                                                "i": "/common/qqface/357.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[骰子]",
                                                                                                                                                "i": "/common/qqface/358.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[包剪锤]",
                                                                                                                                                "i": "/common/qqface/359.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[亲亲]",
                                                                                                                                                "i": "/common/qqface/360.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[狗狗笑哭]",
                                                                                                                                                "i": "/common/qqface/361.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[好兄弟]",
                                                                                                                                                "i": "/common/qqface/362.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[狗狗可怜]",
                                                                                                                                                "i": "/common/qqface/363.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[超级赞]",
                                                                                                                                                "i": "/common/qqface/364.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[狗狗生气]",
                                                                                                                                                "i": "/common/qqface/365.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[芒狗]",
                                                                                                                                                "i": "/common/qqface/366.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[狗狗疑问]",
                                                                                                                                                "i": "/common/qqface/367.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[奥特笑哭]",
                                                                                                                                                "i": "/common/qqface/368.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[彩虹]",
                                                                                                                                                "i": "/common/qqface/369.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[祝贺]",
                                                                                                                                                "i": "/common/qqface/370.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[冒泡]",
                                                                                                                                                "i": "/common/qqface/371.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[气呼呼]",
                                                                                                                                                "i": "/common/qqface/372.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[忙]",
                                                                                                                                                "i": "/common/qqface/373.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[波波流泪]",
                                                                                                                                                "i": "/common/qqface/374.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[超级鼓掌]",
                                                                                                                                                "i": "/common/qqface/375.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[跺脚]",
                                                                                                                                                "i": "/common/qqface/376.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[嗨]",
                                                                                                                                                "i": "/common/qqface/377.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[企鹅笑哭]",
                                                                                                                                                "i": "/common/qqface/378.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[企鹅流泪]",
                                                                                                                                                "i": "/common/qqface/379.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[真棒]",
                                                                                                                                                "i": "/common/qqface/380.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[路过]",
                                                                                                                                                "i": "/common/qqface/381.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[emo]",
                                                                                                                                                "i": "/common/qqface/382.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[企鹅爱心]",
                                                                                                                                                "i": "/common/qqface/383.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[晚安]",
                                                                                                                                                "i": "/common/qqface/384.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[太气了]",
                                                                                                                                                "i": "/common/qqface/385.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[呜呜呜]",
                                                                                                                                                "i": "/common/qqface/386.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[太好笑]",
                                                                                                                                                "i": "/common/qqface/387.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[太头疼]",
                                                                                                                                                "i": "/common/qqface/388.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[太赞了]",
                                                                                                                                                "i": "/common/qqface/389.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[太头秃]",
                                                                                                                                                "i": "/common/qqface/390.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[太沧桑]",
                                                                                                                                                "i": "/common/qqface/391.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[龙年快乐]",
                                                                                                                                                "i": "/common/qqface/392.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[新年中龙]",
                                                                                                                                                "i": "/common/qqface/393.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[新年大龙]",
                                                                                                                                                "i": "/common/qqface/394.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[略略略]",
                                                                                                                                                "i": "/common/qqface/395.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[狼狗]",
                                                                                                                                                "i": "/common/qqface/396.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[抛媚眼]",
                                                                                                                                                "i": "/common/qqface/397.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[超级ok]",
                                                                                                                                                "i": "/common/qqface/398.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[tui]",
                                                                                                                                                "i": "/common/qqface/399.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[快乐]",
                                                                                                                                                "i": "/common/qqface/400.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[超级转圈]",
                                                                                                                                                "i": "/common/qqface/401.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[别说话]",
                                                                                                                                                "i": "/common/qqface/402.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[出去玩]",
                                                                                                                                                "i": "/common/qqface/403.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[闪亮登场]",
                                                                                                                                                "i": "/common/qqface/404.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[好运来]",
                                                                                                                                                "i": "/common/qqface/405.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[姐是女王]",
                                                                                                                                                "i": "/common/qqface/406.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[我听听]",
                                                                                                                                                "i": "/common/qqface/407.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[臭美]",
                                                                                                                                                "i": "/common/qqface/408.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[送你花花]",
                                                                                                                                                "i": "/common/qqface/409.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[么么哒]",
                                                                                                                                                "i": "/common/qqface/410.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[一起嗨]",
                                                                                                                                                "i": "/common/qqface/411.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[开心]",
                                                                                                                                                "i": "/common/qqface/412.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[摇起来]",
                                                                                                                                                "i": "/common/qqface/413.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[划龙舟]",
                                                                                                                                                "i": "/common/qqface/415.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[中龙舟]",
                                                                                                                                                "i": "/common/qqface/416.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[大龙舟]",
                                                                                                                                                "i": "/common/qqface/417.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[填罐罐]",
                                                                                                                                                "i": "/common/qqface/418.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[火车]",
                                                                                                                                                "i": "/common/qqface/419.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[中火车]",
                                                                                                                                                "i": "/common/qqface/420.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[大火车]",
                                                                                                                                                "i": "/common/qqface/421.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[粽于等到你]",
                                                                                                                                                "i": "/common/qqface/422.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[复兴号]",
                                                                                                                                                "i": "/common/qqface/423.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[续标识]",
                                                                                                                                                "i": "/common/qqface/424.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[求放过]",
                                                                                                                                                "i": "/common/qqface/425.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[玩火]",
                                                                                                                                                "i": "/common/qqface/426.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[偷感]",
                                                                                                                                                "i": "/common/qqface/427.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[收到]",
                                                                                                                                                "i": "/common/qqface/428.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[蛇年快乐]",
                                                                                                                                                "i": "/common/qqface/429.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[蛇身]",
                                                                                                                                                "i": "/common/qqface/430.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[蛇尾]",
                                                                                                                                                "i": "/common/qqface/431.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[灵蛇献瑞]",
                                                                                                                                                "i": "/common/qqface/432.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[大鸽]",
                                                                                                                                                "i": "/common/qqface/433.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[鸽来了]",
                                                                                                                                                "i": "/common/qqface/434.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[关我鸟事]",
                                                                                                                                                "i": "/common/qqface/435.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[跟鸽走]",
                                                                                                                                                "i": "/common/qqface/436.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[鸽鸽生气]",
                                                                                                                                                "i": "/common/qqface/437.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[可靠]",
                                                                                                                                                "i": "/common/qqface/438.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[鸽瞅瞅]",
                                                                                                                                                "i": "/common/qqface/439.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[鸽喜欢]",
                                                                                                                                                "i": "/common/qqface/440.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[相信鸽]",
                                                                                                                                                "i": "/common/qqface/441.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[鸽王]",
                                                                                                                                                "i": "/common/qqface/442.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[戳一下]",
                                                                                                                                                "i": "/common/qqface/443.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[超级6]",
                                                                                                                                                "i": "/common/qqface/444.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[比个心]",
                                                                                                                                                "i": "/common/qqface/445.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[超级心碎]",
                                                                                                                                                "i": "/common/qqface/446.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[太赞了·新]",
                                                                                                                                                "i": "/common/qqface/447.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[放大招]",
                                                                                                                                                "i": "/common/qqface/448.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[+1]",
                                                                                                                                                "i": "/common/qqface/449.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[撇嘴·新]",
                                                                                                                                                "i": "/common/qqface/450.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[色·新]",
                                                                                                                                                "i": "/common/qqface/451.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[微笑·新]",
                                                                                                                                                "i": "/common/qqface/452.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[发呆·新]",
                                                                                                                                                "i": "/common/qqface/453.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[得意·新]",
                                                                                                                                                "i": "/common/qqface/454.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[害羞·新]",
                                                                                                                                                "i": "/common/qqface/455.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[闭嘴·新]",
                                                                                                                                                "i": "/common/qqface/456.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[睡·新]",
                                                                                                                                                "i": "/common/qqface/457.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[我吗]",
                                                                                                                                                "i": "/common/qqface/458.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[优雅]",
                                                                                                                                                "i": "/common/qqface/459.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[硬撑]",
                                                                                                                                                "i": "/common/qqface/460.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[宕机]",
                                                                                                                                                "i": "/common/qqface/461.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[无语]",
                                                                                                                                                "i": "/common/qqface/462.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[新年快乐]",
                                                                                                                                                "i": "/common/qqface/463.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[马上到]",
                                                                                                                                                "i": "/common/qqface/464.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[拆红包]",
                                                                                                                                                "i": "/common/qqface/465.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[羞羞哒]",
                                                                                                                                                "i": "/common/qqface/466.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[摇花手]",
                                                                                                                                                "i": "/common/qqface/467.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[失眠]",
                                                                                                                                                "i": "/common/qqface/468.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[坚毅]",
                                                                                                                                                "i": "/common/qqface/469.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[马到成功]",
                                                                                                                                                "i": "/common/qqface/470.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[深情]",
                                                                                                                                                "i": "/common/qqface/471.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[心动]",
                                                                                                                                                "i": "/common/qqface/472.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[爱意]",
                                                                                                                                                "i": "/common/qqface/473.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[给你一拳]",
                                                                                                                                                "i": "/common/qqface/474.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[干饭]",
                                                                                                                                                "i": "/common/qqface/475.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[不是吧]",
                                                                                                                                                "i": "/common/qqface/476.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[你懂的]",
                                                                                                                                                "i": "/common/qqface/477.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[对的对的]",
                                                                                                                                                "i": "/common/qqface/478.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[不对不对]",
                                                                                                                                                "i": "/common/qqface/479.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[散味儿]",
                                                                                                                                                "i": "/common/qqface/480.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[学习]",
                                                                                                                                                "i": "/common/qqface/481.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[热化了]",
                                                                                                                                                "i": "/common/qqface/482.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[略]",
                                                                                                                                                "i": "/common/qqface/483.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[比爱心]",
                                                                                                                                                "i": "/common/qqface/484.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[开学啦]",
                                                                                                                                                "i": "/common/qqface/485.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[开学啦2]",
                                                                                                                                                "i": "/common/qqface/486.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[开学啦3]",
                                                                                                                                                "i": "/common/qqface/487.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[开学大吉]",
                                                                                                                                                "i": "/common/qqface/488.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[知识增加]",
                                                                                                                                                "i": "/common/qqface/489.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[能送我吗]",
                                                                                                                                                "i": "/common/qqface/490.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[自信学霸]",
                                                                                                                                                "i": "/common/qqface/491.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[让我细品]",
                                                                                                                                                "i": "/common/qqface/492.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[又是早八]",
                                                                                                                                                "i": "/common/qqface/493.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[举杯邀月]",
                                                                                                                                                "i": "/common/qqface/494.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[兔来]",
                                                                                                                                                "i": "/common/qqface/495.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[阴晴圆缺]",
                                                                                                                                                "i": "/common/qqface/496.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[休假了]",
                                                                                                                                                "i": "/common/qqface/497.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[中!]",
                                                                                                                                                "i": "/common/qqface/498.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[观月C位]",
                                                                                                                                                "i": "/common/qqface/499.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[秋秋赏月]",
                                                                                                                                                "i": "/common/qqface/500.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[秋秋之约]",
                                                                                                                                                "i": "/common/qqface/501.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[秋秋泛舟]",
                                                                                                                                                "i": "/common/qqface/502.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[秋愿达成]",
                                                                                                                                                "i": "/common/qqface/503.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[同你玩]",
                                                                                                                                                "i": "/common/qqface/504.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[送花花]",
                                                                                                                                                "i": "/common/qqface/505.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[捡到宝了]",
                                                                                                                                                "i": "/common/qqface/506.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[被发现了]",
                                                                                                                                                "i": "/common/qqface/507.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[马可波罗]",
                                                                                                                                                "i": "/common/qqface/508.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[李白]",
                                                                                                                                                "i": "/common/qqface/509.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[妲己]",
                                                                                                                                                "i": "/common/qqface/510.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[朵莉亚]",
                                                                                                                                                "i": "/common/qqface/511.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[王者召唤]",
                                                                                                                                                "i": "/common/qqface/512.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[王者开大]",
                                                                                                                                                "i": "/common/qqface/513.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[王者连招]",
                                                                                                                                                "i": "/common/qqface/514.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[王者再战]",
                                                                                                                                                "i": "/common/qqface/515.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[朵莉亚·新]",
                                                                                                                                                "i": "/common/qqface/524.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[晴天]",
                                                                                                                                                "i": "/common/qqface/u2600.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[咖啡]",
                                                                                                                                                "i": "/common/qqface/u2615.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[可爱]",
                                                                                                                                                "i": "/common/qqface/u263a.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[闪光]",
                                                                                                                                                "i": "/common/qqface/u2728.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[问号]",
                                                                                                                                                "i": "/common/qqface/u2754.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[玫瑰]",
                                                                                                                                                "i": "/common/qqface/u1f339.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[西瓜]",
                                                                                                                                                "i": "/common/qqface/u1f349.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[苹果]",
                                                                                                                                                "i": "/common/qqface/u1f34e.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[草莓]",
                                                                                                                                                "i": "/common/qqface/u1f353.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[拉面]",
                                                                                                                                                "i": "/common/qqface/u1f35c.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[面包]",
                                                                                                                                                "i": "/common/qqface/u1f35e.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[刨冰]",
                                                                                                                                                "i": "/common/qqface/u1f367.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[啤酒]",
                                                                                                                                                "i": "/common/qqface/u1f37a.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[干杯]",
                                                                                                                                                "i": "/common/qqface/u1f37b.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[庆祝]",
                                                                                                                                                "i": "/common/qqface/u1f389.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[便利店]",
                                                                                                                                                "i": "/common/qqface/u1f3ea.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[骑马]",
                                                                                                                                                "i": "/common/qqface/u1f40e.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[公鸡]",
                                                                                                                                                "i": "/common/qqface/u1f414.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[虫]",
                                                                                                                                                "i": "/common/qqface/u1f41b.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[牛]",
                                                                                                                                                "i": "/common/qqface/u1f42e.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[鲸鱼]",
                                                                                                                                                "i": "/common/qqface/u1f433.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[猴]",
                                                                                                                                                "i": "/common/qqface/u1f435.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[狗]",
                                                                                                                                                "i": "/common/qqface/u1f436.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[猪]",
                                                                                                                                                "i": "/common/qqface/u1f437.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[青蛙]",
                                                                                                                                                "i": "/common/qqface/u1f438.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[眼睛]",
                                                                                                                                                "i": "/common/qqface/u1f440.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[向上]",
                                                                                                                                                "i": "/common/qqface/u1f446.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[拳头]",
                                                                                                                                                "i": "/common/qqface/u1f44a.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[好的]",
                                                                                                                                                "i": "/common/qqface/u1f44c.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[厉害]",
                                                                                                                                                "i": "/common/qqface/u1f44d.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[鄙视]",
                                                                                                                                                "i": "/common/qqface/u1f44e.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[鼓掌]",
                                                                                                                                                "i": "/common/qqface/u1f44f.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[靴子]",
                                                                                                                                                "i": "/common/qqface/u1f462.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[男孩]",
                                                                                                                                                "i": "/common/qqface/u1f466.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[女孩]",
                                                                                                                                                "i": "/common/qqface/u1f467.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[幽灵]",
                                                                                                                                                "i": "/common/qqface/u1f47b.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[打针]",
                                                                                                                                                "i": "/common/qqface/u1f489.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[爱心]",
                                                                                                                                                "i": "/common/qqface/u1f493.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[礼物]",
                                                                                                                                                "i": "/common/qqface/u1f49d.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[炸弹]",
                                                                                                                                                "i": "/common/qqface/u1f4a3.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[睡觉]",
                                                                                                                                                "i": "/common/qqface/u1f4a4.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[水]",
                                                                                                                                                "i": "/common/qqface/u1f4a6.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[吹气]",
                                                                                                                                                "i": "/common/qqface/u1f4a8.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[便便]",
                                                                                                                                                "i": "/common/qqface/u1f4a9.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[肌肉]",
                                                                                                                                                "i": "/common/qqface/u1f4aa.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[邮箱]",
                                                                                                                                                "i": "/common/qqface/u1f4eb.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[火]",
                                                                                                                                                "i": "/common/qqface/u1f525.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[手枪]",
                                                                                                                                                "i": "/common/qqface/u1f52b.png"
                                                                                                                    }
                                                                                        ]
                                                            ],
                                                            [
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[呲牙]",
                                                                                                                                                "i": "/common/qqface/u1f601.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[激动]",
                                                                                                                                                "i": "/common/qqface/u1f602.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[高兴]",
                                                                                                                                                "i": "/common/qqface/u1f604.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[嘿嘿]",
                                                                                                                                                "i": "/common/qqface/u1f60a.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[羞涩]",
                                                                                                                                                "i": "/common/qqface/u1f60c.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[花痴]",
                                                                                                                                                "i": "/common/qqface/u1f60d.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[哼哼]",
                                                                                                                                                "i": "/common/qqface/u1f60f.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[不屑]",
                                                                                                                                                "i": "/common/qqface/u1f612.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[汗]",
                                                                                                                                                "i": "/common/qqface/u1f613.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[失落]",
                                                                                                                                                "i": "/common/qqface/u1f614.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[飞吻]",
                                                                                                                                                "i": "/common/qqface/u1f618.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[亲亲]",
                                                                                                                                                "i": "/common/qqface/u1f61a.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[淘气]",
                                                                                                                                                "i": "/common/qqface/u1f61c.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[吐舌]",
                                                                                                                                                "i": "/common/qqface/u1f61d.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[大哭]",
                                                                                                                                                "i": "/common/qqface/u1f62d.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[紧张]",
                                                                                                                                                "i": "/common/qqface/u1f630.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[害怕]",
                                                                                                                                                "i": "/common/qqface/u1f631.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[瞪眼]",
                                                                                                                                                "i": "/common/qqface/u1f633.png"
                                                                                                                    }
                                                                                        ],
                                                                                        [
                                                                                                                    {
                                                                                                                                                "c": "[合十]",
                                                                                                                                                "i": "/common/qqface/u1f64f.png"
                                                                                                                    },
                                                                                                                    {
                                                                                                                                                "c": "[吸烟]",
                                                                                                                                                "i": "/common/qqface/u1f6ac.png"
                                                                                                                    }
                                                                                        ]
                                                            ]
                                ]
                            },
                                batchBusy: false,
                                batchConfirmKind: '',
                                batchConfirmOpen: false,
                                entranceUnread: 0,
                                forwardBusy: false,
                                forwardKind: 'merge',
                                forwardMessageIds: [],
                                forwardModeOpen: false,
                                headMenuOpen: false,
                                moreOpen: false,
                                newMsgCount: 0,
                                unreadAnchorId: '',
                                markers: [],
                            applyEntranceUnread () {
                                const n = Number(this.entranceUnread) || 0;
                                this.entranceUnread = 0;
                                if (n <= 0) return;
                                const list = this.messages || [];
                                if (!list.length) {
                                    this.newMsgCount = n;
                                    return;
                                }
                                // 未读为最近 n 条入站消息；第一条未读 = 倒数第 n 条入站消息。
                                let inbound = 0;
                                let idx = -1;
                                let earliest = -1;
                                for (let i = list.length - 1; i >= 0; i--) {
                                    const m = list[i] || {};
                                    if ('out' === m.direction) continue;
                                    if (earliest < 0) earliest = i;
                                    inbound++;
                                    if (inbound >= n) { idx = i; break; }
                                }
                                if (idx < 0) idx = earliest;
                                this.newMsgCount = n;
                                this.unreadAnchorId = idx >= 0 ? String(list[idx].id || '') : '';
                                this.followBottom = false;
                                // 进入会话：历史未读/文件/群公告/@我 生成 ↑ 浮标，指向「上方最前」的那条
                                if (idx >= 0) {
                                    const anchorId = String(list[idx].id || '');
                                    this.upsertMarker('up', 'unread', anchorId, (n > 99 ? '99+' : n) + ' 条新消息 ↑');
                                    this.scanSpecialMarkers(list, 'up', idx, list.length - 1);
                                    try {
                                        const el = this.$element('msgList');
                                        if (el && el.scrollTo) el.scrollTo({ index: idx, behavior: 'instant' });
                                        else if (el && el.scrollBy) el.scrollBy({ top: -99999, behavior: 'instant' });
                                    } catch (e) {}
                                }
                            },

                            markerKind (m) {
                                const msg = m || {};
                                const s = String(msg.body || msg.repeatText || msg.text || '');
                                const mt = String(msg.msgType || '');
                                const atts = msg.attachments || [];
                                let isFile = 'file' === mt || /\[文件\]|【文件】|^文件[:：]/.test(s);
                                if (!isFile) {
                                    for (let i = 0; i < atts.length; i++) {
                                        const a = atts[i] || {};
                                        const ct = String(a.contentType || '').toLowerCase();
                                        if ('file' === String(a.kind || '') || 0 === ct.indexOf('application/') || 0 === ct.indexOf('text/')) {
                                            isFile = true;
                                            break;
                                        }
                                    }
                                }
                                const isNotice = 'announce' === mt || /\[群公告\]|【群公告】|群公告已更新/.test(s);
                                const isAtMe = /@我/.test(s) || /@全体成员/.test(s);
                                const isReply = !!msg.replyToMe;
                                return { file: isFile, notice: isNotice, at: isAtMe, reply: isReply };
                            },

                            upsertMarker (dir, kind, targetId, label) {
                                const id = String(targetId || '');
                                if (!id) return;
                                const list = (this.markers || []).slice();
                                for (let i = 0; i < list.length; i++) {
                                    if (list[i].dir === dir && list[i].kind === kind) {
                                        list[i] = { dir: dir, kind: kind, targetId: id, label: label };
                                        this.markers = list;
                                        return;
                                    }
                                }
                                list.push({ dir: dir, kind: kind, targetId: id, label: label });
                                this.markers = list.slice(-8);
                            },

                            removeMarker (marker) {
                                if (!marker) return;
                                this.markers = (this.markers || []).filter(function(x) {
                                    return !(x.dir === marker.dir && x.kind === marker.kind);
                                });
                            },

                            scanSpecialMarkers (list, dir, from, to) {
                                const found = {};
                                for (let i = from; i <= to && i < list.length; i++) {
                                    const m = list[i] || {};
                                    if ('out' === m.direction) continue;
                                    const info = this.markerKind(m);
                                    const names = { file: '文件', notice: '群公告', at: '@我', reply: '[有人回复我]' };
                                    for (const k of ['file', 'notice', 'at', 'reply']) {
                                        if (info[k] && !found[k]) {
                                            found[k] = {
                                                targetId: String(m.id || ''),
                                                label: names[k] + ('up' === dir ? ' ↑' : ' ↓')
                                            };
                                        }
                                    }
                                }
                                for (const k of ['file', 'notice', 'at', 'reply']) {
                                    if (found[k]) this.upsertMarker(dir, k, found[k].targetId, found[k].label);
                                }
                            },

                            jumpToMarker (marker) {
                                if (!marker) return;
                                const list = this.messages || [];
                                const tid = String(marker.targetId || '');
                                let target = -1;
                                for (let i = 0; i < list.length; i++) {
                                    if (list[i] && list[i].id === tid) { target = i; break; }
                                }
                                if (target < 0) return void this.removeMarker(marker);
                                this.removeMarker(marker);
                                if ('unread' === marker.kind) {
                                    if ('up' === marker.dir) this.newMsgCount = 0;
                                    this.unreadAnchorId = '';
                                }
                                this.hlId = tid;
                                this.scrollToIndex(target, 'smooth');
                            },

                            askBatchDelete () {
                                if (!this.multiSel.length) return void (0, _api.toast)('请先选择消息');
                                this.batchConfirmKind = 'delete';
                                this.batchConfirmOpen = true;
                            },

                            askBatchRecall () {
                                if (!this.multiSel.length) return void (0, _api.toast)('请先选择消息');
                                this.batchConfirmKind = 'recall';
                                this.batchConfirmOpen = true;
                            },

                            chooseForwardMode (kind) {
                                this.forwardModeOpen = false;
                                const mode = 'each' === kind ? 'each' : 'merge';
                                this.forwardKind = mode;
                                const ids = (this.forwardMessageIds || []).length ? this.forwardMessageIds.slice() : this.multiSel.slice();
                                if (!ids.length) return void (0, _api.toast)('请先选择消息');
                                if ('merge' === mode) {
                                    const list = this.messages || [];
                                    const items = [];
                                    for(let i = 0; i < list.length; i++){
                                        const m = list[i];
                                        if (!m || ids.indexOf(String(m.id || '')) < 0) continue;
                                        const t = String(m.repeatText || m.body || '');
                                        const rawAtts = Array.isArray(m.attachments) ? m.attachments : [];
                                        const atts = [];
                                        for(let ai = 0; ai < rawAtts.length && atts.length < 6; ai++){
                                            const a = rawAtts[ai] || {};
                                            const url = String(a.url || '');
                                            if (!/^https?:\/\//i.test(url)) continue;
                                            const kind = String(a.kind || '').toLowerCase();
                                            const ct = String(a.contentType || '').toLowerCase();
                                            const fn = String(a.filename || '');
                                            let type = kind;
                                            if (!type) {
                                                if (0 === ct.indexOf('image/') || /\.(jpg|jpeg|png|gif|webp|bmp)$/i.test(fn) || /\.(jpg|jpeg|png|gif|webp|bmp)(\?|$)/i.test(url)) type = 'image';
                                                else if (0 === ct.indexOf('video/') || /\.(mp4|mov|webm|mkv|avi)$/i.test(fn) || /\.(mp4|mov|webm|mkv|avi)(\?|$)/i.test(url)) type = 'video';
                                                else if (0 === ct.indexOf('audio/') || /\.(mp3|wav|silk|amr|ogg|m4a)$/i.test(fn)) type = 'audio';
                                                else type = 'file';
                                            }
                                            atts.push({ type: type, url: url, filename: fn, size: String(a.size || '') });
                                        }
                                        let nested = [];
                                        if ('forward' === String(m.msgType || '')) {
                                            try {
                                                const card = JSON.parse(String(m.text || '{}'));
                                                if (card && Array.isArray(card.items)) nested = card.items.slice(0, 20);
                                            } catch (e) {}
                                        }
                                        if (t.trim() || atts.length || nested.length) items.push({
                                            out: !!m.out,
                                            name: String(m.senderName || (m.out ? '我' : '对方')),
                                            text: t.trim().slice(0, 500),
                                            time: String(m.timeText || ''),
                                            msgType: String(m.msgType || ''),
                                            attachments: atts,
                                            nested: nested
                                        });
                                    }
                                    if (!items.length) return void (0, _api.toast)('所选消息没有可合并的内容');
                                    this.mergeItems = items;
                                } else {
                                    this.mergeItems = [];
                                }
                                this.forwardMessageIds = ids;
                                this.cancelMulti();
                                this.mergeTargetId = '';
                                this.mergeOpen = true;
                                const self = this;
                                (0, _api.get)('/api/watch/conversations', {}, (err, obj)=>{
                                    if (err) { self.shareConvList = []; return; }
                                    const list2 = (obj && (obj.conversations || obj.groups)) || [];
                                    self.shareConvList = (Array.isArray(list2) ? list2 : []).slice(0, 40).map((c)=>({
                                        id: String(c.id || ''),
                                        title: (0, _api.prettyTitle)(String(c.title || c.id || ''), String(c.scope || 'c2c'))
                                    })).filter((c)=>c.id && c.id !== self.cid);
                                });
                            },

                            clearUnread () {
                                this.newMsgCount = 0;
                                this.unreadAnchorId = '';
                                this.markers = (this.markers || []).filter(function(x) {
                                    return 'unread' !== x.kind;
                                });
                            },

                            closeBatchConfirm () { this.batchConfirmOpen = false; },

                            closeForwardMode () { this.forwardModeOpen = false; },

                            confirmEachForward () {
                                const id = String(this.mergeTargetId || '');
                                if (!id) return void (0, _api.toast)('请先选择目标会话');
                                const ids = (this.forwardMessageIds || []).slice();
                                if (!ids.length) return void (0, _api.toast)('所选消息已失效，请重新多选');
                                if (this.forwardBusy || this.sending) return;
                                this.forwardBusy = true;
                                this.sending = true;
                                const target = ((this.shareConvList || []).filter((c)=>c.id === id)[0] || {});
                                const title = String(target.title || '');
                                this.mergeOpen = false;
                                const self = this;
                                (0, _api.post)('/api/watch/forward-each', {
                                    conversationId: id,
                                    messageIds: ids,
                                    title: title
                                }, (err, obj)=>{
                                    self.forwardBusy = false;
                                    self.sending = false;
                                    if (err) return void (0, _api.toast)(err.msg || '逐条转发失败');
                                    const sent = obj && obj.sent || 0;
                                    const failed = obj && obj.failed || 0;
                                    const skipped = obj && obj.skipped || 0;
                                    (0, _api.toast)('已逐条转发 ' + sent + ' 条' + (failed ? '，' + failed + ' 条失败' : '') + (skipped ? '，' + skipped + ' 条跳过' : ''));
                                    if (id === self.cid) { self.followBottom = true; self.quickRefresh(); self.scrollBottom(); }
                                });
                            },

                            doBatchConfirm () {
                                if (this.batchBusy || !this.multiSel.length) return;
                                const kind = this.batchConfirmKind;
                                const ids = this.multiSel.slice();
                                this.batchBusy = true;
                                this.batchConfirmOpen = false;
                                const self = this;
                                const path = 'delete' === kind ? '/api/watch/msg-delete-batch' : '/api/watch/recall-batch';
                                (0, _api.post)(path, { messageIds: ids }, (err, obj)=>{
                                    self.batchBusy = false;
                                    if (err) return void (0, _api.toast)(err.msg || '操作失败');
                                    const done = 'delete' === kind ? (obj && obj.deleted || 0) : (obj && obj.recalled || 0);
                                    const failed = obj && obj.failed || 0;
                                    const verb = 'delete' === kind ? '删除' : '撤回';
                                    self.cancelMulti();
                                    self.loadInitial();
                                    (0, _api.toast)('已' + verb + ' ' + done + ' 条' + (failed ? '，' + failed + ' 条失败' : ''));
                                });
                            },

                            jumpToUnread () {
                                const list = this.messages || [];
                                if (!list.length) return void this.clearUnread();
                                const anchor = String(this.unreadAnchorId || '');
                                let target = -1;
                                if (anchor) {
                                    for(let i = 0; i < list.length; i++) if (list[i] && list[i].id === anchor) {
                                        target = i;
                                        break;
                                    }
                                }
                                if (target < 0) {
                                    const n = Math.max(1, Number(this.newMsgCount) || 1);
                                    target = Math.max(0, list.length - n - 1);
                                }
                                this.clearUnread();
                                this.hlId = String(list[target].id || '');
                                this.scrollToIndex(target, 'smooth');
                            },

                            scrollToIndex (index, behavior) {
                                if (index < 0) return;
                                try {
                                    const el = this.$element('msgList');
                                    if (el && el.scrollTo) el.scrollTo({
                                        index: index,
                                        behavior: behavior || 'smooth'
                                    });
                                    else if (el && el.scrollBy) el.scrollBy({
                                        top: -99999,
                                        behavior: behavior || 'smooth'
                                    });
                                } catch (e) {}
                                this.markHighlight(index);
                            },

                            toggleHeadMenu () {
                                this.headMenuOpen = !this.headMenuOpen;
                            },

                            toggleMore () {
                                this.moreOpen = !this.moreOpen;
                                if (this.moreOpen) { var _self=this; setTimeout(function(){ _self.moreOpen=false; }, 5000); }
                            },

                            onInit () {
                                const vh = void 0 !== __webpack_require__.g && __webpack_require__.g.designH || 480;
                                this.vh = vh;
                                const chrome = void 0 !== __webpack_require__.g && __webpack_require__.g.isCircle ? 142 : 128;
                                this.listH = vh - chrome;
                                this.cid = String(this.id || '');
                                this.entranceUnread = Math.max(0, Number(this.unread) || 0);
                                this.ctitle = (0, _api.prettyTitle)(this.title, this.scope);
                                this.cscope = 'group' === this.scope ? 'group' : 'c2c';
                                this.subTitle = 'group' === this.cscope ? '群聊' : '';
                                this.activeEmojiRows = this.emojiPages && this.emojiPages[0] || this.emojiRows;
                                this.emojiPageLabel = '1/' + String((this.emojiPages || []).length || 1);
                                this.loadPhrases();
                                this.loadPhraseUse();
                                this.loadDraft();
                                this.loadFavs();
                                this.loadImgUse();
                                (0, _api.sget)('qq_clarity', (v)=>{
                                    const n = Number(v) || 240;
                                    this.clarityPx = [120, 240, 360, 480].indexOf(n) >= 0 ? n : 240;
                                });
                                this.layout();
                                (0, _api.loadAuth)(()=>{
                                    this.ready = true;
                                    if (!(0, _api.hasAuth)() && !(0, _api.isOffline)()) return void (0, _api.replace)('Login');
                                    if (!this.cid) return void (0, _api.back)();
                                    this.offline = (0, _api.isOffline)();
                                    if (!this.offline) this.loadTitle();
                                    this.loadInitial();
                                });
                            },
                            onShow () {
                                this.active = true;
                                const r = void 0 !== __webpack_require__.g ? __webpack_require__.g.__imeResult : null;
                                if (r) {
                                    const purpose = void 0 !== __webpack_require__.g && __webpack_require__.g.__imeFor || '';
                                    __webpack_require__.g.__imeResult = null;
                                    if (void 0 !== __webpack_require__.g) __webpack_require__.g.__imeFor = '';
                                    if (r.confirmed) {
                                        if ('rename' === purpose) this.saveRemark(String(r.text || ''));
                                        else if ('phrase' === purpose || 'phrase_edit' === purpose) this.addPhraseFromInput(String(r.text || ''));
                                        else if ('share' === purpose) { this.shareText = String(r.text || ''); this.shareOpen = true; }
                                        else if ('repeatcount' === purpose) this.doRepeatBatch(String(r.text || ''));
                                        else if ('multirepeat' === purpose) this.doMultiRepeatBatch(String(r.text || ''));
                                        else if ('aireplyctx' === purpose) this.doAiReply(String(r.text || ''));
                                        else {
                                            this.draft = String(r.text || '');
                                            this.saveDraft();
                                        }
                                    } else if (!purpose) {
                                        // 输入法返回未完成，保留已输入内容作为草稿
                                        this.draft = String(r.text || '');
                                        this.saveDraft();
                                    }
                                }
                                if (!this.ready) return;
                                if (!this.offline) {
                                    this.loadTitle();
                                    this.startPoll();
                                }
                                this.consumeAt();
                            },
                            onHide () {
                                this.active = false;
                                this.saveDraft();
                                this.stopPoll();
                            },
                            onDestroy () {
                                this.active = false;
                                this.stopPoll();
                            },
                            layout () {},
                            startPoll () {
                                this.stopPoll();
                                this.active = true;
                                this.syncLoop();
                            },
                            stopPoll () {
                                this.active = false;
                                if (this.timer) {
                                    clearTimeout(this.timer);
                                    this.timer = null;
                                }
                            },
                            syncLoop () {
                                if (!this.active || this.polling) return;
                                const now = Date.now();
                                const gap = this.lastInitAt ? now - this.lastInitAt : MIN_INIT_GAP + 1;
                                if (gap < MIN_INIT_GAP) {
                                    this.timer = setTimeout(()=>this.syncLoop(), MIN_INIT_GAP - gap + 30);
                                    return;
                                }
                                this.lastInitAt = Date.now();
                                this.poll();
                            },
                            loadTitle () {
                                (0, _api.get)('/api/watch/convo', {
                                    conversationId: this.cid
                                }, (err, obj)=>{
                                    const c = err ? {} : obj && obj.conversation || {};
                                    const t = String(c.title || '').trim();
                                    if (t) this.applyTitle(t, c.scope);
                                    this.refreshName('group' === this.cscope);
                                });
                            },
                            applyTitle (t, scope) {
                                const sc = scope || this.cscope;
                                this.ctitle = (0, _api.prettyTitle)(t, sc);
                                this.subTitle = 'group' === sc ? '群聊' : '好友';
                            },
                            refreshName (force) {
                                if (!force && !this.needsName(this.ctitle)) return;
                                (0, _api.post)('/api/watch/refresh-names', {
                                    conversationId: this.cid,
                                    force: !!force
                                }, (err, obj)=>{
                                    if (err) return;
                                    const names = obj && obj.names || [];
                                    if (names.length && names[0].title) this.applyTitle(names[0].title, this.cscope);
                                });
                            },
                            needsName (t) {
                                const v = String(t || '');
                                if (!v) return true;
                                if (/^[0-9A-Fa-f]{16,}$/.test(v)) return true;
                                return /^(QQ好友|QQ会话|QQ 群聊|群聊)[·]/.test(v);
                            },
                            renameConv () {
                                if (void 0 !== __webpack_require__.g) {
                                    __webpack_require__.g.__imeText = this.ctitle || '';
                                    __webpack_require__.g.__imeLabel = 'group' === this.cscope ? '群聊备注名' : '好友备注名';
                                    __webpack_require__.g.__imeFor = 'rename';
                                    __webpack_require__.g.__imeResult = null;
                                }
                                (0, _api.go)('Ime');
                            },
                            saveRemark (name) {
                                const v = String(name || '').trim();
                                (0, _api.post)('/api/watch/convo', {
                                    conversationId: this.cid,
                                    action: 'remark',
                                    remark: v
                                }, (err, obj)=>{
                                    if (err) return void (0, _api.toast)(err.msg || '改名失败');
                                    const c = obj && obj.conversation || {};
                                    const t = String(c.remark || c.title || v || '').trim();
                                    if (t) this.ctitle = (0, _api.prettyTitle)(t, this.cscope);
                                    (0, _api.toast)(v ? '已改名' : '已恢复原名');
                                });
                            },
                            loadInitial () {
                                this.loading = true;
                                this._appliedFromCache = false;
                                (0, _api.loadCachedMessages)(this.cid, (cached)=>{
                                    let cachedLastSeq = 0;
                                    if (cached && cached.length) {
                                        try {
                                            this.apply(cached, true);
                                            cachedLastSeq = this.lastSeq || 0;
                                            this._appliedFromCache = true;
                                            this.scrollBottom();
                                        } catch (e) {
                                            this.messages = [];
                                            this.empty = true;
                                            this.emptyText = '缓存读取失败';
                                            this.dbg = 'cacheEX ' + (e && e.message || String(e));
                                        }
                                    }
                                    this.fetchInitial(null, cachedLastSeq);
                                });
                            },
                            fetchInitial (unused, cachedLastSeq) {
                                if (this.offline) {
                                    this.loading = false;
                                    this.dbg = 'offline';
                                    // 离线：不连服务器，只显示本地缓存。若缓存尚未渲染，再读一次兜底。
                                    if (!this.messages || !this.messages.length) {
                                        (0, _api.loadCachedMessages)(this.cid, (cached)=>{
                                            if (cached && cached.length) {
                                                try {
                                                    this.apply(cached, true);
                                                } catch (e) {
                                                    this.messages = [];
                                                }
                                            }
                                            this.empty = !this.messages || 0 === this.messages.length;
                                            this.emptyText = this.empty ? '暂无本地缓存消息' : '';
                                            this.loading = false;
                                            this.scrollBottom();
                                            if (this.entranceUnread > 0) this.applyEntranceUnread();
                                        });
                                    } else {
                                        this.empty = false;
                                        if (this.entranceUnread > 0) this.applyEntranceUnread();
                                    }
                                    return;
                                }
                                (0, _api.get)('/api/watch/messages', {
                                    conversationId: this.cid,
                                    after: 0,
                                    limit: 30
                                }, (err, obj)=>{
                                    this.loading = false;
                                    this.dbg = 'err=' + (err && err.code) + ' ' + (err && err.msg || '');
                                    if (err) {
                                        if ('AUTH' === err.code) return void (0, _api.replace)('Login');
                                        if (!this.messages || !this.messages.length) {
                                            (0, _api.toast)(err.msg || '加载失败');
                                            this.empty = true;
                                        }
                                        return;
                                    }
                                    const list = obj && obj.messages || [];
                                    let netLastSeq = 0;
                                    let sameAsCache = true;
                                    const netMap = this._sigMap || {};
                                    for(let ni = 0; ni < list.length; ni++){
                                        const nm = list[ni] || {};
                                        const ns = Number(nm.seq) || 0;
                                        if (ns > netLastSeq) netLastSeq = ns;
                                        const na0 = (nm.attachments && nm.attachments[0]) || {};
                                        const nSig = shortHash([ nm.id, ns, nm.direction, nm.status, nm.msgType, nm.text, nm.senderName, nm.senderOpenid, nm.replyPreview, nm.replySender, nm.replyId, na0.url, na0.framesUrl, na0.width, na0.height, (nm.keyboardButtons || []).length ].join('\u0001'));
                                        if (netMap[String(nm.id || '')] !== nSig) sameAsCache = false;
                                    }
                                    const reuseCache = this._appliedFromCache && cachedLastSeq > 0 && netLastSeq <= cachedLastSeq && list.length === this.messages.length && sameAsCache;
                                    this._appliedFromCache = false;
                                    if (!reuseCache) {
                                        try {
                                            this.apply(list, true);
                                            this.dbg = 'ok ' + this.messages.length;
                                        } catch (e) {
                                            this.messages = [];
                                            this.empty = true;
                                            this.emptyText = '渲染失败';
                                            this.dbg = 'EX ' + (e && e.message || String(e));
                                        }
                                    }
                                    if (list.length) (0, _api.cacheMessages)(this.cid, list, ()=>{});
                                    if (this.entranceUnread > 0) this.applyEntranceUnread();
                                    else if (!reuseCache) this.scrollBottom();
                                });
                            },
                            poll () {
                                if (!this.cid) return;
                                this.polling = true;
                                const useWait = 'long' === this.lpMode && this.lastSeq > 0;
                                const params = {
                                    conversationId: this.cid,
                                    after: this.lastSeq || 0,
                                    limit: 20,
                                    read: 1
                                };
                                if (useWait) {
                                    params.wait = 1;
                                    params.waitMs = LP_HOLD_MS;
                                }
                                const t0 = Date.now();
                                (0, _api.get)('/api/watch/messages', params, (err, obj)=>{
                                    this.polling = false;
                                    if (err) {
                                        if ('AUTH' === err.code) return void (0, _api.replace)('Login');
                                        this.lpMode = 'short';
                                        this.syncLoop();
                                        return;
                                    }
                                    const list = obj && obj.messages || [];
                                    if (list.length) {
                                        let didChange = false;
                                        try {
                                            didChange = this.apply(list, false);
                                        } catch (e) {}
                                        // 仅当消息确有变化时才写 storage，避免重复轮询反复全量读写缓存。
                                        if (didChange) (0, _api.cacheMessages)(this.cid, list, ()=>{});
                                        if (this.followBottom) this.scrollBottom();
                                    }
                                    const elapsed = Date.now() - t0;
                                    if (useWait && elapsed < 2000 && 0 === list.length) this.lpMode = 'short';
                                    this.syncLoop();
                                });
                            },
                            quickRefresh () {
                                if (!this.cid || this.polling) return;
                                this.polling = true;
                                (0, _api.get)('/api/watch/messages', {
                                    conversationId: this.cid,
                                    after: this.lastSeq || 0,
                                    limit: 20,
                                    read: 1
                                }, (err, obj)=>{
                                    this.polling = false;
                                    if (err) {
                                        if ('AUTH' === err.code) (0, _api.replace)('Login');
                                        return;
                                    }
                                    const list = obj && obj.messages || [];
                                    if (list.length) {
                                        let didChange = false;
                                        try {
                                            didChange = this.apply(list, false);
                                        } catch (e) {}
                                        // 仅当消息确有变化时才写 storage，避免重复轮询反复全量读写缓存。
                                        if (didChange) (0, _api.cacheMessages)(this.cid, list, ()=>{});
                                        if (this.followBottom) this.scrollBottom();
                                    }
                                });
                            },
                            apply (list, reset) {
                                const out = reset ? [] : this.messages.slice();
                                const oldLen = out.length;
                                const idx = {};
                                for(let k = 0; k < out.length; k++)idx[out[k].id] = k;
                                if (reset) this._sigMap = {};
                                if (reset) {
                                    this.newMsgCount = 0;
                                    this.unreadAnchorId = '';
                                }
                                // 会话重置时清空有上限缓存，避免跨会话残留占用内存。
                                if (reset) calcReset();
                                const sigMap = this._sigMap || (this._sigMap = {});
                                let lastSeq = this.lastSeq || 0;
                                const baseSeq = lastSeq;
                                let arrivedWhileAway = 0;
                                let firstUnreadId = '';
                                let prevTs = 0;
                                if (out.length) prevTs = Number(out[out.length - 1].rawTs) || 0;
                                let prevSender = out.length ? String(out[out.length - 1].senderName || '') : '';
                                // 增量 apply 若全部命中签名短路，说明无实际变化，
                                // 跳过 this.messages 赋值以避免整列表无谓重渲染（reset 必然重建）。
                                let changed = !!reset;
                                for(let i = 0; i < list.length; i++){
                                    const m = list[i] || {};
                                    const seq = Number(m.seq) || 0;
                                    if (!reset && seq > baseSeq && 'out' !== m.direction && !this.followBottom) {
                                        arrivedWhileAway++;
                                        if (!firstUnreadId) firstUnreadId = String(m.id || ('s' + seq));
                                    }
                                    if (seq > lastSeq) lastSeq = seq;
                                    const ts = Number(m.createdAt) || 0;
                                    const isOut = 'out' === m.direction;
                                    const vmId = String(m.id || 's' + seq);
                                    const a0 = (m.attachments && m.attachments[0]) || {};
                                    const sig = shortHash([ m.id, seq, m.direction, m.status, m.msgType, m.text, m.senderName, m.senderOpenid, m.replyPreview, m.replySender, m.replyId, a0.url, a0.framesUrl, a0.width, a0.height, (m.keyboardButtons || []).length, (m.attachments || []).length, JSON.stringify(m.atList || []) ].join('\u0001'));
                                    if (!reset && void 0 !== idx[vmId] && sigMap[vmId] === sig) {
                                        if (!isOut && String(m.senderName || '').trim()) prevSender = String(m.senderName).trim();
                                        else if (isOut) prevSender = '';
                                        prevTs = ts;
                                        continue;
                                    }
                                    changed = true;
                                    sigMap[vmId] = sig;
                                    const asr = (0, _api.voiceAsrText)(m);
                                    let rawBody = (0, _api.msgText)(m);
                                    if (asr && 'keyboard' !== String(m.msgType || '')) rawBody = '[语音] ' + asr;
                                    // 内存优化：按消息 id + 短正文做 key，命中缓存则跳过表情解析计算；
                                    // 缓存固定在页面闭包内且容量上限 120，不随会话累积。
                                    const splitKey = shortHash('q\u0002' + vmId + '\u0002' + String(m.msgType || '') + '\u0002' + rawBody);
                                    const split = calcGet(splitKey, ()=>{
                                        const kept = splitQqFaces(rawBody, m.msgType);
                                        return {
                                            text: String(kept.text || ''),
                                            imgs: kept.imgs || []
                                        };
                                    });
                                    const body = split.text;
                                    const emojiImgs = split.imgs || [];
                                    let tag = this.tagOf(m);
                                    if (asr) tag = '';
                                    // 单条消息内全部图片：按各自宽高比例不等大、一张接一张垂直排列（最多 9 张，避免低配手表 OOM）
                                    const PIC_BOX = 120;
                                    const PIC_GAP = 6;
                                    const MAX_PICS = 9;
                                    const mId = String(m.id || '');
                                    const rawAtts = (m && m.attachments) || [];
                                    const picList = [];
                                    for (let ai = 0; ai < rawAtts.length && picList.length < MAX_PICS; ai++) {
                                        const a = rawAtts[ai] || {};
                                        const kind = String(a.kind || '');
                                        const ct = String(a.contentType || '').toLowerCase();
                                        const fn = String(a.filename || '').toLowerCase();
                                        if ('image' === kind || 0 === ct.indexOf('image/') || /\.(jpg|jpeg|png|webp|gif|bmp)$/.test(fn)) {
                                            const aw = Number(a.width) || 0;
                                            const ah = Number(a.height) || 0;
                                            let pw = 120;
                                            let ph = 120;
                                            if (aw > 0 && ah > 0) {
                                                const k = Math.min(150 / aw, 150 / ah, 1);
                                                pw = Math.max(40, Math.round(aw * k));
                                                ph = Math.max(40, Math.round(ah * k));
                                            }
                                            picList.push({
                                                idx: ai,
                                                mid: mId,
                                                w: pw,
                                                h: ph,
                                                src: (0, _api.buildUrl)('/api/watch/media/' + mId + '/' + ai, { p: this.clarityPx }),
                                                origSrc: (0, _api.buildUrl)('/api/watch/orig/' + mId + '/' + ai, {}),
                                                zoomSrc: (0, _api.buildUrl)('/api/watch/zoom/' + mId + '/' + ai, {}),
                                                isVideoCover: false,
                                                isGif: 'image/gif' === ct || /\.gif$/.test(fn),
                                                vidIdx: -1
                                            });
                                        }
                                    }
                                    if (!picList.length && 'image' === m.msgType && (0, _api.firstImageIndex)(m) >= 0) {
                                        const ai = (0, _api.firstImageIndex)(m);
                                        const fa = (rawAtts[ai] || {});
                                        const aw = Number(fa.width) || 0;
                                        const ah = Number(fa.height) || 0;
                                        let pw = 120;
                                        let ph = 120;
                                        if (aw > 0 && ah > 0) {
                                            const k = Math.min(150 / aw, 150 / ah, 1);
                                            pw = Math.max(40, Math.round(aw * k));
                                            ph = Math.max(40, Math.round(ah * k));
                                        }
                                        const fct = String(fa.contentType || '').toLowerCase();
                                        const ffn = String(fa.filename || '').toLowerCase();
                                        picList.push({
                                            idx: ai,
                                            mid: mId,
                                            w: pw,
                                            h: ph,
                                            src: (0, _api.buildUrl)('/api/watch/media/' + mId + '/' + ai, { p: this.clarityPx }),
                                            origSrc: (0, _api.buildUrl)('/api/watch/orig/' + mId + '/' + ai, {}),
                                            zoomSrc: (0, _api.buildUrl)('/api/watch/zoom/' + mId + '/' + ai, {}),
                                            isVideoCover: false,
                                            isGif: 'image/gif' === fct || /\.gif$/.test(ffn),
                                            vidIdx: -1
                                        });
                                    }
                                    let imgUrl = picList.length ? picList[0].src : '';
                                    let isVideoCover = false;
                                    let vidIdx = -1;
                                    if (!picList.length) {
                                        vidIdx = (0, _api.firstVideoIndex)(m);
                                        if (vidIdx >= 0) {
                                            const vatt = rawAtts[vidIdx] || {};
                                            const frames = String(vatt.framesUrl || '');
                                            if (frames) {
                                                imgUrl = (0, _api.buildUrl)(frames, {});
                                                isVideoCover = true;
                                            }
                                        }
                                    }
                                    if (imgUrl) tag = isVideoCover ? '[视频 · 多帧预览]' : '';
                                    let imgW = 0;
                                    let imgH = 0;
                                    if (picList.length) {
                                        for (let pi = 0; pi < picList.length; pi++) {
                                            if (picList[pi].w > imgW) imgW = picList[pi].w;
                                        }
                                        imgH = picList[0].h;
                                    } else if (imgUrl) {
                                        const att = (m && m.attachments || [])[isVideoCover ? (0, _api.firstVideoIndex)(m) : (0, _api.firstImageIndex)(m)] || {};
                                        const aw = Number(att.width) || (isVideoCover ? 320 : 0);
                                        const ah = Number(att.height) || (isVideoCover ? 80 : 0);
                                        const MAX_IMG = 150;
                                        if (aw > 0 && ah > 0) {
                                            const k = Math.min(MAX_IMG / aw, MAX_IMG / ah, 1);
                                            imgW = Math.round(aw * k);
                                            imgH = Math.round(ah * k);
                                            imgW = Math.max(40, imgW);
                                            imgH = Math.max(isVideoCover ? 20 : 40, imgH);
                                        } else {
                                            imgW = 120;
                                            imgH = 120;
                                        }
                                    }
                                    let display = body || (imgUrl ? '' : '');
                                    let tagText = tag;
                                    if (!display && tagText) {
                                        display = tagText;
                                        tagText = '';
                                    }
                                    if (!display && !emojiImgs.length && !imgUrl) display = '[消息]';
                                    // 真实 Markdown + @ 红蓝分色：统一生成 span 分段
                                    // （加粗 / 删除线 / 高亮 / 行内代码 / emoji 短代码 / 列表 / 标题）
                                    let segList = [];
                                    if (display) {
                                        segList = mdParseSegments(display, Array.isArray(m.atList) ? m.atList : []);
                                        let shown = '';
                                        for (let si = 0; si < segList.length; si++) shown += segList[si].text;
                                        display = shown;
                                    }
                                    const MAX_W = 220;
                                    // 内存优化：换行测量结果同样走有上限缓存，key 带 id + 正文，
                                    // 容量固定 120 条，避免长会话反复滚动时测量对象累积。
                                    const measureKey = shortHash('m\u0002' + vmId + '\u0002' + display);
                                    const meas = calcGet(measureKey, ()=>{
                                        let l = 1, cur = 0, widest = 0;
                                        for(let ci = 0; ci < display.length; ci++){
                                            const code = display.charCodeAt(ci);
                                            if (10 === code) { l += 1; cur = 0; continue; }
                                            let cw = 21;
                                            if (code < 0x2e80) cw = code >= 48 && code <= 57 ? 8.2 : code >= 65 && code <= 90 || code >= 97 && code <= 122 ? 10.4 : 8.6;
                                            if (cur + cw > MAX_W) { l += 1; cur = cw; } else cur += cw;
                                            if (cur > widest) widest = cur;
                                        }
                                        return { lines: l, widest: widest };
                                    });
                                    let lines = meas.lines;
                                    const widest = meas.widest;
                                    if (lines > 8) lines = 8;
                                    const textW = lines <= 1 ? Math.min(MAX_W, Math.max(21, Math.ceil(widest) + 2)) : MAX_W;
                                    const textH = display ? 28 * lines : 0;
                                    const emojiCols = Math.min(5, emojiImgs.length || 1);
                                    const emojiRowsN = emojiImgs.length ? Math.ceil(emojiImgs.length / 5) : 0;
                                    const emojiH = emojiRowsN ? emojiRowsN * 36 : 0;
                                    const emojiW = emojiImgs.length ? emojiCols * 36 : 0;
                                    let picStackH = 0;
                                    for (let pi = 0; pi < picList.length; pi++) picStackH += picList[pi].h + PIC_GAP;
                                    const contentW = Math.max(textW, emojiW, imgW, emojiImgs.length ? 34 : 21);
                                    const bubW = contentW + 24;
                                    const isSystem = 'system' === String(m.msgType || '');
                                    const buttons = Array.isArray(m.keyboardButtons) ? m.keyboardButtons : [];
                                    const btnH = buttons.length ? 40 : 0;
                                    const quoteH = m.replyPreview || m.replySender ? 30 : 0;
                                    const bubH = Math.max(46, 18 + textH + emojiH + (picList.length ? picStackH : imgH) + quoteH + btnH + (tagText ? 22 : 0));
                                    const showName = !isSystem && !isOut && 'group' === this.cscope && !!String(m.senderName || '').trim() && String(m.senderName) !== prevSender;
                                    const nameH = showName ? 24 : 0;
                                    const rowH = isSystem ? 38 : bubH + 10 + nameH;
                                    const vm = {
                                        id: String(m.id || 's' + seq),
                                        rawTs: ts,
                                        timeText: (0, _api.hhmm)(ts),
                                        showTime: !prevTs || ts - prevTs > 300000,
                                        cls: isOut ? 'mline mline-out' : 'mline mline-in',
                                        bcls: isOut ? 'bubble b-out' : 'bubble b-in',
                                        showName: showName,
                                        name: String(m.senderName || '').slice(0, 12),
                                        body: display,
                                        segList: segList,
                                        hasSegs: segList.length > 0,
                                        repeatText: String(m.text || ''),
                                        bubW: bubW,
                                        bubH: bubH,
                                        rowH: rowH,
                                        textW: textW,
                                        textH: textH,
                                        imgs: emojiImgs,
                                        hasImgs: emojiImgs.length > 0,
                                        emojiW: emojiW,
                                        isImg: !!imgUrl,
                                        picList: picList,
                                        hasPics: picList.length > 0,
                                        isVideoCover: isVideoCover,
                                        vidIdx: vidIdx,
                                        imgIdx: picList.length ? picList[0].idx : (isVideoCover ? vidIdx : (0, _api.firstImageIndex)(m)),
                                        isGif: !isVideoCover && !!(picList.length ? picList[0].isGif : (() => { const a = (m && m.attachments || [])[(0, _api.firstImageIndex)(m)] || {}; return 'image/gif' === String(a.contentType || '').toLowerCase() || /\.gif$/.test(String(a.filename || '').toLowerCase()); })()),
                                        imgW: imgW,
                                        imgH: imgH,
                                        hasText: !!display,
                                        tag: tagText,
                                        tagDanger: !!(isOut && ('failed' === m.status || 'recalled' === m.status)),
                                        imgUrl: imgUrl,
                                        tcls: isOut ? 'mtext mtext-out' : 'mtext mtext-in',
                                        tagcls: isOut ? 'mtag mtag-out' : 'mtag mtag-in',
                                        hasReply: !!(m.replyPreview || m.replySender),
                                        replyId: String(m.replyId || m.replyMessageId || ''),
                                        replySenderName: String(m.replySender || ''),
                                        hl: false,
                                        replyText: this.replyOf(m),
                                        replyFilename: String(m.replyFilename || ''),
                                        replyMsgType: String(m.replyMsgType || ''),
                                        senderName: String(m.senderName || ''),
                                        senderOpenid: String(m.senderOpenid || m.openid || ''),
                                        showAva: !isSystem && !isOut && 'group' === this.cscope && !!String(m.senderName || '').trim(),
                                        avatar: m.senderAvatar && m.senderOpenid ? (0, _api.buildUrl)('/api/watch/avatar', {
                                            o: String(m.senderOpenid),
                                            k: 'member'
                                        }) : '',
                                        avatarChar: String(m.senderName || '').charAt(0) || '友',
                                        mid: String(m.id || ''),
                                        out: isOut,
                                        status: m.status || '',
                                        msgType: m.msgType || '',
                                        isForward: 'forward' === String(m.msgType || ''),
                                        isSystem: isSystem,
                                        hasButtons: buttons.length > 0,
                                        buttons: buttons
                                    };
                                    if (!isOut && String(m.senderName || '').trim()) prevSender = String(m.senderName).trim();
                                    else if (isOut) prevSender = '';
                                    if (void 0 !== idx[vm.id]) out[idx[vm.id]] = vm;
                                    else {
                                        idx[vm.id] = out.length;
                                        out.push(vm);
                                    }
                                    prevTs = ts;
                                }
                                if (out.length > 120) {
                                    // 同步淘汰窗口外的签名，避免 _sigMap 随会话历史无限增长。
                                    var drop = out.length - 120;
                                    for (var di = 0; di < drop; di++) delete sigMap[out[di].id];
                                    out.splice(0, drop);
                                }
                                this.applyDupBadges(out);
                                if (!changed) return false;
                                this.messages = out;
                                this.lastSeq = lastSeq;
                                if (!reset && arrivedWhileAway > 0) {
                                    this.newMsgCount = (this.newMsgCount || 0) + arrivedWhileAway;
                                    if (!this.unreadAnchorId && firstUnreadId) this.unreadAnchorId = firstUnreadId;
                                    // 之后别人又发新消息：生成 ↓ 浮标，指向「下方最前」未读
                                    this.upsertMarker('down', 'unread', firstUnreadId, (arrivedWhileAway > 99 ? '99+' : arrivedWhileAway) + ' 条新消息 ↓');
                                    if (oldLen < out.length) this.scanSpecialMarkers(out, 'down', oldLen, out.length - 1);
                                }
                                this.empty = 0 === out.length;
                                return true;
                            },
                            /* ── 相同消息 +N 浮标（两人以上发相同消息，最后一条旁显示） ── */
                            applyDupBadges (rows) {
                                const list = this.messages || [];
                                const n = Math.min(rows.length, list.length);
                                for (let i = 0; i < n; i++) {
                                    if (rows[i]) { rows[i].dupBadge = ''; rows[i].dupCount = 0; rows[i].dupFirstId = ''; }
                                }
                                let i = 0;
                                while (i < n) {
                                    const m0 = list[i] || {};
                                    const key = String(m0.text || m0.repeatText || '').trim();
                                    if (!key || key.length < 2 || 'system' === String(m0.msgType || '')) { i++; continue; }
                                    let j = i + 1;
                                    const senders = {};
                                    senders[String(m0.senderOpenid || m0.senderName || (m0.out ? 'me' : 'other'))] = 1;
                                    while (j < n) {
                                        const mj = list[j] || {};
                                        if (String(mj.text || mj.repeatText || '').trim() !== key) break;
                                        senders[String(mj.senderOpenid || mj.senderName || (mj.out ? 'me' : 'other'))] = 1;
                                        j++;
                                    }
                                    const distinct = Object.keys(senders).length;
                                    if (distinct >= 2 && rows[j - 1]) {
                                        rows[j - 1].dupBadge = '+' + (distinct - 1);
                                        rows[j - 1].dupCount = distinct;
                                        rows[j - 1].dupFirstId = String(m0.id || '');
                                    }
                                    i = j;
                                }
                            },
                            tapDup (item) {
                                if (!item) return;
                                const n = Number(item.dupCount) || 2;
                                (0, _api.toast)(n + ' 人发了相同消息');
                                const fid = String(item.dupFirstId || '');
                                if (!fid) return;
                                const list = this.messages || [];
                                for (let i = 0; i < list.length; i++) {
                                    if (list[i] && String(list[i].id || '') === fid) {
                                        this.hlId = fid;
                                        this.scrollToIndex(i, 'smooth');
                                        return;
                                    }
                                }
                            },

                            /* ── 复制 / 部分复制 ── */
                            copyText (text, tip) {
                                const raw = String(text || '').trim();
                                if (!raw) return void (0, _api.toast)('没有可复制的文字');
                                let wrote = false;
                                try {
                                    const clip = $app_require$1('@app-module/system.clipboard');
                                    const c = clip && clip.default ? clip.default : clip;
                                    if (c && c.set) {
                                        c.set({ text: raw, success: function() { wrote = true; }, fail: function() {} });
                                    }
                                } catch (e) {}
                                this.copyBuf = raw;
                                (0, _api.sset)('qq_copy_buf', raw);
                                this.draft = raw;
                                (0, _api.toast)(tip || (wrote ? '已复制到剪贴板，可直接粘贴' : '已复制，可粘贴发送'));
                            },
                            splitCopyPieces (text) {
                                const raw = String(text || '').trim();
                                if (!raw) return [];
                                const parts = [];
                                const lines = raw.split(/\n+/);
                                for (let i = 0; i < lines.length; i++) {
                                    const line = lines[i].trim();
                                    if (!line) continue;
                                    let buf = '';
                                    for (let ci = 0; ci < line.length; ci++) {
                                        const ch = line.charAt(ci);
                                        buf += ch;
                                        if ('。！？!?；;，,、：:'.indexOf(ch) >= 0 || buf.length >= 30) {
                                            const seg = buf.trim();
                                            if (seg) parts.push(seg);
                                            buf = '';
                                        }
                                    }
                                    const tail = buf.trim();
                                    if (tail) parts.push(tail);
                                }
                                // 只有一段时再按 12 字细分，确保能「部分」选择
                                if (parts.length <= 1 && raw.length > 12) {
                                    parts.length = 0;
                                    for (let pos = 0; pos < raw.length; pos += 12) parts.push(raw.slice(pos, pos + 12));
                                }
                                return parts.slice(0, 30);
                            },
                            openPartialCopy (text, title) {
                                const parts = this.splitCopyPieces(text);
                                if (!parts.length) return void (0, _api.toast)('没有可复制的文字');
                                this.copyTitle = title || '部分复制';
                                this.copyPieces = parts.map(function(t, i) { return { i: i, text: t }; });
                                this.copySelected = [];
                                this.copyOpen = true;
                            },
                            toggleCopyPiece (i) {
                                const arr = (this.copySelected || []).slice();
                                const k = arr.indexOf(i);
                                if (k >= 0) arr.splice(k, 1); else arr.push(i);
                                this.copySelected = arr;
                            },
                            commitPartialCopy () {
                                const sel = this.copySelected || [];
                                const parts = this.copyPieces || [];
                                const out = [];
                                for (let i = 0; i < parts.length; i++) if (sel.indexOf(parts[i].i) >= 0) out.push(parts[i].text);
                                this.copyOpen = false;
                                if (!out.length) return void (0, _api.toast)('请先点选要复制的片段');
                                this.copyText(out.join(''), '已复制 ' + out.length + ' 段');
                            },
                            closePartialCopy () { this.copyOpen = false; },
                            doCopyOne () {
                                const m = this.menuData;
                                this.closeMenu();
                                if (!m) return;
                                this.copyText(String(m.repeatText || m.body || ''));
                            },
                            doPartialCopyOne () {
                                const m = this.menuData;
                                this.closeMenu();
                                if (!m) return;
                                this.openPartialCopy(String(m.repeatText || m.body || ''), '部分复制');
                            },
                            multiSelectedTexts () {
                                const ids = this.multiSel || [];
                                const list = this.messages || [];
                                const out = [];
                                for (let i = 0; i < list.length; i++) {
                                    const m = list[i];
                                    if (!m || ids.indexOf(String(m.id || '')) < 0) continue;
                                    const t = String(m.repeatText || m.body || '').trim();
                                    if (t) out.push(t);
                                }
                                return out;
                            },
                            doMultiCopy () {
                                const texts = this.multiSelectedTexts();
                                if (!texts.length) return void (0, _api.toast)('所选消息没有文字');
                                this.cancelMulti();
                                this.copyText(texts.join('\n'), '已复制 ' + texts.length + ' 条');
                            },
                            doMultiPartialCopy () {
                                const texts = this.multiSelectedTexts();
                                if (!texts.length) return void (0, _api.toast)('所选消息没有文字');
                                this.cancelMulti();
                                this.openPartialCopy(texts.join('\n'), '部分复制（' + texts.length + ' 条）');
                            },
                            doMultiTranslate () {
                                const texts = this.multiSelectedTexts();
                                if (!texts.length) return void (0, _api.toast)('所选消息没有文字');
                                const raw = texts.join('\n').slice(0, 1200);
                                this.cancelMulti();
                                this.transText = raw;
                                this.transResult = '翻译中…';
                                this.transBusy = true;
                                this.transOpen = true;
                                const self = this;
                                (0, _api.post)('/api/watch/translate', { text: raw, tt: 0 }, (err, obj)=>{
                                    self.transBusy = false;
                                    if (err) { self.transResult = err.msg || '翻译失败'; return; }
                                    self.transResult = String((obj && obj.text) || '翻译失败');
                                });
                            },
                            doMultiRepeat () {
                                const texts = this.multiSelectedTexts();
                                if (!texts.length) return void (0, _api.toast)('所选消息没有文字');
                                if (this.sending) return;
                                this.cancelMulti();
                                this.sending = true;
                                const self = this;
                                (0, _api.post)('/api/watch/send-batch', {
                                    conversationId: this.cid,
                                    texts: texts,
                                    tt: 0
                                }, (err)=>{
                                    self.sending = false;
                                    if (err) return void (0, _api.toast)(err.msg || '复读失败');
                                    (0, _api.toast)('已复读 ' + texts.length + ' 条');
                                    self.followBottom = true;
                                    self.quickRefresh();
                                    self.scrollBottom();
                                });
                            },
                            doMultiRepeatBatchInput () {
                                const texts = this.multiSelectedTexts();
                                if (!texts.length) return void (0, _api.toast)('所选消息没有文字');
                                this.cancelMulti();
                                this.multiRepeatText = texts.join('\n').slice(0, 1200);
                                if (void 0 !== __webpack_require__.g) {
                                    __webpack_require__.g.__imeText = '3';
                                    __webpack_require__.g.__imeLabel = '连发轮数(1-10)';
                                    __webpack_require__.g.__imeFor = 'multirepeat';
                                    __webpack_require__.g.__imeResult = null;
                                }
                                (0, _api.go)('Ime');
                            },
                            doMultiRepeatBatch (roundText) {
                                const text = String(this.multiRepeatText || '').trim();
                                if (!text || this.sending) return;
                                let n = parseInt(String(roundText || ''), 10);
                                if (!isFinite(n) || n <= 0) n = 1;
                                if (n > 10) n = 10;
                                const texts = [];
                                for (let i = 0; i < n; i++) texts.push(text);
                                if (texts.length > 30) texts.length = 30;
                                this.sending = true;
                                const self = this;
                                (0, _api.post)('/api/watch/send-batch', {
                                    conversationId: this.cid,
                                    texts: texts,
                                    tt: 0
                                }, (err)=>{
                                    self.sending = false;
                                    if (err) return void (0, _api.toast)(err.msg || '连发失败');
                                    (0, _api.toast)('已连续发送 ' + texts.length + ' 条');
                                    self.followBottom = true;
                                    self.quickRefresh();
                                    self.scrollBottom();
                                });
                            },
                            tagOf (m) {
                                let tag = (0, _api.msgTag)(m);
                                if (m && 'out' === m.direction) {
                                    if ('failed' === m.status) tag = (tag || '') + ' 失败';
                                    else if ('recalled' === m.status) tag = (tag || '') + ' 已撤回';
                                }
                                return tag;
                            },
                            replyOf (m) {
                                const s = String(m && m.replySender || '').trim();
                                let p = String(m && m.replyPreview || '').replace(/\s+/g, ' ').trim();
                                const fn = String(m && m.replyFilename || '');
                                if (fn && p.indexOf(fn) < 0) p = '[文件] ' + fn;
                                if (p.length > 30) p = p.slice(0, 30) + '…';
                                if (s && p) return s.slice(0, 10) + '：' + p;
                                if (p) return '引用：' + p;
                                return '引用消息';
                            },
                            openReplyDetail (item) {
                                if (!item) return;
                                const s = String(item.replySenderName || item.replySender || '').trim();
                                let txt = String(item.replyPreview || item.replyText || '').replace(/\s+/g, ' ').trim();
                                txt = txt.replace(/^引用[:：]?/, '');
                                const ci = txt.indexOf('：');
                                if (ci >= 0 && s && txt.slice(0, ci) === s.slice(0, 10)) txt = txt.slice(ci + 1).trim();
                                const fn = String(item.replyFilename || '');
                                if (fn && txt.indexOf(fn) < 0) txt = '[文件] ' + fn;
                                this.replyDetailTitle = '引用详情';
                                this.replyDetailSender = s ? ('来源：' + s) : '';
                                this.replyDetailText = txt ? ('内容：' + txt) : '内容：引用消息';
                                const bits = [];
                                const mt = String(item.replyMsgType || '');
                                if (mt) bits.push('类型：' + mt);
                                const rid = String(item.replyId || '');
                                if (rid) bits.push('ID：' + rid.slice(0, 16));
                                this.replyDetailMeta = bits.join(' · ');
                                this.replyDetailItem = item;
                                this.replyDetailOpen = true;
                            },
                            openReplyDetailDraft () {
                                this.openReplyDetail({
                                    replyId: this.replyId,
                                    replySenderName: this.replySender,
                                    replyPreview: this.replyPreview,
                                    replyFilename: this.replyFilename,
                                    replyMsgType: this.replyMsgType
                                });
                            },
                            closeReplyDetail () {
                                this.replyDetailOpen = false;
                                this.replyDetailItem = null;
                            },
                            locateReplyDetail () {
                                const item = this.replyDetailItem;
                                this.closeReplyDetail();
                                if (item) this.jumpToReply(item);
                            },
                            onListScroll (e) {
                                if (e && 1 === e.scrollState) this.followBottom = false;
                            },
                            onListBottom () {
                                this.followBottom = true;
                                this.clearUnread();
                            },
                            scrollBottom () {
                                this.clearUnread();
                                const last = this.messages.length - 1;
                                if (last < 0) return;
                                // 合并短时间内的多次滚动请求，只保留最后一次，避免定时器堆积。
                                if (scrollTimer) clearTimeout(scrollTimer);
                                scrollTimer = setTimeout(()=>{
                                    scrollTimer = 0;
                                    try {
                                        const el = this.$element('msgList');
                                        if (el && el.scrollTo) return void el.scrollTo({
                                            index: last,
                                            behavior: 'instant'
                                        });
                                        if (el && el.scrollBy) el.scrollBy({
                                            top: 99999,
                                            behavior: 'instant'
                                        });
                                    } catch (e) {}
                                }, 120);
                            },
                            refresh () {
                                this.loadTitle();
                                this.loadInitial();
                            },
                            openGroup () {
                                (0, _api.go)('Group', {
                                    cid: this.cid,
                                    title: this.ctitle
                                });
                            },
                            goBack () {
                                (0, _api.back)();
                            },
                            openMembers () {
                                if ('group' !== this.cscope) return void this.openPeerProfile();
                                (0, _api.go)('Members', {
                                    cid: this.cid
                                });
                            },
                            openPeerProfile () {
                                const peer = String(this.cid || '').split(':').slice(1).join(':');
                                if (!peer) return void (0, _api.toast)('拿不到对方资料');
                                (0, _api.go)('Profile', {
                                    cid: this.cid,
                                    openid: peer,
                                    name0: this.ctitle,
                                    scope: 'c2c'
                                });
                            },
                            openProfile (item) {
                                if (!item) return;
                                const openid = String(item.senderOpenid || '');
                                if (!openid) return void (0, _api.toast)('这个人没有开放资料');
                                (0, _api.go)('Profile', {
                                    cid: this.cid,
                                    openid,
                                    name0: item.senderName || '',
                                    avatar0: item.avatar || '',
                                    scope: 'group'
                                });
                            },
                            onAvaErr (item) {
                                if (item) item.avatar = '';
                            },
                            tapAt (seg) {
                                if (!seg || !seg.isAt) return;
                                if (seg.isMe) return void (0, _api.toast)('这条消息 @ 了你');
                                const name = String(seg.name || '');
                                const open = (openid)=>{
                                    if (!openid) return void (0, _api.toast)('未找到 @' + name + ' 的成员资料');
                                    (0, _api.go)('Profile', {
                                        cid: this.cid,
                                        openid: openid,
                                        name0: name,
                                        scope: this.cscope
                                    });
                                };
                                if (seg.openid) return open(seg.openid);
                                if ('group' !== this.cscope) return void (0, _api.toast)('未找到 @' + name + ' 的资料');
                                (0, _api.get)('/api/watch/members', {
                                    conversationId: this.cid
                                }, (err, obj)=>{
                                    if (!err && obj && Array.isArray(obj.members)) {
                                        for (let i = 0; i < obj.members.length; i++) {
                                            const m = obj.members[i] || {};
                                            const mn = String(m.name || '');
                                            if (mn === name || '@' + mn === name) return open(String(m.openid || ''));
                                        }
                                    }
                                    open('');
                                });
                            },
                            consumeAt () {
                                (0, _api.sget)('qq_at', (v)=>{
                                    if (!v) return;
                                    (0, _api.sdel)('qq_at');
                                    const i = v.indexOf('|');
                                    const openid = i >= 0 ? v.substring(0, i) : v;
                                    const name = i >= 0 ? v.substring(i + 1) : '';
                                    if (!openid) return;
                                    this.atOpenid = openid;
                                    this.atName = name;
                                    this.draft = this.draft + '@' + (name || '成员') + ' ';
                                    (0, _api.toast)('已选择 @' + (name || '成员'));
                                    this.openKeyboard();
                                });
                            },
                            openKeyboard () {
                                this.saveDraft();
                                this.emojiOpen = false;
                                if (void 0 !== __webpack_require__.g) {
                                    __webpack_require__.g.__imeText = this.draft || '';
                                    __webpack_require__.g.__imeLabel = '发给 ' + (this.ctitle || '');
                                    __webpack_require__.g.__imeResult = null;
                                }
                                (0, _api.go)('Ime');
                                // 私聊「正在输入中」：仅 C2C 生效（QQ 官方限制），8 秒节流。
                                // 延迟到切页后发，且不挂响应式 this，避免影响进页/输入法渲染。
                                if ('c2c' === this.cscope && this.cid) {
                                    const nowT = Date.now();
                                    if (!lastTypingAt || nowT - lastTypingAt > 8000) {
                                        lastTypingAt = nowT;
                                        const typingCid = this.cid;
                                        setTimeout(()=>{
                                            try {
                                                (0, _api.post)('/api/watch/typing', { conversationId: typingCid, tt: 0 }, ()=>{});
                                            } catch (e) {}
                                        }, 300);
                                    }
                                }
                            },
                            setEmojiPage (p) {
                                const pages = this.emojiPages || [];
                                if (!pages.length) return;
                                const i = (p % pages.length + pages.length) % pages.length;
                                this.emojiPage = i;
                                this.activeEmojiRows = pages[i] || [];
                                this.emojiPageLabel = String(i + 1) + '/' + String(pages.length);
                            },
                            emojiPrev () {
                                this.setEmojiPage(this.emojiPage - 1);
                            },
                            emojiNext () {
                                this.setEmojiPage(this.emojiPage + 1);
                            },
                            openEmoji () {
                                this.emojiOpen = !this.emojiOpen;
                                this.emojiBottom = 72;
                                this.layout();
                            },
                            closeEmoji () {
                                this.emojiOpen = false;
                            },
                            tapEmoji (code) {
                                if (!code) return;
                                if (this.draft.length > 160) return void (0, _api.toast)('太长了');
                                this.draft = this.draft + code;
                                this.saveDraft();
                            },
                            tapButton (item, b) {
                                if (!b) return;
                                (0, _api.post)('/api/watch/buttons/click', {
                                    conversationId: this.cid,
                                    label: b.label || '',
                                    data: b.data || '',
                                    tt: 0
                                }, (err)=>{
                                    if (err) return void (0, _api.toast)(err.msg || '操作失败');
                                    (0, _api.toast)('已点击：' + (b.label || ''));
                                    this.quickRefresh();
                                });
                            },
                            toggleAtAll () {
                                if ('group' !== this.cscope) return;
                                this.atAll = !this.atAll;
                                (0, _api.toast)(this.atAll ? '@全体成员：每个群每天只能用 1 次' : '已取消 @全体');
                            },
                            sendDraft () {
                                const text = String(this.draft || '').trim();
                                if (!text) return void this.openKeyboard();
                                this.send(text);
                            },
                            send (text) {
                                if (this.sending) return;
                                this.sending = true;
                                const mentions = [];
                                if (this.atOpenid) mentions.push({
                                    openid: this.atOpenid,
                                    name: this.atName || ''
                                });
                                if (this.atAll) mentions.push({
                                    openid: 'everyone',
                                    name: '全体成员'
                                });
                                (0, _api.post)('/api/watch/send', {
                                    conversationId: this.cid,
                                    text: text,
                                    replyTo: this.replyId || null,
                                    mentions: mentions,
                                    tt: 0,
                                    how: 'vela'
                                }, (err)=>{
                                    this.sending = false;
                                    if (err) {
                                        if ('AUTH' === err.code) return void (0, _api.replace)('Login');
                                        (0, _api.toast)(err.msg || '发送失败');
                                        return;
                                    }
                                    this.draft = '';
                                    this.saveDraft();
                                    this.clearReply();
                                    this.atOpenid = '';
                                    this.atName = '';
                                    this.atAll = false;
                                    this.layout();
                                    this.followBottom = true;
                                    this.quickRefresh();
                                    this.scrollBottom();
                                });
                            },
                            clearReply () {
                                this.replyId = '';
                                this.replySender = '';
                                this.replyPreview = '';
                                this.layout();
                            },
                            openMenu (item) {
                                if (!item) return;
                                this.menuData = item;
                                this.menuTitle = (item.body || '').slice(0, 16);
                                this.menuCanRecall = 'sent' === item.status && (item.out || 'group' === this.cscope);
                                this.menuCanRecallEdit = 'sent' === item.status && !!item.out && !!(item.repeatText && String(item.repeatText).trim());
                                this.menuCanResend = item.out && 'failed' === item.status;
                                this.menuCanAt = !item.out && !!item.senderOpenid;
                                this.menuHasImage = !!item.imgUrl;
                                this.menuHasForward = 'forward' === String(item.msgType || '');
                                this.menuHasReply = !!item.hasReply;
                                this.menuCanRepeat = !!(item.repeatText && String(item.repeatText).trim());
                                this.menuSenderName = String(item.senderName || (item.out ? '我' : '对方'));
                                this.menuHasReply = !!item.hasReply;
                                this.menuOpen = true;
                            },
                            jumpToReply (item) {
                                if (!item) return;
                                const list = this.messages || [];
                                let target = -1;
                                const rid = String(item.replyId || '');
                                if (rid) {
                                    for(let i = list.length - 1; i >= 0; i--)if (list[i] && list[i].id === rid) {
                                        target = i;
                                        break;
                                    }
                                }
                                if (target < 0) {
                                    let txt = String(item.replyText || '');
                                    const ci = txt.indexOf('：');
                                    if (ci >= 0) txt = txt.slice(ci + 1);
                                    txt = txt.replace(/^引用[:：]?/, '').replace(/…$/, '').trim();
                                    const sender = String(item.replySenderName || '').trim();
                                    const key = txt.slice(0, 10);
                                    for(let i = list.length - 1; i >= 0; i--){
                                        const m = list[i];
                                        if (!m || m.id === item.id) continue;
                                        const body = String(m.body || '');
                                        const okText = key ? body.indexOf(key) >= 0 : false;
                                        const okSender = !sender || String(m.senderName || '').indexOf(sender) >= 0 || sender.indexOf(String(m.senderName || '')) >= 0;
                                        if (okText && okSender) {
                                            target = i;
                                            break;
                                        }
                                    }
                                }
                                if (target < 0) return void (0, _api.toast)('原消息不在当前列表');
                                this.hlId = list[target].id;
                                try {
                                    const el = this.$element('msgList');
                                    if (el && el.scrollTo) el.scrollTo({
                                        index: target,
                                        behavior: 'smooth'
                                    });
                                    else if (el && el.scrollBy) el.scrollBy({
                                        top: -99999,
                                        behavior: 'smooth'
                                    });
                                } catch (e) {}
                                this.markHighlight(target);
                            },
                            markHighlight (index) {
                                const list = this.messages || [];
                                this.messages = list.map(function(m, i) {
                                    return Object.assign({}, m, {
                                        hl: i === index
                                    });
                                });
                                setTimeout(()=>{
                                    this.messages = (this.messages || []).map(function(m) {
                                        return Object.assign({}, m, {
                                            hl: false
                                        });
                                    });
                                }, 1500);
                            },
                            doJumpReply () {
                                const item = this.menuData;
                                this.closeMenu();
                                if (item) setTimeout(()=>this.jumpToReply(item), 60);
                            },
                            jumpToReply (item) {
                                if (!item) return;
                                const list = this.messages || [];
                                let target = -1;
                                const rid = String(item.replyId || '');
                                if (rid) {
                                    for(let i = list.length - 1; i >= 0; i--)if (list[i] && list[i].id === rid) {
                                        target = i;
                                        break;
                                    }
                                }
                                if (target < 0) {
                                    let txt = String(item.replyText || '');
                                    const ci = txt.indexOf('：');
                                    if (ci >= 0) txt = txt.slice(ci + 1);
                                    txt = txt.replace(/^引用[:：]?/, '').replace(/…$/, '').trim();
                                    const sender = String(item.replySenderName || '').trim();
                                    const key = txt.slice(0, 10);
                                    for(let i = list.length - 1; i >= 0; i--){
                                        const m = list[i];
                                        if (!m || m.id === item.id) continue;
                                        const body = String(m.body || '');
                                        const okText = key ? body.indexOf(key) >= 0 : false;
                                        const okSender = !sender || String(m.senderName || '').indexOf(sender) >= 0 || sender.indexOf(String(m.senderName || '')) >= 0;
                                        if (okText && okSender) {
                                            target = i;
                                            break;
                                        }
                                    }
                                }
                                if (target < 0) return void (0, _api.toast)('原消息不在当前列表');
                                this.hlId = list[target].id;
                                try {
                                    const el = this.$element('msgList');
                                    if (el && el.scrollTo) el.scrollTo({
                                        index: target,
                                        behavior: 'smooth'
                                    });
                                    else if (el && el.scrollBy) el.scrollBy({
                                        top: -99999,
                                        behavior: 'smooth'
                                    });
                                } catch (e) {}
                                this.markHighlight(target);
                            },
                            markHighlight (index) {
                                const list = this.messages || [];
                                this.messages = list.map(function(m, i) {
                                    return Object.assign({}, m, {
                                        hl: i === index
                                    });
                                });
                                setTimeout(()=>{
                                    this.messages = (this.messages || []).map(function(m) {
                                        return Object.assign({}, m, {
                                            hl: false
                                        });
                                    });
                                }, 1500);
                            },
                            doJumpReply () {
                                const item = this.menuData;
                                this.closeMenu();
                                if (item) setTimeout(()=>this.jumpToReply(item), 60);
                            },
                            doViewImage () {
                                const item = this.menuData;
                                this.closeMenu();
                                if (item && item.imgUrl) this.viewImage(item);
                            },
                            viewImage (item, pic) {
                                const p = pic || null;
                                if (p && p.isVideoCover) item = p;
                                if (!item || (!item.imgUrl && !p)) return;
                                if (item.isVideoCover || (p && p.isGif) || (!p && item.isGif)) {
                                    var mid = String(item.mid || p && p.mid || '');
                                    var vidx = String(p && void 0 !== p.idx && p.idx >= 0 ? p.idx : (void 0 !== item.vidIdx && item.vidIdx >= 0 ? item.vidIdx : (void 0 !== item.imgIdx && item.imgIdx >= 0 ? item.imgIdx : 0)));
                                    (0, _api.go)('Viewer', {
                                        mode: 'seq',
                                        mid: mid,
                                        idx: vidx,
                                        seqUrl: encodeURIComponent('/api/watch/video-seq/' + mid + '/' + vidx)
                                    });
                                    return;
                                }
                                var src = p ? String(p.origSrc || p.src) : String(item.imgUrl).replace('/api/watch/media/', '/api/watch/orig/');
                                (0, _api.go)('Viewer', {
                                    src: encodeURIComponent(src)
                                });
                            },
                            closeMenu () {
                                this.menuOpen = false;
                                this.menuData = null;
                            },
                            noop () {},
                            doReply () {
                                const m = this.menuData;
                                if (!m) return;
                                this.replyId = m.mid;
                                this.replySender = m.senderName || (m.out ? '我' : '对方');
                                let rfn = String(m.replyFilename || '');
                                const rkind = String(m.msgType || '');
                                if (!rfn && ('file' === rkind || 'file' === String(m.tag || ''))) {
                                    const fa = ((m.attachments || []).find((a)=>a && 'file' === String(a.kind || ''))) || {};
                                    rfn = String(fa.filename || '');
                                }
                                this.replyFilename = rfn;
                                this.replyMsgType = rkind;
                                this.replyPreview = rfn ? ('[文件] ' + rfn) : String(m.body || '').slice(0, 40);
                                this.closeMenu();
                                this.openKeyboard();
                            },
                            doAt () {
                                const m = this.menuData;
                                if (!m || !m.senderOpenid) return;
                                this.atOpenid = m.senderOpenid;
                                this.atName = m.senderName;
                                this.draft = this.draft + '@' + (m.senderName || '成员') + ' ';
                                this.closeMenu();
                                this.openKeyboard();
                            },
                            doRepeat () {
                                const m = this.menuData;
                                this.closeMenu();
                                if (!m) return;
                                const raw = String(m.repeatText || '').trim();
                                if (!raw) return void (0, _api.toast)('这条消息无法复读');
                                // 复读 = 原样再发一遍：清掉残留的引用/@，避免带上上一条的状态
                                this.replyId = '';
                                this.replySender = '';
                                this.replyPreview = '';
                                this.atOpenid = '';
                                this.atName = '';
                                this.atAll = false;
                                this.send(raw);
                            },
                            doTranslate () {
                                const m = this.menuData;
                                this.closeMenu();
                                if (!m) return;
                                const raw = String(m.repeatText || m.body || '').trim();
                                if (!raw) return void (0, _api.toast)('这条消息没有文字');
                                this.transText = raw;
                                this.transResult = '翻译中…';
                                this.transBusy = true;
                                this.transOpen = true;
                                const self = this;
                                (0, _api.post)('/api/watch/translate', { text: raw, tt: 0 }, (err, obj)=>{
                                    self.transBusy = false;
                                    if (err) { self.transResult = err.msg || '翻译失败'; return; }
                                    self.transResult = String((obj && obj.text) || '翻译失败');
                                });
                            },
                            closeTrans () { this.transOpen = false; },
                            doSavePhrase () {
                                const m = this.menuData;
                                this.closeMenu();
                                if (!m) return;
                                const raw = String(m.repeatText || m.body || '').trim();
                                if (!raw) return void (0, _api.toast)('这条消息没有文字');
                                const arr = this.phrases.slice();
                                if (arr.indexOf(raw) < 0) arr.push(raw);
                                this.savePhrases(arr.slice(0, 30));
                                (0, _api.toast)('已存为快捷语');
                            },
                            doRepeatBatchInput () {
                                const m = this.menuData;
                                this.closeMenu();
                                if (!m) return;
                                const raw = String(m.repeatText || m.body || '').trim();
                                if (!raw) return void (0, _api.toast)('这条消息没有文字');
                                this.repeatCountText = raw;
                                if (void 0 !== __webpack_require__.g) {
                                    __webpack_require__.g.__imeText = '3';
                                    __webpack_require__.g.__imeLabel = '连发次数(1-30)';
                                    __webpack_require__.g.__imeFor = 'repeatcount';
                                    __webpack_require__.g.__imeResult = null;
                                }
                                (0, _api.go)('Ime');
                            },
                            doRepeatBatch (countText) {
                                const raw = String(this.repeatCountText || '').trim();
                                if (!raw) return;
                                let n = parseInt(String(countText || ''), 10);
                                if (!isFinite(n) || n <= 0) n = 1;
                                if (n > 30) n = 30;
                                if (this.sending) return;
                                this.sending = true;
                                const self = this;
                                (0, _api.post)('/api/watch/send-batch', {
                                    conversationId: this.cid,
                                    text: raw,
                                    count: n,
                                    tt: 0
                                }, (err)=>{
                                    self.sending = false;
                                    if (err) return void (0, _api.toast)(err.msg || '连发失败');
                                    (0, _api.toast)('已连发 ' + n + ' 条');
                                    self.followBottom = true;
                                    self.quickRefresh();
                                    self.scrollBottom();
                                });
                            },
                            doAiReplyInput () {
                                const m = this.menuData;
                                this.closeMenu();
                                if (!m) return;
                                this.aiReplyMid = String(m.mid || m.id || '');
                                if (!this.aiReplyMid) return void (0, _api.toast)('这条消息无法 AI 回复');
                                if (void 0 !== __webpack_require__.g) {
                                    __webpack_require__.g.__imeText = '5';
                                    __webpack_require__.g.__imeLabel = '上下文条数(1-40)';
                                    __webpack_require__.g.__imeFor = 'aireplyctx';
                                    __webpack_require__.g.__imeResult = null;
                                }
                                (0, _api.go)('Ime');
                            },
                            doAiReply (countText) {
                                const mid = String(this.aiReplyMid || '');
                                if (!mid) return;
                                let n = parseInt(String(countText || ''), 10);
                                if (!isFinite(n) || n <= 0) n = 5;
                                if (n > 40) n = 40;
                                this.ctxCountText = String(n);
                                this.aiReplyText = 'AI 思考中…';
                                this.aiReplyBusy = true;
                                this.aiReplyOpen = true;
                                const self = this;
                                (0, _api.post)('/api/watch/ai-reply', { messageId: mid, contextCount: n, tt: 0 }, (err, obj)=>{
                                    self.aiReplyBusy = false;
                                    if (err) { self.aiReplyText = err.msg || 'AI 回复失败'; return; }
                                    self.aiReplyText = String((obj && obj.text) || 'AI 回复失败');
                                });
                            },
                            closeAiReply () { this.aiReplyOpen = false; },
                            sendAiReply () {
                                const text = String(this.aiReplyText || '').trim();
                                if (!text || this.aiReplyBusy) return;
                                if (/失败|思考中|请先在/.test(text)) return void (0, _api.toast)('AI 回复不可用');
                                this.aiReplyOpen = false;
                                this.replyId = '';
                                this.replySender = '';
                                this.replyPreview = '';
                                this.atOpenid = '';
                                this.atName = '';
                                this.atAll = false;
                                this.send(text);
                            },
                            aiSummarize () {
                                if (!this.multiSel.length) return void (0, _api.toast)('请先选择消息');
                                const ids = this.multiSel.slice();
                                const list = this.messages || [];
                                const items = [];
                                for(let i = 0; i < list.length; i++){
                                    const m = list[i];
                                    if (!m || ids.indexOf(String(m.id || '')) < 0) continue;
                                    const t = String(m.repeatText || m.body || '');
                                    if (t.trim()) items.push({ sender: String(m.senderName || (m.out ? '我' : '')), text: t.trim().slice(0, 500) });
                                }
                                if (!items.length) return void (0, _api.toast)('所选消息无文字内容');
                                this.cancelMulti();
                                this.summaryText = 'AI 总结中…';
                                this.summaryBusy = true;
                                this.summaryOpen = true;
                                const self = this;
                                (0, _api.post)('/api/watch/summarize', { items: items, tt: 0 }, (err, obj)=>{
                                    self.summaryBusy = false;
                                    if (err) { self.summaryText = err.msg || '总结失败'; return; }
                                    self.summaryText = String((obj && obj.text) || '总结失败');
                                });
                            },
                            closeSummary () { this.summaryOpen = false; },

                            /* ── 快捷语（最近使用 / 修改 / 多选发送 / 删除） ── */
                            loadPhrases() {
                                const self = this;
                                (0, _api.sget)('qq_phrases', (raw) => {
                                    try {
                                        const arr = JSON.parse(String(raw || '[]'));
                                        self.phrases = Array.isArray(arr) ? arr.slice(0, 30).map(String) : [];
                                    } catch (e) {
                                        self.phrases = [];
                                    }
                                    self.refreshPhraseRecent();
                                });
                            },
                            savePhrases(arr) {
                                this.phrases = arr.slice(0, 30);
                                (0, _api.sset)('qq_phrases', JSON.stringify(this.phrases), () => {});
                                this.refreshPhraseRecent();
                            },
                            loadPhraseUse() {
                                const self = this;
                                (0, _api.sget)('qq_phrase_use', (raw) => {
                                    try {
                                        const o = JSON.parse(String(raw || '{}'));
                                        self.phraseUse = o && typeof o === 'object' && !Array.isArray(o) ? o : {};
                                    } catch (e) {
                                        self.phraseUse = {};
                                    }
                                    self.refreshPhraseRecent();
                                });
                            },
                            savePhraseUse() {
                                const keys = Object.keys(this.phraseUse);
                                if (keys.length > 60) {
                                    keys.sort((a, b) => ((this.phraseUse[b] || {}).at || 0) - ((this.phraseUse[a] || {}).at || 0));
                                    const kept = {};
                                    for (const k of keys.slice(0, 60)) kept[k] = this.phraseUse[k];
                                    this.phraseUse = kept;
                                }
                                (0, _api.sset)('qq_phrase_use', JSON.stringify(this.phraseUse), () => {});
                            },
                            refreshPhraseRecent() {
                                const use = this.phraseUse || {};
                                const arr = Object.keys(use).filter(t => use[t] && use[t].at && this.phrases.indexOf(t) >= 0);
                                arr.sort((a, b) => (use[b].at || 0) - (use[a].at || 0));
                                this.phraseRecent = arr.slice(0, 5);
                            },
                            markPhraseUse(t) {
                                const text = String(t || '');
                                if (!text) return;
                                const cur = this.phraseUse[text] || { n: 0, at: 0 };
                                this.phraseUse[text] = { n: (cur.n || 0) + 1, at: Date.now() };
                                this.savePhraseUse();
                                this.refreshPhraseRecent();
                            },
                            togglePhrase() {
                                this.emojiOpen = false;
                                this.phraseOpen = !this.phraseOpen;
                                this.favOpen = false;
                                if (!this.phraseOpen) {
                                    this.phraseMulti = false;
                                    this.phraseSel = [];
                                    this.phraseEdit = '';
                                }
                            },
                            closePhrase() {
                                this.phraseOpen = false;
                                this.phraseMulti = false;
                                this.phraseSel = [];
                                this.phraseEdit = '';
                            },
                            tapPhrase(text) {
                                if (this.phraseMulti) return void this.togglePhraseSel(text);
                                this.draft = String(this.draft || '') + String(text || '');
                                this.saveDraft();
                                this.markPhraseUse(text);
                                this.phraseOpen = false;
                                this.openKeyboard();
                            },
                            addPhraseFromInput(text) {
                                const cur = String(text || '').trim();
                                if (!cur) return;
                                const arr = this.phrases.slice();
                                if (this.phraseEdit) {
                                    const idx = arr.indexOf(this.phraseEdit);
                                    if (idx >= 0) arr[idx] = cur;
                                    else arr.push(cur);
                                    this.phraseEdit = '';
                                    (0, _api.toast)('已修改快捷语');
                                } else {
                                    if (arr.indexOf(cur) < 0) arr.push(cur);
                                    (0, _api.toast)('已保存快捷语');
                                }
                                this.savePhrases(arr);
                            },
                            addPhrase() {
                                const e = String(this.draft || '').trim();
                                const editing = this.phraseEdit;
                                if (!e && !editing) {
                                    if (void 0 !== __webpack_require__.g) {
                                        __webpack_require__.g.__imeText = '';
                                        __webpack_require__.g.__imeLabel = '新快捷语';
                                        __webpack_require__.g.__imeFor = 'phrase';
                                        __webpack_require__.g.__imeResult = null;
                                    }
                                    (0, _api.go)('Ime');
                                    return;
                                }
                                const i = this.phrases.slice();
                                if (editing) {
                                    const idx = i.indexOf(editing);
                                    if (idx >= 0) i[idx] = e || editing;
                                    this.phraseEdit = '';
                                    (0, _api.toast)('已修改快捷语');
                                } else {
                                    if (i.indexOf(e) < 0) i.push(e);
                                    (0, _api.toast)('已保存快捷语');
                                }
                                this.savePhrases(i);
                            },
                            editPhrase(text) {
                                const t = String(text || '');
                                if (!t || this.phraseMulti) return;
                                this.phraseEdit = t;
                                if (void 0 !== __webpack_require__.g) {
                                    __webpack_require__.g.__imeText = t;
                                    __webpack_require__.g.__imeLabel = '修改快捷语';
                                    __webpack_require__.g.__imeFor = 'phrase_edit';
                                    __webpack_require__.g.__imeResult = null;
                                }
                                (0, _api.go)('Ime');
                            },
                            togglePhraseMulti() {
                                this.phraseMulti = !this.phraseMulti;
                                this.phraseSel = [];
                                this.phraseEdit = '';
                            },
                            togglePhraseSel(text) {
                                const t = String(text || '');
                                const i = this.phraseSel.indexOf(t);
                                if (i >= 0) this.phraseSel.splice(i, 1);
                                else this.phraseSel.push(t);
                            },
                            sendPhraseMerged() {
                                const sel = this.phraseSel.slice();
                                if (!sel.length) return void (0, _api.toast)('请先勾选快捷语');
                                const ordered = this.phrases.filter(p => sel.indexOf(p) >= 0);
                                if (this.sending) return void (0, _api.toast)('正在发送');
                                for (const t of ordered) this.markPhraseUse(t);
                                this.phraseMulti = false;
                                this.phraseSel = [];
                                this.phraseOpen = false;
                                this.send(ordered.join(' '));
                            },
                            sendPhraseEach() {
                                const sel = this.phraseSel.slice();
                                if (!sel.length) return void (0, _api.toast)('请先勾选快捷语');
                                const ordered = this.phrases.filter(p => sel.indexOf(p) >= 0);
                                if (this.sending) return void (0, _api.toast)('正在发送');
                                for (const t of ordered) this.markPhraseUse(t);
                                this.phraseMulti = false;
                                this.phraseSel = [];
                                this.phraseOpen = false;
                                this.sending = true;
                                (0, _api.post)('/api/watch/send-batch', {
                                    conversationId: this.cid,
                                    texts: ordered
                                }, (err) => {
                                    this.sending = false;
                                    if (err) return void (0, _api.toast)(err.msg || '发送失败');
                                    this.followBottom = true;
                                    this.quickRefresh();
                                    this.scrollBottom();
                                });
                            },
                            delPhraseMulti() {
                                const sel = this.phraseSel.slice();
                                if (!sel.length) return void (0, _api.toast)('请先勾选快捷语');
                                this.savePhrases(this.phrases.filter(p => sel.indexOf(p) < 0));
                                this.phraseMulti = false;
                                this.phraseSel = [];
                                (0, _api.toast)('已删除 ' + sel.length + ' 条');
                            },
                            delPhrase(text) {
                                const i = this.phrases.filter(n => n !== text);
                                this.savePhrases(i);
                                (0, _api.toast)('已删除');
                            },
                            loadDraft() {
                                const self = this;
                                const cid = String(this.cid || '');
                                if (!cid) return;
                                (0, _api.sget)('qq_drafts', (raw) => {
                                    try {
                                        const o = JSON.parse(String(raw || '{}'));
                                        self.drafts = o && typeof o === 'object' && !Array.isArray(o) ? o : {};
                                        self.draft = String(self.drafts[cid] || '');
                                    } catch (e) {
                                        self.drafts = {};
                                    }
                                });
                            },
                            saveDraft() {
                                const cid = String(this.cid || '');
                                if (!cid) return;
                                this.drafts[cid] = String(this.draft || '');
                                const keys = Object.keys(this.drafts).filter(k => this.drafts[k]);
                                if (keys.length > 30) {
                                    const keep = {};
                                    keep[cid] = this.drafts[cid];
                                    keys.filter(k => k !== cid).slice(-29).forEach(k => keep[k] = this.drafts[k]);
                                    this.drafts = keep;
                                }
                                (0, _api.sset)('qq_drafts', JSON.stringify(this.drafts), () => {});
                            },
                            /* ── 图片收藏 / 图片最近使用 / 多选发送与删除 ── */
                            loadImgUse() {
                                const self = this;
                                (0, _api.sget)('qq_img_use', (raw) => {
                                    try {
                                        const o = JSON.parse(String(raw || '{}'));
                                        self.imgUse = o && typeof o === 'object' && !Array.isArray(o) ? o : {};
                                    } catch (e) { self.imgUse = {}; }
                                    self.refreshImgRecent();
                                });
                            },
                            saveImgUse() {
                                const keys = Object.keys(this.imgUse);
                                if (keys.length > 60) {
                                    keys.sort((a, b) => ((this.imgUse[b] || {}).at || 0) - ((this.imgUse[a] || {}).at || 0));
                                    const kept = {};
                                    for (const k of keys.slice(0, 60)) kept[k] = this.imgUse[k];
                                    this.imgUse = kept;
                                }
                                (0, _api.sset)('qq_img_use', JSON.stringify(this.imgUse), () => {});
                            },
                            refreshImgRecent() {
                                const use = this.imgUse || {};
                                const arr = Object.keys(use).filter(u => use[u] && use[u].at);
                                arr.sort((a, b) => (use[b].at || 0) - (use[a].at || 0));
                                this.imgRecent = arr.slice(0, 5);
                            },
                            markImgUse(url) {
                                const u = String(url || '');
                                if (!u) return;
                                const cur = this.imgUse[u] || { n: 0, at: 0 };
                                this.imgUse[u] = { n: (cur.n || 0) + 1, at: Date.now() };
                                this.saveImgUse();
                                this.refreshImgRecent();
                            },
                            delImgUse(url) {
                                delete this.imgUse[url];
                                this.saveImgUse();
                                this.refreshImgRecent();
                            },
                            loadFavs () {
                                const self = this;
                                (0, _api.sget)('qq_favimgs', (raw)=>{
                                    try {
                                        const arr = JSON.parse(String(raw || '[]'));
                                        self.favImgs = Array.isArray(arr) ? arr.slice(0, 60) : [];
                                    } catch (e) { self.favImgs = []; }
                                    self.refreshImgRecent();
                                });
                            },
                            saveFavs (arr) {
                                this.favImgs = arr.slice(0, 60);
                                (0, _api.sset)('qq_favimgs', JSON.stringify(this.favImgs), ()=>{});
                            },
                            favCurrentImage () {
                                const m = this.menuData;
                                this.closeMenu();
                                if (!m || !m.imgUrl) return void (0, _api.toast)('这条没有图片');
                                const src = String(m.imgUrl).replace('/api/watch/media/', '/api/watch/orig/');
                                const arr = this.favImgs.slice();
                                if (arr.indexOf(src) < 0) arr.unshift(src);
                                this.saveFavs(arr);
                                this.markImgUse(src);
                                (0, _api.toast)('已收藏图片');
                            },
                            toggleFav () {
                                this.emojiOpen = false;
                                this.phraseOpen = false;
                                this.favOpen = !this.favOpen;
                                if (this.favOpen) { this.loadFavs(); this.loadImgUse(); }
                            },
                            closeFav () { this.favOpen = false; this.favMulti = false; this.favSel = []; },
                            sendFavImage (url) {
                                if (!url) return;
                                this.favOpen = false;
                                if (this.sending) return;
                                this.sending = true;
                                (0, _api.post)('/api/watch/fav-send', {
                                    conversationId: this.cid,
                                    url: String(url).replace('/api/watch/media/', '/api/watch/orig/'),
                                    replyTo: this.replyId || null,
                                    caption: String(this.draft || '').trim()
                                }, (err)=>{
                                    this.sending = false;
                                    if (err) return void (0, _api.toast)(err.msg || '发送图片失败');
                                    this.markImgUse(url);
                                    this.draft = '';
                                    this.saveDraft();
                                    this.clearReply();
                                    this.followBottom = true;
                                    this.quickRefresh();
                                    this.scrollBottom();
                                });
                            },
                            delFavImage (url) {
                                this.saveFavs(this.favImgs.filter((u)=>u !== url));
                                (0, _api.toast)('已取消收藏');
                            },
                            toggleFavMulti () {
                                this.favMulti = !this.favMulti;
                                this.favSel = [];
                            },
                            toggleFavSel (url) {
                                const i = this.favSel.indexOf(url);
                                if (i >= 0) this.favSel.splice(i, 1);
                                else if (this.favSel.length < 9) this.favSel.push(url);
                                else (0, _api.toast)('最多选 9 张');
                            },
                            favSelText (url) {
                                return this.favSel.indexOf(url) >= 0 ? '✓' : '○';
                            },
                            sendFavMulti () {
                                if (!this.favSel || !this.favSel.length) return void (0, _api.toast)('请先选择图片');
                                if (this.sending) return;
                                this.sending = true;
                                const urls = this.favSel.map((u)=>String(u).replace('/api/watch/media/', '/api/watch/orig/'));
                                const text = String(this.draft || '').trim();
                                (0, _api.post)('/api/watch/rich-multi', {
                                    conversationId: this.cid,
                                    urls: urls,
                                    text: text
                                }, (err)=>{
                                    this.sending = false;
                                    if (err) return void (0, _api.toast)(err.msg || '发送失败');
                                    for (const u of urls) this.markImgUse(u);
                                    this.favOpen = false;
                                    this.favMulti = false;
                                    this.favSel = [];
                                    this.draft = '';
                                    this.saveDraft();
                                    this.followBottom = true;
                                    this.quickRefresh();
                                    this.scrollBottom();
                                });
                            },
                            sendFavEach () {
                                if (!this.favSel || !this.favSel.length) return void (0, _api.toast)('请先选择图片');
                                if (this.sending) return;
                                const urls = this.favSel.map((u)=>String(u).replace('/api/watch/media/', '/api/watch/orig/'));
                                const text = String(this.draft || '').trim();
                                const self = this;
                                let idx = 0;
                                this.sending = true;
                                const next = () => {
                                    if (idx >= urls.length) {
                                        self.sending = false;
                                        self.favOpen = false;
                                        self.favMulti = false;
                                        self.favSel = [];
                                        self.draft = '';
                                        self.saveDraft();
                                        self.followBottom = true;
                                        self.quickRefresh();
                                        self.scrollBottom();
                                        return;
                                    }
                                    const u = urls[idx++];
                                    (0, _api.post)('/api/watch/fav-send', {
                                        conversationId: self.cid,
                                        url: u,
                                        replyTo: self.replyId || null,
                                        caption: idx === 1 ? text : ''
                                    }, (err) => {
                                        if (err) {
                                            self.sending = false;
                                            return void (0, _api.toast)(err.msg || '发送失败');
                                        }
                                        self.markImgUse(u);
                                        next();
                                    });
                                };
                                next();
                            },
                            delFavMulti () {
                                const sel = this.favSel.slice();
                                if (!sel.length) return void (0, _api.toast)('请先选择图片');
                                this.saveFavs(this.favImgs.filter((u) => sel.indexOf(u) < 0));
                                this.favMulti = false;
                                this.favSel = [];
                                (0, _api.toast)('已删除 ' + sel.length + ' 张');
                            },

                            /* ── 消息分享 ── */
                            openShare () {
                                const m = this.menuData;
                                this.closeMenu();
                                if (!m) return;
                                this.shareText = String(m.repeatText || m.body || '');
                                this.shareWithName = true;
                                this.shareAllRange = true;
                                this.shareTargetId = '';
                                this.shareOpen = true;
                                // 拉会话列表供选择目标
                                const self = this;
                                (0, _api.get)('/api/watch/conversations', {}, (err, obj)=>{
                                    if (err) { self.shareConvList = []; return; }
                                    const list = (obj && (obj.conversations || obj.groups)) || [];
                                    self.shareConvList = (Array.isArray(list) ? list : []).slice(0, 40).map((c)=>({
                                        id: String(c.id || ''),
                                        title: (0, _api.prettyTitle)(String(c.title || c.id || ''), String(c.scope || 'c2c'))
                                    })).filter((c)=>c.id && c.id !== self.cid);
                                });
                            },
                            closeShare () { this.shareOpen = false; },
                            toggleShareName () { this.shareWithName = !this.shareWithName; },
                            toggleShareRange () { this.shareAllRange = !this.shareAllRange; },
                            editShareText () {
                                if (void 0 !== __webpack_require__.g) {
                                    __webpack_require__.g.__imeText = String(this.shareText || '');
                                    __webpack_require__.g.__imeLabel = '分享内容（编辑/选择）';
                                    __webpack_require__.g.__imeFor = 'share';
                                    __webpack_require__.g.__imeResult = null;
                                }
                                this.shareOpen = false;
                                (0, _api.go)('Ime');
                            },
                            pickShareConv (id) { this.shareTargetId = id; },
                            confirmShare () {
                                const id = String(this.shareTargetId || '');
                                if (!id) return void (0, _api.toast)('请先选择目标会话');
                                let text = String(this.shareText || '').trim();
                                if (!text) return void (0, _api.toast)('没有可分享的内容');
                                if (this.shareWithName && this.menuSenderName) text = this.menuSenderName + '：' + text;
                                this.shareOpen = false;
                                if (this.sending) return;
                                this.sending = true;
                                (0, _api.post)('/api/watch/send', {
                                    conversationId: id,
                                    text: text,
                                    mentions: [],
                                    tt: 0,
                                    how: 'vela'
                                }, (err)=>{
                                    this.sending = false;
                                    if (err) return void (0, _api.toast)(err.msg || '分享失败');
                                    (0, _api.toast)('已分享');
                                });
                            },

                            /* ── 消息多选 ── */
                            startMulti () {
                                this.closeMenu();
                                this.multiMode = true;
                                this.multiSel = [];
                                this.emojiOpen = false;
                            },
                            cancelMulti () {
                                this.multiMode = false;
                                this.multiSel = [];
                                this.batchConfirmOpen = false;
                                this.forwardModeOpen = false;
                            },
                            tapMulti (id) {
                                const key = String(id || '');
                                if (!key) return;
                                const arr = this.multiSel.slice();
                                const i = arr.indexOf(key);
                                if (i >= 0) arr.splice(i, 1); else arr.push(key);
                                this.multiSel = arr;
                            },
                            isSelected (id) { return this.multiSel.indexOf(String(id || '')) >= 0; },
                            multiScreenshot () {
                                if (!this.multiSel.length) return void (0, _api.toast)('请先选择消息');
                                const ids = this.multiSel.slice();
                                const list = this.messages || [];
                                const items = [];
                                for(let i = 0; i < list.length; i++){
                                    const m = list[i];
                                    if (!m || ids.indexOf(String(m.id || '')) < 0) continue;
                                    const imgIdx = (0, _api.firstImageIndex)(m);
                                    const vidIdx = (0, _api.firstVideoIndex)(m);
                                    let media = null;
                                    if (imgIdx >= 0) media = { messageId: String(m.id || ''), index: imgIdx, kind: 'image' };
                                    else if (vidIdx >= 0) media = { messageId: String(m.id || ''), index: vidIdx, kind: 'video' };
                                    items.push({
                                        out: !!m.out,
                                        name: String(m.senderName || (m.out ? '我' : '对方')),
                                        text: String(m.repeatText || m.body || '') || (media ? '' : ((0, _api.msgTag)(m) || '[' + String(m.msgType || '消息') + ']')),
                                        time: String(m.timeText || ''),
                                        media: media
                                    });
                                }
                                if (!items.length) return void (0, _api.toast)('请先选择消息');
                                // 合成图片（内含图片/视频真实画面）并作为一条图片消息发到当前会话
                                if (this.sending) return;
                                this.sending = true;
                                const selfShot = this;
                                (0, _api.post)('/api/watch/compose', {
                                    items: items,
                                    title: this.ctitle,
                                    conversationId: this.cid
                                }, (err)=>{
                                    selfShot.sending = false;
                                    if (err) return void (0, _api.toast)(err.msg || '截图失败');
                                    selfShot.cancelMulti();
                                    selfShot.followBottom = true;
                                    selfShot.quickRefresh();
                                    selfShot.scrollBottom();
                                    (0, _api.toast)('截图已发送');
                                });
                            },
                            multiForward () {
                                if (!this.multiSel.length) return void (0, _api.toast)('请先选择消息');
                                this.forwardMessageIds = this.multiSel.slice();
                                this.forwardModeOpen = true;
                            },
                            pickMergeConv (id) { this.mergeTargetId = id; },
                            closeMerge () { this.mergeOpen = false; },
                            confirmMergeForward () {
                                if ('each' === this.forwardKind) return this.confirmEachForward();
                                const id = String(this.mergeTargetId || '');
                                if (!id) return void (0, _api.toast)('请先选择目标会话');
                                if (this.sending) return;
                                this.sending = true;
                                const items = this.mergeItems || [];
                                const title = this.ctitle ? String(this.ctitle) + '的聊天记录' : '聊天记录';
                                this.mergeOpen = false;
                                const self = this;
                                (0, _api.post)('/api/watch/forward-send', {
                                    conversationId: id,
                                    items: items,
                                    title: title,
                                    tt: 0
                                }, (err)=>{
                                    self.sending = false;
                                    if (err) return void (0, _api.toast)(err.msg || '合并转发失败');
                                    (0, _api.toast)('聊天记录已合并转发');
                                    if (id === self.cid) { self.followBottom = true; self.quickRefresh(); self.scrollBottom(); }
                                });
                            },
                            doViewForward () {
                                const item = this.menuData;
                                this.closeMenu();
                                if (!item) return;
                                const mid = String(item.mid || item.id || '');
                                this.forwardStack = [];
                                this.forwardTitle = '聊天记录';
                                this.forwardItems = [];
                                this.forwardSource = '';
                                this.forwardOpen = true;
                                if (!mid) return;
                                const self = this;
                                (0, _api.get)('/api/watch/forward', { messageId: mid }, (err, obj)=>{
                                    if (err) { self.forwardItems = [{ sender: '', text: err.msg || '展开失败', hint: '', blocks: [] }]; return; }
                                    self.forwardTitle = String((obj && obj.title) || '聊天记录');
                                    const src = String((obj && obj.source) || '');
                                    self.forwardSource = 'other' === src ? '别人发的' : '我合并的';
                                    self.applyForwardItems((obj && Array.isArray(obj.items)) ? obj.items : []);
                                });
                            },
                            applyForwardItems (arr) {
                                const out = [];
                                for(let i = 0; i < arr.length; i++){
                                    const it = arr[i] || {};
                                    const blocks = Array.isArray(it.blocks) ? it.blocks : (it.text ? [{ type: 'text', text: String(it.text) }] : []);
                                    const rich = [];
                                    for(let bi = 0; bi < blocks.length; bi++){
                                        const b = blocks[bi] || {};
                                        const type = String(b.type || 'text');
                                        if ('text' === type) {
                                            const txt = String(b.text || '');
                                            rich.push({ type: 'text', text: txt, segList: mdParseSegments(txt, []) });
                                        } else if ('image' === type) {
                                            rich.push({
                                                type: 'image',
                                                src: (0, _api.buildUrl)(String(b.proxyUrl || ''), {}),
                                                zoomUrl: (0, _api.buildUrl)(String(b.zoomUrl || b.proxyUrl || ''), {}),
                                                filename: String(b.filename || '')
                                            });
                                        } else if ('video' === type) {
                                            rich.push({
                                                type: 'video',
                                                src: (0, _api.buildUrl)(String(b.coverUrl || ''), {}),
                                                seqUrl: String(b.seqUrl || ''),
                                                filename: String(b.filename || '')
                                            });
                                        } else if ('file' === type) {
                                            rich.push({ type: 'file', label: '[文件] ' + String(b.filename || '文件') + (b.size ? ' · ' + b.size : '') });
                                        } else if ('forward' === type) {
                                            rich.push({ type: 'forward', title: String(b.title || '内嵌聊天记录'), nested: Array.isArray(b.items) ? b.items : [] });
                                        }
                                    }
                                    out.push({
                                        sender: String(it.sender || it.name || ''),
                                        text: String(it.text || ''),
                                        hint: String(it.hint || ''),
                                        blocks: rich
                                    });
                                }
                                this.forwardItems = out;
                            },
                            openForwardNested (b) {
                                const list = b && Array.isArray(b.nested) ? b.nested : [];
                                if (!list.length) return;
                                this.forwardStack.push({ title: this.forwardTitle, source: this.forwardSource, items: this.forwardItems });
                                this.forwardSource = '内嵌';
                                this.forwardTitle = String(b.title || '内嵌聊天记录');
                                this.applyForwardItems(list);
                            },
                            backForward () {
                                const prev = this.forwardStack.pop();
                                if (!prev) return;
                                this.forwardTitle = prev.title;
                                this.forwardSource = prev.source;
                                this.forwardItems = prev.items;
                            },
                            forwardTapImage (b) {
                                if (!b || !b.zoomUrl) return;
                                (0, _api.go)('Viewer', { src: encodeURIComponent(b.zoomUrl) });
                            },
                            forwardTapVideo (b) {
                                if (!b || !b.seqUrl) return;
                                // 服务端已对 seqUrl 整体编码，这里不能再编码一次（Viewer 会解码一次）
                                (0, _api.go)('Viewer', { mode: 'seq', seqUrl: b.seqUrl });
                            },
                            closeForward () { this.forwardOpen = false; },
                            doRecall () {
                                    if (this.multiMode && this.multiSel.length) {
                                        this.batchConfirmKind = 'recall';
                                        return this.doBatchConfirm();
                                    }
                                const m = this.menuData;
                                this.closeMenu();
                                if (!m) return;
                                (0, _api.post)('/api/watch/recall', {
                                    messageId: m.mid
                                }, (err)=>{
                                    if (err) return void (0, _api.toast)(err.msg || '撤回失败');
                                    (0, _api.toast)('已撤回');
                                    this.loadInitial();
                                });
                            },
                            doRecallEdit () {
                                const m = this.menuData;
                                this.closeMenu();
                                if (!m) return;
                                const raw = String(m.repeatText || '').trim();
                                (0, _api.post)('/api/watch/recall', {
                                    messageId: m.mid
                                }, (err)=>{
                                    if (err) return void (0, _api.toast)(err.msg || '撤回失败');
                                    this.replyId = '';
                                    this.replySender = '';
                                    this.replyPreview = '';
                                    this.atOpenid = '';
                                    this.atName = '';
                                    this.atAll = false;
                                    this.draft = raw;
                                    this.loadInitial();
                                    (0, _api.toast)('已撤回，可重新编辑');
                                    this.openKeyboard();
                                });
                            },
                            doResend () {
                                const m = this.menuData;
                                this.closeMenu();
                                if (!m) return;
                                (0, _api.post)('/api/watch/resend', {
                                    messageId: m.mid
                                }, (err)=>{
                                    if (err) return void (0, _api.toast)(err.msg || '重发失败');
                                    (0, _api.toast)('已重发');
                                    this.loadInitial();
                                });
                            },
                            doDelete () {
                                    if (this.multiMode && this.multiSel.length) {
                                        this.batchConfirmKind = 'delete';
                                        return this.doBatchConfirm();
                                    }
                                const m = this.menuData;
                                this.closeMenu();
                                if (!m) return;
                                (0, _api.post)('/api/watch/msg-delete', {
                                    messageId: m.mid
                                }, (err)=>{
                                    if (err) return void (0, _api.toast)(err.msg || '删除失败');
                                    this.loadInitial();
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
                                                return _vm_.goBack(evt);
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
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.openMembers(evt);
                                            },
                                            longpress: function(evt) {
                                                return _vm_.renameConv(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "h-title"
                                            ],
                                            value: function() {
                                                return _vm_.ctitle;
                                            }
                                        }
                                    }, []),
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.subTitle;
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
                                                        return _vm_.subTitle;
                                                    }
                                                }
                                            }, [])
                                        ];
                                    })
                                ]),
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return "group" === _vm_.cscope;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "h-btn-mini"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.openGroup(evt);
                                                    }
                                                },
                                                value: "管理"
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
                                                return _vm_.refresh(evt);
                                            }
                                        },
                                        value: "刷新"
                                    }
                                }, [])
                            ]),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.replyId;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "reply"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "reply-t"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.openReplyDetailDraft(evt);
                                                    }
                                                },
                                                value: function() {
                                                    return "回复 " + _vm_.replySender + "：" + (_vm_.replyPreview || _vm_.replyFilename || '引用消息');
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "reply-x"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.clearReply(evt);
                                                    }
                                                },
                                                value: "×"
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ce__("list", {
                                __vm__: _vm_,
                                __opts__: {
                                    id: "msgList",
                                    classList: [
                                        "msg-area"
                                    ],
                                    style: function() {
                                        return __webpack_require__.g.$translateStyle$("height:" + _vm_.listH + "px");
                                    },
                                    bounces: "true",
                                    events: {
                                        scroll: function(evt) {
                                            return _vm_.onListScroll(evt);
                                        },
                                        scrollbottom: function(evt) {
                                            return _vm_.onListBottom(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__cf__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        exp: function() {
                                            return _vm_.messages;
                                        },
                                        key: "$idx",
                                        value: "$item"
                                    }
                                }, function($idx, $item) {
                                    return [
                                            aiot.__ce__("list-item", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                type: "msg",
                                                classList: [
                                                    "mrow"
                                                ],
                                                style: function() {
                                                    return __webpack_require__.g.$translateStyle$("height:" + $item.rowH + "px");
                                                },
                                                events: {
                                                    click: function(evt) {
                                                        if (_vm_.multiMode) return _vm_.tapMulti($item.id);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "mrow-inner"
                                                    ],
                                                    style: function() {
                                                        return __webpack_require__.g.$translateStyle$("position:relative;height:" + $item.rowH + "px; background-color:" + ($item.hl ? "#16304a" : (_vm_.multiMode && _vm_.isSelected($item.id) ? "#1a2c3a" : "transparent")));
                                                    }
                                                }
                                            }, [
                                                aiot.__ci__({
                                                    __vm__: _vm_,
                                                    __opts__: { shown: function() { return !!$item.dupBadge; } }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: {
                                                            style: function() { return __webpack_require__.g.$translateStyle$("position:absolute;right:8px;top:" + ($item.showName ? 24 : 2) + "px;height:20px;min-width:32px;padding-left:6px;padding-right:6px;background-color:#4a9eff;border-radius:10px;align-items:center;justify-content:center;"); },
                                                            events: { click: function(evt) { return _vm_.tapDup($item, evt); } }
                                                        } }, [
                                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: {
                                                                style: function() { return __webpack_require__.g.$translateStyle$("font-size:12px;color:#ffffff;font-weight:bold;"); },
                                                                value: function() { return $item.dupBadge; }
                                                            } }, [])
                                                        ])
                                                    ];
                                                }),
                                                aiot.__ci__({
                                                    __vm__: _vm_,
                                                    __opts__: { shown: function() { return _vm_.multiMode; } }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [ _vm_.isSelected($item.id) ? "multi-check-on" : "multi-check" ]
                                                            }
                                                        }, [
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: { shown: function() { return _vm_.isSelected($item.id); } }
                                                            }, function() {
                                                                return [ aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["multi-check-t"], value: "✓" } }, []) ];
                                                            })
                                                        ])
                                                    ];
                                                }),
                                                aiot.__ci__({
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        shown: function() {
                                                            return $item.isSystem;
                                                        }
                                                    }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "sys-line"
                                                                ]
                                                            }
                                                        }, [
                                                            aiot.__ce__("text", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    classList: [
                                                                        "sys-t"
                                                                    ],
                                                                    value: function() {
                                                                        return $item.body;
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
                                                            return !$item.isSystem && !$item.out;
                                                        }
                                                    }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "line-in"
                                                                ]
                                                            }
                                                        }, [
                                                            aiot.__ce__("div", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    classList: [
                                                                        "in-row"
                                                                    ]
                                                                }
                                                            }, [
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return $item.showAva;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "ava"
                                                                                ],
                                                                                style: function() {
                                                                                    return __webpack_require__.g.$translateStyle$("margin-top:" + ($item.showName ? 24 : 0) + "px");
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.openProfile($item, evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "ava-t"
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
                                                                                                "ava-i"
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
                                                                        ])
                                                                    ];
                                                                }),
                                                                aiot.__ce__("div", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        classList: [
                                                                            "in-col"
                                                                        ]
                                                                    }
                                                                }, [
                                                                    aiot.__ci__({
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            shown: function() {
                                                                                return $item.showName;
                                                                            }
                                                                        }
                                                                    }, function() {
                                                                        return [
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "name-in"
                                                                                    ],
                                                                                    value: function() {
                                                                                        return $item.name;
                                                                                    }
                                                                                }
                                                                            }, [])
                                                                        ];
                                                                    }),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            classList: [
                                                                                "bub-in"
                                                                            ],
                                                                            style: function() {
                                                                                return __webpack_require__.g.$translateStyle$("width:" + $item.bubW + "px");
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.openMenu($item, evt);
                                                                                },
                                                                                longpress: function(evt) {
                                                                                    return _vm_.openMenu($item, evt);
                                                                                }
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ci__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                shown: function() {
                                                                                    return $item.hasReply;
                                                                                }
                                                                            }
                                                                        }, function() {
                                                                            return [
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "quote"
                                                                                        ],
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.openReplyDetail($item, evt);
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__ce__("text", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            classList: [
                                                                                                "quote-t"
                                                                                            ],
                                                                                            value: function() {
                                                                                                return $item.replyText;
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
                                                                                    return $item.hasText && $item.hasSegs;
                                                                                }
                                                                            }
                                                                        }, function() {
                                                                            return [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "txt-in"
                                                                                        ],
                                                                                        style: function() {
                                                                                            return __webpack_require__.g.$translateStyle$("width:" + $item.textW + "px; height:" + $item.textH + "px");
                                                                                        }
                                                                                    }
                                                                                }, [aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return $item.segList;
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "$seg"
                                                                                    }
                                                                                }, function($idx, $seg) {
                                                                                    return [
                                                                                        aiot.__ce__("span", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                value: function() {
                                                                                                    return $seg.text;
                                                                                                },
                                                                                                style: function() {
                                                                                                    let st = $seg.color ? "color:" + $seg.color : "";
                                                                                                    if ($seg.bold) st += (st ? ";" : "") + "font-weight:bold";
                                                                                                    if ($seg.strike) st += (st ? ";" : "") + "text-decoration:line-through";
                                                                                                    if ($seg.mark) st += (st ? ";" : "") + "background-color:#665000;color:#ffd666";
                                                                                                    if ($seg.code) st += (st ? ";" : "") + "background-color:#333333;color:#8be9fd";
                                                                                                    return __webpack_require__.g.$translateStyle$(st);
                                                                                                },
                                                                                                events: {
                                                                                                    click: function() {
                                                                                                        return _vm_.tapAt($seg);
                                                                                                    }
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })])
                                                                            ];
                                                                        }),
                                                                        aiot.__ci__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                shown: function() {
                                                                                    return $item.hasText && !$item.hasSegs;
                                                                                }
                                                                            }
                                                                        }, function() {
                                                                            return [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "txt-in"
                                                                                        ],
                                                                                        style: function() {
                                                                                            return __webpack_require__.g.$translateStyle$("width:" + $item.textW + "px; height:" + $item.textH + "px");
                                                                                        },
                                                                                        value: function() {
                                                                                            return $item.body;
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        }),
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return $item.picList;
                                                                                },
                                                                                key: "$idx",
                                                                                value: "$pic"
                                                                            }
                                                                        }, function($idx, $pic) {
                                                                            return [
                                                                                aiot.__ce__("image", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "msg-img"
                                                                                        ],
                                                                                        src: function() {
                                                                                            return $pic.src;
                                                                                        },
                                                                                        style: function() {
                                                                                            return __webpack_require__.g.$translateStyle$("width:" + $pic.w + "px; height:" + $pic.h + "px; margin-bottom:6px");
                                                                                        },
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.viewImage($item, $pic);
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        }),
                                                                        aiot.__ci__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                shown: function() {
                                                                                    return $item.isImg && !$item.hasPics;
                                                                                }
                                                                            }
                                                                        }, function() {
                                                                            return [
                                                                                aiot.__ce__("image", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "msg-img"
                                                                                        ],
                                                                                        src: function() {
                                                                                            return $item.imgUrl;
                                                                                        },
                                                                                        style: function() {
                                                                                            return __webpack_require__.g.$translateStyle$("width:" + $item.imgW + "px; height:" + $item.imgH + "px");
                                                                                        },
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.viewImage($item);
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        }),
                                                                        aiot.__ci__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                shown: function() {
                                                                                    return $item.hasImgs;
                                                                                }
                                                                            }
                                                                        }, function() {
                                                                            return [
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "emoji-line"
                                                                                        ],
                                                                                        style: function() {
                                                                                            return __webpack_require__.g.$translateStyle$("flex-wrap:wrap; width:" + ($item.emojiW || 34) + "px");
                                                                                        }
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return $item.imgs;
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "img"
                                                                                        }
                                                                                    }, function($idx, img) {
                                                                                        return [
                                                                                            aiot.__ce__("image", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "emoji-img"
                                                                                                    ],
                                                                                                    src: function() {
                                                                                                        return img;
                                                                                                    },
                                                                                                    style: function() {
                                                                                                        return __webpack_require__.g.$translateStyle$("width:32px; height:32px; margin:2px");
                                                                                                    }
                                                                                                }
                                                                                            }, [])
                                                                                        ];
                                                                                    })
                                                                                ])
                                                                            ];
                                                                        }),
                                                                        aiot.__ci__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                shown: function() {
                                                                                    return $item.hasButtons;
                                                                                }
                                                                            }
                                                                        }, function() {
                                                                            return [
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "btn-row"
                                                                                        ]
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return $item.buttons;
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "b"
                                                                                        }
                                                                                    }, function($idx, b) {
                                                                                        return [
                                                                                            aiot.__ce__("div", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "btn-chip"
                                                                                                    ],
                                                                                                    events: {
                                                                                                        click: function(evt) {
                                                                                                            return _vm_.tapButton($item, b, evt);
                                                                                                        }
                                                                                                    }
                                                                                                }
                                                                                            }, [
                                                                                                aiot.__ce__("text", {
                                                                                                    __vm__: _vm_,
                                                                                                    __opts__: {
                                                                                                        classList: [
                                                                                                            "btn-chip-t"
                                                                                                        ],
                                                                                                        value: function() {
                                                                                                            return b.label;
                                                                                                        }
                                                                                                    }
                                                                                                }, [])
                                                                                            ])
                                                                                        ];
                                                                                    })
                                                                                ])
                                                                            ];
                                                                        }),
                                                                        aiot.__ci__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                shown: function() {
                                                                                    return $item.tag;
                                                                                }
                                                                            }
                                                                        }, function() {
                                                                            return [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "tag-in"
                                                                                        ],
                                                                                        value: function() {
                                                                                            return $item.tag;
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        })
                                                                    ])
                                                                ])
                                                            ])
                                                        ])
                                                    ];
                                                }),
                                                aiot.__ci__({
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        shown: function() {
                                                            return !$item.isSystem && $item.out;
                                                        }
                                                    }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "line-out"
                                                                ]
                                                            }
                                                        }, [
                                                            aiot.__ce__("div", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    classList: [
                                                                        "bub-out"
                                                                    ],
                                                                    style: function() {
                                                                        return __webpack_require__.g.$translateStyle$("width:" + $item.bubW + "px");
                                                                    },
                                                                    events: {
                                                                        click: function(evt) {
                                                                            return _vm_.openMenu($item, evt);
                                                                        },
                                                                        longpress: function(evt) {
                                                                            return _vm_.openMenu($item, evt);
                                                                        }
                                                                    }
                                                                }
                                                            }, [
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return $item.hasReply;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "quote"
                                                                                ],
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.openReplyDetail($item, evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("text", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "quote-t"
                                                                                    ],
                                                                                    value: function() {
                                                                                        return $item.replyText;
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
                                                                            return $item.hasText && $item.hasSegs;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "txt-out"
                                                                                ],
                                                                                style: function() {
                                                                                    return __webpack_require__.g.$translateStyle$("width:" + $item.textW + "px; height:" + $item.textH + "px");
                                                                                }
                                                                            }
                                                                        }, [aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return $item.segList;
                                                                                },
                                                                                key: "$idx",
                                                                                value: "$seg"
                                                                            }
                                                                        }, function($idx, $seg) {
                                                                            return [
                                                                                aiot.__ce__("span", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        value: function() {
                                                                                            return $seg.text;
                                                                                        },
                                                                                        style: function() {
                                                                                            return __webpack_require__.g.$translateStyle$($seg.color ? "color:" + $seg.color : "");
                                                                                        },
                                                                                        events: {
                                                                                            click: function() {
                                                                                                return _vm_.tapAt($seg);
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        })])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return $item.hasText && !$item.hasSegs;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "txt-out"
                                                                                ],
                                                                                style: function() {
                                                                                    return __webpack_require__.g.$translateStyle$("width:" + $item.textW + "px; height:" + $item.textH + "px");
                                                                                },
                                                                                value: function() {
                                                                                    return $item.body;
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ];
                                                                }),
                                                                aiot.__cf__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        exp: function() {
                                                                            return $item.picList;
                                                                        },
                                                                        key: "$idx",
                                                                        value: "$pic"
                                                                    }
                                                                }, function($idx, $pic) {
                                                                    return [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "msg-img"
                                                                                ],
                                                                                src: function() {
                                                                                    return $pic.src;
                                                                                },
                                                                                style: function() {
                                                                                    return __webpack_require__.g.$translateStyle$("width:" + $pic.w + "px; height:" + $pic.h + "px; margin-bottom:6px");
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.viewImage($item, $pic);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return $item.isImg && !$item.hasPics;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "msg-img"
                                                                                ],
                                                                                src: function() {
                                                                                    return $item.imgUrl;
                                                                                },
                                                                                style: function() {
                                                                                    return __webpack_require__.g.$translateStyle$("width:" + $item.imgW + "px; height:" + $item.imgH + "px");
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.viewImage($item);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return $item.hasImgs;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "emoji-line"
                                                                                ],
                                                                                style: function() {
                                                                                    return __webpack_require__.g.$translateStyle$("flex-wrap:wrap; width:" + ($item.emojiW || 34) + "px");
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__cf__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    exp: function() {
                                                                                        return $item.imgs;
                                                                                    },
                                                                                    key: "$idx",
                                                                                    value: "img"
                                                                                }
                                                                            }, function($idx, img) {
                                                                                return [
                                                                                    aiot.__ce__("image", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            classList: [
                                                                                                "emoji-img"
                                                                                            ],
                                                                                            src: function() {
                                                                                                return img;
                                                                                            },
                                                                                            style: function() {
                                                                                                return __webpack_require__.g.$translateStyle$("width:32px; height:32px; margin:2px");
                                                                                            }
                                                                                        }
                                                                                    }, [])
                                                                                ];
                                                                            })
                                                                        ])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return $item.hasButtons;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "btn-row"
                                                                                ]
                                                                            }
                                                                        }, [
                                                                            aiot.__cf__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    exp: function() {
                                                                                        return $item.buttons;
                                                                                    },
                                                                                    key: "$idx",
                                                                                    value: "b"
                                                                                }
                                                                            }, function($idx, b) {
                                                                                return [
                                                                                    aiot.__ce__("div", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            classList: [
                                                                                                "btn-chip"
                                                                                            ],
                                                                                            events: {
                                                                                                click: function(evt) {
                                                                                                    return _vm_.tapButton($item, b, evt);
                                                                                                }
                                                                                            }
                                                                                        }
                                                                                    }, [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "btn-chip-t"
                                                                                                ],
                                                                                                value: function() {
                                                                                                    return b.label;
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ])
                                                                                ];
                                                                            })
                                                                        ])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return $item.tag;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                        classList: [
                                                            "tag-out"
                                                        ],
                                                        style: function() {
                                                            return __webpack_require__.g.$translateStyle$($item.tagDanger ? "color:#ff6b6b" : "color:#eeeeee");
                                                        },
                                                        value: function() {
                                                            return $item.tag;
                                                        }
                                                                            }
                                                                        }, [])
                                                                    ];
                                                                })
                                                            ])
                                                        ])
                                                    ];
                                                })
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
                                                type: "tip",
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
                                                    value: function() {
                                                        return _vm_.emptyText;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ];
                                })
                            ]),
                            aiot.__cf__({
                                __vm__: _vm_,
                                __opts__: {
                                    exp: function() {
                                        return _vm_.markers;
                                    },
                                    key: "$idx",
                                    value: "$marker"
                                }
                            }, function($idx, $marker) {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("position:absolute;right:14px;bottom:" + (74 + $idx * 42) + "px;height:36px;min-width:96px;padding-left:14px;padding-right:14px;background-color:#4a9eff;border-radius:18px;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(4,10,22,0.50)");
                                            },
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.jumpToMarker($marker);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                style: function() {
                                                    return __webpack_require__.g.$translateStyle$("font-size:15px;color:#ffffff;font-weight:bold;text-align:center");
                                                },
                                                value: function() {
                                                    return $marker.label;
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
                                        "bar"
                                    ]
                                }
                            }, [
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return "group" === _vm_.cscope;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "bar-at"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.toggleAtAll(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "bar-at-t"
                                                    ],
                                                    value: function() {
                                                        return _vm_.atAll ? "@\u5168\u4F53 \u2713" : "@\u5168\u4F53";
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
                                            "bar-tool"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.togglePhrase(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: { classList: ["bar-tool-t"], value: "短语" }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "bar-tool"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.toggleFav(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: { classList: ["bar-tool-t"], value: "图片" }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "bar-btn"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.openEmoji(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "bar-btn-i"
                                            ],
                                            src: "/common/emoji/1f642.png"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "bar-input"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.openKeyboard(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.draft;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "bar-input-t"
                                                    ],
                                                    value: function() {
                                                        return _vm_.draft;
                                                    }
                                                }
                                            }, [])
                                        ];
                                    }),
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return !_vm_.draft;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "bar-input-ph"
                                                    ],
                                                    value: "点此输入消息"
                                                }
                                            }, [])
                                        ];
                                    })
                                ]),
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return _vm_.draft;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "bar-send-on"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.sendDraft(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "bar-send-t-on"
                                                    ],
                                                    value: "发送"
                                                }
                                            }, [])
                                        ])
                                    ];
                                }),
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return !_vm_.draft;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "bar-send"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.sendDraft(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "bar-send-t"
                                                    ],
                                                    value: "发送"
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
                                        return _vm_.emojiOpen;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "emoji-panel"
                                            ],
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("bottom:" + _vm_.emojiBottom + "px");
                                            }
                                        }
                                    }, [
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return _vm_.activeEmojiRows;
                                                },
                                                key: "$idx",
                                                value: "row"
                                            }
                                        }, function($idx, row) {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "emoji-row"
                                                        ]
                                                    }
                                                }, [
                                                    aiot.__cf__({
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            exp: function() {
                                                                return row;
                                                            },
                                                            key: "$idx",
                                                            value: "e"
                                                        }
                                                    }, function($idx, e) {
                                                        return [
                                                            aiot.__ce__("div", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    classList: [
                                                                        "emoji-cell"
                                                                    ],
                                                                    events: {
                                                                        click: function(evt) {
                                                                            return _vm_.tapEmoji(e.c, evt);
                                                                        }
                                                                    }
                                                                }
                                                            }, [
                                                                aiot.__ce__("image", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        classList: [
                                                                            "emoji-cell-i"
                                                                        ],
                                                                        src: function() {
                                                                            return e.i;
                                                                        }
                                                                    }
                                                                }, [])
                                                            ])
                                                        ];
                                                    })
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "emoji-foot"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "emoji-page-btn"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.emojiPrev(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "emoji-page-t"
                                                        ],
                                                        value: "‹"
                                                    }
                                                }, [])
                                            ]),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "emoji-page-num"
                                                    ],
                                                    value: function() {
                                                        return _vm_.emojiPageLabel;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "emoji-page-btn"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.emojiNext(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "emoji-page-t"
                                                        ],
                                                        value: "›"
                                                    }
                                                }, [])
                                            ]),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "emoji-close"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.closeEmoji(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "emoji-close-t"
                                                        ],
                                                        value: "收起"
                                                    }
                                                }, [])
                                            ])
                                        ])
                                    ])
                                ];
                            }),
                            /* ── 快捷语浮层（最近使用 / 修改 / 多选发送与删除） ── */
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.phraseOpen;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: ["tool-mask"],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.closePhrase(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: ["tool-box"]
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: ["tool-row"],
                                                style: function() {
                                                    return __webpack_require__.g.$translateStyle$("height:38px");
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: ["tool-row-t"],
                                                    value: "快捷语"
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: ["tool-row-x"],
                                                    value: function() {
                                                        return _vm_.phraseMulti ? "完成" : "多选";
                                                    },
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.togglePhraseMulti();
                                                        }
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return !_vm_.phraseMulti && _vm_.phraseRecent.length > 0;
                                                }
                                            }
                                        }, function() {
                                            return [aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: ["tool-opt"],
                                                    value: "最近使用"
                                                }
                                            }, [])];
                                        }),
                                        aiot.__ce__("list", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: ["tool-scroll"],
                                                bounces: "true"
                                            }
                                        }, [
                                            aiot.__cf__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    exp: function() {
                                                        return _vm_.phraseMulti ? [] : _vm_.phraseRecent;
                                                    },
                                                    key: "$idx",
                                                    value: "r"
                                                }
                                            }, function($idx, r) {
                                                return [aiot.__ce__("list-item", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: ["tool-row"],
                                                        style: function() {
                                                            return __webpack_require__.g.$translateStyle$("height:40px");
                                                        },
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.tapPhrase(r);
                                                            }
                                                        }
                                                    }
                                                }, [aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: ["tool-row-t"],
                                                        value: function() {
                                                            return "↺ " + r;
                                                        }
                                                    }
                                                }, [])])];
                                            }),
                                            aiot.__cf__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    exp: function() {
                                                        return _vm_.phrases;
                                                    },
                                                    key: "$idx",
                                                    value: "p"
                                                }
                                            }, function($idx, p) {
                                                return [aiot.__ce__("list-item", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: ["tool-row"],
                                                        style: function() {
                                                            return __webpack_require__.g.$translateStyle$("height:46px");
                                                        },
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.tapPhrase(p);
                                                            }
                                                        }
                                                    }
                                                }, [
                                                    aiot.__ci__({
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            shown: function() {
                                                                return _vm_.phraseMulti;
                                                            }
                                                        }
                                                    }, function() {
                                                        return [aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: ["tool-row-x"],
                                                                value: function() {
                                                                    return _vm_.phraseSel.indexOf(p) >= 0 ? "☑" : "☐";
                                                                }
                                                            }
                                                        }, [])];
                                                    }),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: ["tool-row-t"],
                                                            value: function() {
                                                                return p;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ci__({
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            shown: function() {
                                                                return !_vm_.phraseMulti;
                                                            }
                                                        }
                                                    }, function() {
                                                        return [
                                                            aiot.__ce__("text", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    classList: ["tool-row-x"],
                                                                    value: "✎",
                                                                    events: {
                                                                        click: function(evt) {
                                                                            return _vm_.editPhrase(p);
                                                                        }
                                                                    }
                                                                }
                                                            }, []),
                                                            aiot.__ce__("text", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    classList: ["tool-row-x"],
                                                                    value: "×",
                                                                    events: {
                                                                        click: function(evt) {
                                                                            return _vm_.delPhrase(p);
                                                                        }
                                                                    }
                                                                }
                                                            }, [])
                                                        ];
                                                    })
                                                ])];
                                            })
                                        ]),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.phraseMulti;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: ["tool-btn"],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.sendPhraseMerged();
                                                            }
                                                        }
                                                    }
                                                }, [aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: ["tool-btn-t"],
                                                        value: function() {
                                                            return "合并单条发送(" + _vm_.phraseSel.length + ")";
                                                        }
                                                    }
                                                }, [])]),
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: ["tool-btn"],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.sendPhraseEach();
                                                            }
                                                        }
                                                    }
                                                }, [aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: ["tool-btn-t"],
                                                        value: "逐条发送"
                                                    }
                                                }, [])]),
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: ["tool-opt"],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.delPhraseMulti();
                                                            }
                                                        }
                                                    }
                                                }, [aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: ["tool-opt-on"],
                                                        value: "批量删除所选"
                                                    }
                                                }, [])])
                                            ];
                                        }),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return !_vm_.phraseMulti;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: ["tool-btn"],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.addPhrase();
                                                            }
                                                        }
                                                    }
                                                }, [aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: ["tool-btn-t"],
                                                        value: function() {
                                                            return _vm_.phraseEdit ? "✓ 保存修改" : "＋ 新增快捷语（用草稿或输入）";
                                                        }
                                                    }
                                                }, [])])
                                            ];
                                        })
                                    ])
                                ];
                            }),
                            /* ── 图片收藏浮层（最近使用 / 多选发送与删除） ── */
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: { shown: function() { return _vm_.favOpen; } }
                            }, function() {
                                return [
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-mask"], events: { click: function(evt) { return _vm_.closeFav(evt); } } } }, []),
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-box"] } }, [
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-title"], value: function() { return _vm_.favMulti ? '多选：点图片选中（最多9张）' : '图片（点标题开多选）'; }, events: { click: function(evt) { return _vm_.toggleFavMulti(); } } } }, []),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: { shown: function() { return !_vm_.favMulti && _vm_.imgRecent.length > 0; } }
                                        }, function() {
                                            return [aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-opt"], value: "最近使用" } }, [])];
                                        }),
                                        aiot.__ce__("list", { __vm__: _vm_, __opts__: { classList: ["tool-scroll"], bounces: "true" } }, [
                                            aiot.__cf__({
                                                __vm__: _vm_,
                                                __opts__: { exp: function() { return _vm_.favMulti ? [] : _vm_.imgRecent; }, key: "$idx", value: "r" }
                                            }, function($idx, r) {
                                                return [
                                                    aiot.__ce__("list-item", { __vm__: _vm_, __opts__: { classList: ["tool-row"], style: function() { return __webpack_require__.g.$translateStyle$("height:60px"); }, events: { click: function(evt) { return _vm_.sendFavImage(r); } } } }, [
                                                        aiot.__ce__("image", { __vm__: _vm_, __opts__: { classList: ["tool-thumb"], src: function() { return r; } } }, []),
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-t"], value: "↺ 最近使用" } }, []),
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-x"], value: '×', events: { click: function(evt) { return _vm_.delImgUse(r); } } } }, [])
                                                    ])
                                                ];
                                            }),
                                            aiot.__cf__({
                                                __vm__: _vm_,
                                                __opts__: { exp: function() { return _vm_.favImgs; }, key: "$idx", value: "u" }
                                            }, function($idx, u) {
                                                return [
                                                    aiot.__ce__("list-item", { __vm__: _vm_, __opts__: { classList: ["tool-row"], style: function() { return __webpack_require__.g.$translateStyle$("height:60px"); }, events: { click: function(evt) { return _vm_.favMulti ? _vm_.toggleFavSel(u) : _vm_.sendFavImage(u); } } } }, [
                                                        aiot.__ce__("image", { __vm__: _vm_, __opts__: { classList: ["tool-thumb"], src: function() { return u; } } }, []),
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-t"], value: function() { return _vm_.favMulti ? (_vm_.favSel.indexOf(u) >= 0 ? '已选中' : '未选中') : '发送这张图片'; } } }, []),
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-x"], value: function() { return _vm_.favMulti ? _vm_.favSelText(u) : '×'; }, events: { click: function(evt) { return _vm_.favMulti ? _vm_.toggleFavSel(u) : _vm_.delFavImage(u); } } } }, [])
                                                    ])
                                                ];
                                            })
                                        ]),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: { shown: function() { return _vm_.favMulti; } }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.sendFavMulti(); } } } }, [
                                                    aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: function() { return '合并单条发送(' + _vm_.favSel.length + ')'; } } }, [])
                                                ]),
                                                aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.sendFavEach(); } } } }, [
                                                    aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: function() { return '逐条发送(' + _vm_.favSel.length + ')'; } } }, [])
                                                ]),
                                                aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-opt"], events: { click: function(evt) { return _vm_.delFavMulti(); } } } }, [
                                                    aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-opt-on"], value: function() { return '删除所选(' + _vm_.favSel.length + ')'; } } }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.closeFav(evt); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: function() { return _vm_.favMulti ? '取消多选' : '关闭'; } } }, [])
                                        ])
                                    ])
                                ];
                            }),
                            /* ── 分享浮层 ── */
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: { shown: function() { return _vm_.shareOpen; } }
                            }, function() {
                                return [
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-mask"], events: { click: function(evt) { return _vm_.closeShare(evt); } } } }, []),
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-box"] } }, [
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-title"], value: "分享到会话" } }, []),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-opt"], events: { click: function(evt) { return _vm_.toggleShareName(); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-t"], value: "带上发送人昵称" } }, []),
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-opt-on"], value: function() { return _vm_.shareWithName ? '✓ 开' : '○ 关'; } } }, [])
                                        ]),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-opt"], events: { click: function(evt) { return _vm_.editShareText(); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-t"], value: function() { return '编辑/选择文字：' + String(_vm_.shareText || '').slice(0, 12); } } }, []),
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-opt-on"], value: "改" } }, [])
                                        ]),
                                        aiot.__ce__("list", { __vm__: _vm_, __opts__: { classList: ["tool-scroll"], bounces: "true" } }, [
                                            aiot.__cf__({
                                                __vm__: _vm_,
                                                __opts__: { exp: function() { return _vm_.shareConvList; }, key: "$idx", value: "c" }
                                            }, function($idx, c) {
                                                return [
                                                    aiot.__ce__("list-item", { __vm__: _vm_, __opts__: { classList: ["tool-opt"], style: function() { return __webpack_require__.g.$translateStyle$("height:40px"); }, events: { click: function(evt) { return _vm_.pickShareConv(c.id); } } } }, [
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-t"], value: function() { return c.title; } } }, []),
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-opt-on"], value: function() { return _vm_.shareTargetId === c.id ? '●' : '○'; } } }, [])
                                                    ])
                                                ];
                                            })
                                        ]),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.confirmShare(); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: "发送分享" } }, [])
                                        ])
                                    ])
                                ];
                            }),
                            /* ── 多选操作条（部分复制/AI总结/翻译/复制/复读/连续发送/截图/转发/删除/撤回/取消） ── */
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: { shown: function() { return _vm_.multiMode; } }
                            }, function() {
                                function mb(label, fn, color) {
                                    return aiot.__ce__("div", { __vm__: _vm_, __opts__: {
                                        classList: ["multi-btn"],
                                        style: function() { return __webpack_require__.g.$translateStyle$("height:30px;padding-left:6px;padding-right:6px;margin-left:2px;margin-right:2px"); },
                                        events: { click: function(evt) { return fn.call(_vm_, evt); } }
                                    } }, [
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: {
                                            classList: ["multi-btn-t"],
                                            style: function() { return __webpack_require__.g.$translateStyle$("font-size:13px;color:" + (color || "#70b7ff")); },
                                            value: label
                                        } }, [])
                                    ]);
                                }
                                function row(items) {
                                    return aiot.__ce__("div", { __vm__: _vm_, __opts__: {
                                        style: function() { return __webpack_require__.g.$translateStyle$("width:100%;height:34px;flex-direction:row;align-items:center;justify-content:space-around"); }
                                    } }, items);
                                }
                                return [
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: {
                                        classList: ["multi-bar"],
                                        style: function() { return __webpack_require__.g.$translateStyle$("height:112px;flex-direction:column;justify-content:center;padding-top:4px;padding-bottom:4px"); }
                                    } }, [
                                        row([
                                            mb("部分复制", _vm_.doMultiPartialCopy),
                                            mb("AI总结", _vm_.aiSummarize),
                                            mb("翻译", _vm_.doMultiTranslate),
                                            mb("复制", _vm_.doMultiCopy)
                                        ]),
                                        row([
                                            mb("复读", _vm_.doMultiRepeat),
                                            mb("连续发送", _vm_.doMultiRepeatBatchInput),
                                            mb("截图", _vm_.multiScreenshot),
                                            mb("转发", _vm_.multiForward)
                                        ]),
                                        row([
                                            mb("删除", _vm_.doDelete, "#ff8b8b"),
                                            mb("撤回", _vm_.doRecall, "#ffd580"),
                                            mb("取消", _vm_.cancelMulti, "#cccccc")
                                        ])
                                    ])
                                ];
                            }),
                            /* ── 合并聊天记录转发浮层 ── */
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: { shown: function() { return _vm_.forwardModeOpen; } }
                            }, function() {
                                return [
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-mask"], events: { click: function(evt) { return _vm_.closeForwardMode(); } } } }, []),
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-box"] } }, [
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-title"], value: function() { return '选择转发方式（' + (_vm_.multiSel || []).length + ' 条）'; } } }, []),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.chooseForwardMode('merge'); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: "合并聊天记录" } }, [])
                                        ]),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.chooseForwardMode('each'); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: "逐条转发" } }, [])
                                        ]),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.closeForwardMode(); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: "取消" } }, [])
                                        ])
                                    ])
                                ];
                            }),
                                /* 转发方式选择浮层 ↑；下方为原合并/逐条目标选择弹窗 */
                                aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: { shown: function() { return _vm_.mergeOpen; } }
                            }, function() {
                                return [
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-mask"], events: { click: function(evt) { return _vm_.closeMerge(evt); } } } }, []),
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-box"] } }, [
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-title"], value: function() { return 'each' === _vm_.forwardKind ? ('逐条转发 ' + ((_vm_.forwardMessageIds || []).length) + ' 条消息') : ('合并转发 ' + (_vm_.mergeItems || []).length + ' 条消息'); } } }, []),
                                        aiot.__ce__("list", { __vm__: _vm_, __opts__: { classList: ["tool-scroll"], bounces: "true" } }, [
                                            aiot.__cf__({
                                                __vm__: _vm_,
                                                __opts__: { exp: function() { return _vm_.shareConvList; }, key: "$idx", value: "c" }
                                            }, function($idx, c) {
                                                return [
                                                    aiot.__ce__("list-item", { __vm__: _vm_, __opts__: { classList: ["tool-opt"], style: function() { return __webpack_require__.g.$translateStyle$("height:40px"); }, events: { click: function(evt) { return _vm_.pickMergeConv(c.id); } } } }, [
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-t"], value: function() { return c.title; } } }, []),
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-opt-on"], value: function() { return _vm_.mergeTargetId === c.id ? '●' : '○'; } } }, [])
                                                    ])
                                                ];
                                            })
                                        ]),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.confirmMergeForward(); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: function() { return 'each' === _vm_.forwardKind ? '逐条转发到此会话' : '合并转发到此会话'; } } }, [])
                                        ])
                                    ])
                                ];
                            }),
                            /* ── AI 回复结果浮层 ── */
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: { shown: function() { return _vm_.aiReplyOpen; } }
                            }, function() {
                                return [
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-mask"], events: { click: function(evt) { return _vm_.closeAiReply(evt); } } } }, []),
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-box"] } }, [
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-title"], value: function() { return 'AI 回复建议（参考 ' + (_vm_.ctxCountText || '5') + ' 条）'; } } }, []),
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-t"], value: function() { return String(_vm_.aiReplyText || ''); } } }, []),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.sendAiReply(evt); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: "发送这条回复" } }, [])
                                        ]),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.closeAiReply(evt); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: "关闭" } }, [])
                                        ])
                                    ])
                                ];
                            }),
                            /* ── 部分复制浮层 ── */
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: { shown: function() { return _vm_.copyOpen; } }
                            }, function() {
                                return [
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-mask"], events: { click: function(evt) { return _vm_.closePartialCopy(evt); } } } }, []),
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-box"] } }, [
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-title"], value: function() { return _vm_.copyTitle || '部分复制'; } } }, []),
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: {
                                            classList: ["tool-row-t"],
                                            style: function() { return __webpack_require__.g.$translateStyle$("font-size:12px;color:#999999;lines:1"); },
                                            value: function() { return '点选要复制的片段（已选 ' + (_vm_.copySelected || []).length + ' 段）'; }
                                        } }, []),
                                        aiot.__ce__("list", { __vm__: _vm_, __opts__: { classList: ["tool-scroll"], bounces: "true" } }, [
                                            aiot.__cf__({
                                                __vm__: _vm_,
                                                __opts__: { exp: function() { return _vm_.copyPieces; }, key: "$idx", value: "p" }
                                            }, function($idx, p) {
                                                return [
                                                    aiot.__ce__("list-item", { __vm__: _vm_, __opts__: {
                                                        classList: ["tool-opt"],
                                                        style: function() {
                                                            var on = (_vm_.copySelected || []).indexOf(p.i) >= 0;
                                                            return __webpack_require__.g.$translateStyle$("height:40px;background-color:" + (on ? "#1f4f7a" : "#262626") + ";color:" + (on ? "#ffffff" : "#dddddd"));
                                                        },
                                                        events: { click: function(evt) { return _vm_.toggleCopyPiece(p.i, evt); } }
                                                    } }, [
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: {
                                                            classList: ["tool-row-t"],
                                                            style: function() { return __webpack_require__.g.$translateStyle$("font-size:14px;lines:1"); },
                                                            value: function() { var on = (_vm_.copySelected || []).indexOf(p.i) >= 0; return (on ? '✓ ' : '') + p.text; }
                                                        } }, [])
                                                    ])
                                                ];
                                            })
                                        ]),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: {
                                            classList: ["tool-btn"],
                                            style: function() { return __webpack_require__.g.$translateStyle$("background-color:#4a9eff"); },
                                            events: { click: function(evt) { return _vm_.commitPartialCopy(evt); } }
                                        } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: "复制所选片段" } }, [])
                                        ]),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.closePartialCopy(evt); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: "关闭" } }, [])
                                        ])
                                    ])
                                ];
                            }),
                            /* ── 翻译结果浮层 ── */
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: { shown: function() { return _vm_.transOpen; } }
                            }, function() {
                                return [
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-mask"], events: { click: function(evt) { return _vm_.closeTrans(evt); } } } }, []),
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-box"] } }, [
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-title"], value: "翻译结果" } }, []),
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-t"], value: function() { return '原文：' + String(_vm_.transText || '').slice(0, 60); } } }, []),
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-t"], value: function() { return '译文：' + String(_vm_.transResult || ''); } } }, []),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.closeTrans(evt); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: "关闭" } }, [])
                                        ])
                                    ])
                                ];
                            }),
                            /* ── AI 总结结果浮层 ── */
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: { shown: function() { return _vm_.summaryOpen; } }
                            }, function() {
                                return [
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-mask"], events: { click: function(evt) { return _vm_.closeSummary(evt); } } } }, []),
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-box"] } }, [
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-title"], value: "AI 总结" } }, []),
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-t"], value: function() { return String(_vm_.summaryText || ''); } } }, []),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.closeSummary(evt); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: "关闭" } }, [])
                                        ])
                                    ])
                                ];
                            }),
                            /* ── 聊天记录展开浮层（真实图片/视频/MD/文件名/内嵌记录） ── */
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: { shown: function() { return _vm_.forwardOpen; } }
                            }, function() {
                                return [
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-mask"], events: { click: function(evt) { return _vm_.closeForward(evt); } } } }, []),
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-box"] } }, [
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-title"], value: function() { return (_vm_.forwardSource ? ('[' + _vm_.forwardSource + '] ') : '') + (_vm_.forwardTitle || '聊天记录'); } } }, []),
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: { shown: function() { return (_vm_.forwardStack || []).length > 0; } }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", { __vm__: _vm_, __opts__: {
                                                    classList: ["tool-btn"],
                                                    style: function() { return __webpack_require__.g.$translateStyle$("height:34px;margin-top:0px;background-color:#2a3a4d"); },
                                                    events: { click: function(evt) { return _vm_.backForward(evt); } }
                                                } }, [
                                                    aiot.__ce__("text", { __vm__: _vm_, __opts__: {
                                                        classList: ["tool-btn-t"],
                                                        style: function() { return __webpack_require__.g.$translateStyle$("color:#70b7ff;font-size:15px"); },
                                                        value: "‹ 返回上级"
                                                    } }, [])
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("list", { __vm__: _vm_, __opts__: { classList: ["tool-scroll"], bounces: "true" } }, [
                                            aiot.__cf__({
                                                __vm__: _vm_,
                                                __opts__: { exp: function() { return _vm_.forwardItems; }, key: "$idx", value: "f" }
                                            }, function($idx, f) {
                                                return [
                                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: {
                                                        style: function() { return __webpack_require__.g.$translateStyle$("width:100%;padding:8px 10px;margin-top:6px;background-color:#262626;border-radius:10px;flex-direction:column"); }
                                                    } }, [
                                                        aiot.__ci__({
                                                            __vm__: _vm_,
                                                            __opts__: { shown: function() { return !!f.sender; } }
                                                        }, function() {
                                                            return [
                                                                aiot.__ce__("text", { __vm__: _vm_, __opts__: {
                                                                    classList: ["tool-row-t"],
                                                                    style: function() { return __webpack_require__.g.$translateStyle$("font-size:14px;color:#70b7ff;lines:1"); },
                                                                    value: function() { return f.sender + '：'; }
                                                                } }, [])
                                                            ];
                                                        }),
                                                        aiot.__cf__({
                                                            __vm__: _vm_,
                                                            __opts__: { exp: function() { return f.blocks || []; }, key: "$idx", value: "b" }
                                                        }, function($idx, b) {
                                                            return [
                                                                aiot.__ci__({ __vm__: _vm_, __opts__: { shown: function() { return 'text' === b.type; } } }, function() {
                                                                    return [
                                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: {
                                                                            classList: ["tool-row-t"],
                                                                            style: function() { return __webpack_require__.g.$translateStyle$("font-size:15px;color:#eeeeee;width:266px;lines:6"); }
                                                                        } }, [
                                                                            aiot.__cf__({
                                                                                __vm__: _vm_,
                                                                                __opts__: { exp: function() { return b.segList || []; }, key: "$idx", value: "$seg" }
                                                                            }, function($idx, $seg) {
                                                                                return [
                                                                                    aiot.__ce__("span", { __vm__: _vm_, __opts__: {
                                                                                        value: function() { return $seg.text; },
                                                                                        style: function() {
                                                                                            var ss = [];
                                                                                            if ($seg.color) ss.push('color:' + $seg.color);
                                                                                            if ($seg.bold) ss.push('font-weight:bold');
                                                                                            if ($seg.mark) ss.push('background-color:#5a4b12;color:#ffe58f');
                                                                                            if ($seg.code) ss.push('color:#ffd580');
                                                                                            if ($seg.strike) ss.push('color:#999999');
                                                                                            return __webpack_require__.g.$translateStyle$(ss.join(';'));
                                                                                        }
                                                                                    } }, [])
                                                                                ];
                                                                            })
                                                                        ])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({ __vm__: _vm_, __opts__: { shown: function() { return 'image' === b.type; } } }, function() {
                                                                    return [
                                                                        aiot.__ce__("image", { __vm__: _vm_, __opts__: {
                                                                            src: function() { return b.src; },
                                                                            style: function() { return __webpack_require__.g.$translateStyle$("width:150px;height:150px;border-radius:8px;margin-top:4px"); },
                                                                            events: { click: function(evt) { return _vm_.forwardTapImage(b, evt); } }
                                                                        } }, [])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({ __vm__: _vm_, __opts__: { shown: function() { return 'video' === b.type; } } }, function() {
                                                                    return [
                                                                        aiot.__ce__("image", { __vm__: _vm_, __opts__: {
                                                                            src: function() { return b.src; },
                                                                            style: function() { return __webpack_require__.g.$translateStyle$("width:150px;height:110px;border-radius:8px;margin-top:4px"); },
                                                                            events: { click: function(evt) { return _vm_.forwardTapVideo(b, evt); } }
                                                                        } }, []),
                                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: {
                                                                            classList: ["tool-row-t"],
                                                                            style: function() { return __webpack_require__.g.$translateStyle$("font-size:13px;color:#70b7ff;lines:1"); },
                                                                            value: function() { return '[视频 · 点击逐帧播放]' + (b.filename ? ' ' + b.filename : ''); }
                                                                        } }, [])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({ __vm__: _vm_, __opts__: { shown: function() { return 'file' === b.type; } } }, function() {
                                                                    return [
                                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: {
                                                                            classList: ["tool-row-t"],
                                                                            style: function() { return __webpack_require__.g.$translateStyle$("font-size:15px;color:#70b7ff;lines:2"); },
                                                                            value: function() { return b.label; }
                                                                        } }, [])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({ __vm__: _vm_, __opts__: { shown: function() { return 'forward' === b.type; } } }, function() {
                                                                    return [
                                                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: {
                                                                            style: function() { return __webpack_require__.g.$translateStyle$("width:266px;height:36px;margin-top:4px;background-color:#1b2530;border-radius:8px;align-items:center;justify-content:center"); },
                                                                            events: { click: function(evt) { return _vm_.openForwardNested(b, evt); } }
                                                                        } }, [
                                                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: {
                                                                                classList: ["tool-btn-t"],
                                                                                style: function() { return __webpack_require__.g.$translateStyle$("font-size:14px;color:#70b7ff"); },
                                                                                value: function() { return '▸ [内嵌聊天记录] ' + (b.title || '展开'); }
                                                                            } }, [])
                                                                        ])
                                                                    ];
                                                                })
                                                            ];
                                                        }),
                                                        aiot.__ci__({
                                                            __vm__: _vm_,
                                                            __opts__: { shown: function() { return !!f.hint && 0 !== String(f.hint).indexOf('[文件]'); } }
                                                        }, function() {
                                                            return [
                                                                aiot.__ce__("text", { __vm__: _vm_, __opts__: {
                                                                    classList: ["tool-row-t"],
                                                                    style: function() { return __webpack_require__.g.$translateStyle$("font-size:13px;color:#999999;lines:2"); },
                                                                    value: function() { return f.hint; }
                                                                } }, [])
                                                            ];
                                                        })
                                                    ])
                                                ];
                                            })
                                        ]),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.closeForward(evt); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: "关闭" } }, [])
                                        ])
                                    ])
                                ];
                            }),
                            /* ── 引用详情浮层 ── */
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: { shown: function() { return _vm_.replyDetailOpen; } }
                            }, function() {
                                return [
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-mask"], events: { click: function(evt) { return _vm_.closeReplyDetail(evt); } } } }, []),
                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-box"] } }, [
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-title"], value: function() { return _vm_.replyDetailTitle; } } }, []),
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-t"], value: function() { return _vm_.replyDetailSender; } } }, []),
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-t"], value: function() { return _vm_.replyDetailText; } } }, []),
                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-row-t"], value: function() { return _vm_.replyDetailMeta; } } }, []),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.locateReplyDetail(evt); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: "定位原消息" } }, [])
                                        ]),
                                        aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["tool-btn"], events: { click: function(evt) { return _vm_.closeReplyDetail(evt); } } } }, [
                                            aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["tool-btn-t"], value: "关闭" } }, [])
                                        ])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.menuOpen;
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
                                                    return _vm_.closeMenu(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "menu"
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
                                                        "menu-title"
                                                    ],
                                                    value: function() {
                                                        return _vm_.menuTitle;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.menuHasReply;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "menu-btn"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.doJumpReply(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "menu-btn-t"
                                                                ],
                                                                value: "查看原消息"
                                                            }
                                                        }, [])
                                                    ])
                                                ];
                                            }),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.menuHasForward;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "menu-btn"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.doViewForward(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "menu-btn-t"
                                                                ],
                                                                value: "查看聊天记录"
                                                            }
                                                        }, [])
                                                    ])
                                                ];
                                            }),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.menuHasImage;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "menu-btn"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.doViewImage(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "menu-btn-t"
                                                                ],
                                                                value: "查看大图"
                                                            }
                                                        }, [])
                                                    ])
                                                ];
                                            }),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "menu-btn"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.doReply(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "menu-btn-t"
                                                        ],
                                                        value: "引用回复"
                                                    }
                                                }, [])
                                            ]),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: { shown: function() { return _vm_.menuCanRepeat; } }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["menu-btn"], events: { click: function(evt) { return _vm_.doCopyOne(evt); } } } }, [
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["menu-btn-t"], value: "复制" } }, [])
                                                    ]),
                                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["menu-btn"], events: { click: function(evt) { return _vm_.doPartialCopyOne(evt); } } } }, [
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["menu-btn-t"], value: "部分复制" } }, [])
                                                    ]),
                                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["menu-btn"], events: { click: function(evt) { return _vm_.doAiReplyInput(evt); } } } }, [
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["menu-btn-t"], value: "AI回复(自定义上下文)" } }, [])
                                                    ]),
                                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["menu-btn"], events: { click: function(evt) { return _vm_.doTranslate(evt); } } } }, [
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["menu-btn-t"], value: "翻译这条" } }, [])
                                                    ]),
                                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["menu-btn"], events: { click: function(evt) { return _vm_.doSavePhrase(evt); } } } }, [
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["menu-btn-t"], value: "存为短语" } }, [])
                                                    ]),
                                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["menu-btn"], events: { click: function(evt) { return _vm_.doRepeatBatchInput(evt); } } } }, [
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["menu-btn-t"], value: "连发(自定义条数)" } }, [])
                                                    ])
                                                ];
                                            }),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.menuCanRepeat;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "menu-btn"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.doRepeat(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "menu-btn-t"
                                                                ],
                                                                value: "复读"
                                                            }
                                                        }, [])
                                                    ])
                                                ];
                                            }),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: { shown: function() { return _vm_.menuHasImage; } }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["menu-btn"], events: { click: function(evt) { return _vm_.favCurrentImage(); } } } }, [
                                                        aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["menu-btn-t"], value: "收藏图片" } }, [])
                                                    ])
                                                ];
                                            }),
                                            aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["menu-btn"], events: { click: function(evt) { return _vm_.openShare(); } } } }, [
                                                aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["menu-btn-t"], value: "分享" } }, [])
                                            ]),
                                            aiot.__ce__("div", { __vm__: _vm_, __opts__: { classList: ["menu-btn"], events: { click: function(evt) { return _vm_.startMulti(); } } } }, [
                                                aiot.__ce__("text", { __vm__: _vm_, __opts__: { classList: ["menu-btn-t"], value: "多选" } }, [])
                                            ]),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.menuCanAt;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "menu-btn"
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
                                                                    "menu-btn-t"
                                                                ],
                                                                value: "@ 发送者"
                                                            }
                                                        }, [])
                                                    ])
                                                ];
                                            }),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.menuCanRecall;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "menu-btn"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.doRecall(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "menu-btn-t"
                                                                ],
                                                                value: "撤回"
                                                            }
                                                        }, [])
                                                    ])
                                                ];
                                            }),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.menuCanRecallEdit;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "menu-btn"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.doRecallEdit(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "menu-btn-t"
                                                                ],
                                                                value: "撤回编辑"
                                                            }
                                                        }, [])
                                                    ])
                                                ];
                                            }),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.menuCanResend;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "menu-btn"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.doResend(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "menu-btn-t"
                                                                ],
                                                                value: "重发"
                                                            }
                                                        }, [])
                                                    ])
                                                ];
                                            }),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "menu-btn-danger"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.doDelete(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "menu-btn-t-danger"
                                                        ],
                                                        value: "删除"
                                                    }
                                                }, [])
                                            ]),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "menu-btn-cancel"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.closeMenu(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "menu-btn-t"
                                                        ],
                                                        value: "取消"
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
