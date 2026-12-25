/**
 * 服务器启动钩子：进程一起来就把所有开启了“常驻接收”的机器人重新连上，
 * 保证即使没人开着浏览器，消息也持续入库。
 *
 * 同时安排每天一次的历史消息清理（pruneOldMessages），防止消息表无限膨胀。
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  // 构建期（next build 的 page-data 收集）不启动机器人/定时器，避免拉起 PGlite 造成 OOM。
  // NEXT_PHASE 在 next build 时为 "phase-production-build"，运行时为空。
  if (process.env.NEXT_PHASE && process.env.NEXT_PHASE !== "phase-production-server") return;
  // 建表不要在这里做：instrumentation 与路由分属不同 module graph，
  // 这里 import db 会再开一个 PGlite 实例，与路由侧抢同一个数据目录。
  // 幂等建表由各路由通过 @/db/bootstrap 的 ensureSchema() 自行保证。
  // 紧急开关：QQRT_SKIP_BOT=1 时不自动连接机器人（用于排查 bot 消息写入导致 PGlite 卡死）
  if (process.env.QQRT_SKIP_BOT === "1") {
    console.log("[boot] QQRT_SKIP_BOT=1，跳过机器人自动连接");
    schedulePrune();
    scheduleWatchTextCleanup();
    return;
  }
  // 稍等片刻再启动机器人，确保数据库连接池就绪。
  // 注意：只能调用一次 bootAll —— 历史上 1.5s + 15s 各调一次会导致双 bot 实例
  // 争抢同一个 PGlite 连接，触发 ExecutorRun 死锁、主线程空转、所有 API 超时。
  setTimeout(() => {
    import("@/server/botManager")
      .then((m) => m.bootAll())
      .catch(() => {});
  }, 1500);
  schedulePrune();
  scheduleWatchTextCleanup();
}

function scheduleWatchTextCleanup(): void {
  const run = () => {
    import("@/server/watchMedia")
      .then((m) => m.cleanupWatchTextTemp())
      .catch(() => {});
  };
  run();
  setInterval(run, 5 * 60 * 1000);
}

/** 每天凌晨 3:10 左右清理 60 天前的会话外消息（pruneOldMessages 兜底）。 */
function schedulePrune(): void {
  const DAY_MS = 24 * 3600 * 1000;
  const run = () => {
    import("@/server/repo")
      .then((m) => m.pruneAllUsersOldMessages?.())
      .catch(() => {});
  };
  // 先等数据库就绪再跑首次（延后 2 分钟）
  setTimeout(run, 2 * 60 * 1000);
  setInterval(run, DAY_MS);
}
