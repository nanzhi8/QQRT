import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";

/**
 * 进程内 Postgres（PGlite = PostgreSQL 18 编译成 WASM）。
 *
 * 为什么不用外部 Postgres：WorkBuddy 托管的沙箱只给一个 HTTP 端口，不提供数据库，
 * 依赖 `pg` + 连接串的项目会被发布预检直接拒绝。PGlite 跑在同一个进程里，
 * 不需要任何外部服务，SQL / 表结构完全不变（仍是 Postgres 方言，jsonb、
 * on conflict、序列都能用）。
 *
 * 数据目录：PGLITE_DIR，默认 ./pgdata。托管环境下重新发布会清空；
 * 想要持久化就把 PGLITE_DIR 指到持久盘，或改回外部 Postgres。
 *
 * 懒加载（重要）：PGlite 实例化会打开独占的数据目录并装载 WASM。若在模块顶层
 * `new PGlite()`，Next.js 构建期 31 个 worker 同时加载各路由 bundle → 各开一个
 * 实例抢同一目录 → 锁冲突 + OOM，构建被 Killed。因此这里用 Proxy delay 到
 * 首次真正访问属性（运行时查询）时才实例化；构建期只 import 不访问 → 零初始化。
 */
const dataDir = process.env.PGLITE_DIR || "./pgdata";

const globalForDb = globalThis as typeof globalThis & {
  __qqrtPglite?: PGlite;
  __qqrtDb?: ReturnType<typeof drizzle>;
};

function realClient(): PGlite {
  if (!globalForDb.__qqrtPglite) {
    globalForDb.__qqrtPglite = new PGlite(dataDir);
  }
  return globalForDb.__qqrtPglite;
}

function realDb(): ReturnType<typeof drizzle> {
  if (!globalForDb.__qqrtDb) {
    globalForDb.__qqrtDb = drizzle(realClient());
  }
  return globalForDb.__qqrtDb;
}

/**
 * client / db 都是懒代理：第一次读属性（如 db.select / client.exec）才触发真实实例化。
 * 用 function 代理以兼容可能被当作函数调用的场景；绑定 this 到真实对象。
 */
export const client: PGlite = new Proxy(function () {} as unknown as PGlite, {
  get(_t, prop, receiver) {
    const c = realClient();
    const v = Reflect.get(c, prop, c);
    return typeof v === "function" ? v.bind(c) : v;
  },
  apply(_t, _thisArg, args) {
    return (realClient() as unknown as Function)(...args);
  },
});

export const db: ReturnType<typeof drizzle> = new Proxy(
  function () {} as unknown as ReturnType<typeof drizzle>,
  {
    get(_t, prop) {
      const d = realDb();
      const v = Reflect.get(d, prop, d);
      return typeof v === "function" ? v.bind(d) : v;
    },
    apply(_t, _thisArg, args) {
      return (realDb() as unknown as Function)(...args);
    },
  },
);
