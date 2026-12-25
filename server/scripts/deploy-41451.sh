#!/usr/bin/env bash
# QQRT 4.14.51 服务端安全部署脚本（AGPL-3.0）
# 流程：预构建新版本（不动线上进程） → 优雅停止 qqrt → 离线 tar 备份 pgdata 与密钥/.env →
#       切换源码与构建产物（保留 pgdata/ data/ .env） → 启动 :3100 并健康检查。
# 用法：bash deploy-41451.sh
# 可选环境变量：QQRT_DIR（默认 /workspace/server）、QQRT_PORT（默认 3100）、BUILD_HEAP_MB（默认 896）、NPM_REGISTRY

set -Eeuo pipefail

APP_DIR="${QQRT_DIR:-/workspace/server}"
PORT_QQRT="${QQRT_PORT:-3100}"
HEAP_MB="${BUILD_HEAP_MB:-896}"
REGISTRY="${NPM_REGISTRY:-https://registry.npmjs.org}"
TARBALL_URL="https://github.com/nanzhi8/QQRT/archive/refs/heads/main.tar.gz"
TS="$(date +%Y%m%d_%H%M%S)"

log() { echo "[deploy-41451] $*"; }
die() { echo "[deploy-41451][ERROR] $*" >&2; exit 1; }

[ -d "$APP_DIR" ] || die "目录不存在: $APP_DIR"
cd "$APP_DIR"
APP_REAL="$(cd "$APP_DIR" && pwd -P)"

# 安全底线：除非显式 ALLOW_EMPTY_DB=1，否则必须有现有 pgdata 才允许继续（防备份错目录）
if [ ! -d "$APP_REAL/pgdata" ] && [ "${ALLOW_EMPTY_DB:-0}" != "1" ]; then
  die "$APP_REAL 下没有 pgdata 目录；如确为全新部署，请设 ALLOW_EMPTY_DB=1 再运行"
fi

NODE_VER_MAJOR="$(node -p 'Number(process.versions.node.split(".")[0])' 2>/dev/null || echo 0)"
[ "$NODE_VER_MAJOR" -ge 20 ] || die "需要 Node >= 20，当前: $(node -v 2>&1 || echo 未安装)"

# 查找运行在本 APP_DIR 下的 qqrt node 进程 PID
qqrt_pids() {
  local p cwd cmd
  for pdir in /proc/[0-9]*; do
    p="${pdir#/proc/}"
    cwd="$(readlink "$pdir/cwd" 2>/dev/null || true)"
    [ "$cwd" = "$APP_REAL" ] || continue
    cmd="$(tr '\0' ' ' < "$pdir/cmdline" 2>/dev/null || true)"
    case "$cmd" in
      *node*start-publish*|*next*start*|*next-server*) echo "$p" ;;
    esac
  done
}

STAGE="$(dirname "$APP_REAL")/.qqrt-stage-41451-$TS"
mkdir -p "$STAGE"
log "1/5 下载并预构建 4.14.51 到暂存目录 $STAGE（线上服务暂不停机）"
curl -fsSL --retry 3 "$TARBALL_URL" -o "$STAGE/src.tar.gz"
tar -xzf "$STAGE/src.tar.gz" -C "$STAGE"
mkdir -p "$STAGE/app"
cp -a "$STAGE/QQRT-main/server/." "$STAGE/app/"
rm -rf "$STAGE/QQRT-main" "$STAGE/src.tar.gz"

# 继承现有 .env（特别是 NEXT_PUBLIC_BASE_PATH 需要构建期内联）
if [ -f "$APP_REAL/.env" ]; then
  cp "$APP_REAL/.env" "$STAGE/app/.env"
  set -a
  # shellcheck disable=SC1091
  . "$STAGE/app/.env"
  set +a
fi

cd "$STAGE/app"
npm ci --no-audit --no-fund --registry="$REGISTRY"
npx tsc --noEmit
NEXT_TELEMETRY_DISABLED=1 NODE_OPTIONS="--max-old-space-size=${HEAP_MB}" npx next build --webpack
log "预构建完成，tsc 与 webpack 构建均通过"

log "2/5 优雅停止 qqrt（端口 $PORT_QQRT，进程目录 $APP_REAL）"
mapfile -t PIDS < <(qqrt_pids)
if [ "${#PIDS[@]}" -gt 0 ]; then
  log "发送 SIGTERM 给 PID: ${PIDS[*]}"
  kill -TERM "${PIDS[@]}" 2>/dev/null || true
  for i in $(seq 1 20); do
    sleep 1
    REMAIN="$(qqrt_pids || true)"
    [ -z "$REMAIN" ] && break
  done
  REMAIN="$(qqrt_pids || true)"
  if [ -n "$REMAIN" ]; then
    log "优雅退出超时，强制结束剩余进程: $REMAIN"
    kill -KILL $REMAIN 2>/dev/null || true
    sleep 1
  fi
fi

log "3/5 离线备份 PGlite（pgdata）及 .env / data/secret.key"
BACKUP_TAR="$APP_REAL/pgdata_backup_before_41451_${TS}.tar.gz"
KEY_TAR="$APP_REAL/config_backup_before_41451_${TS}.tar.gz"
if [ -d "$APP_REAL/pgdata" ]; then
  # tar 若读到文件变动会返回非 0，届时中止部署，绝不带伤切换
  if ! tar -czf "$BACKUP_TAR" -C "$APP_REAL" pgdata; then
    # 网关若在几秒内自动拉起了 qqrt，重试一次停机打包
    mapfile -t PIDS2 < <(qqrt_pids)
    [ "${#PIDS2[@]}" -gt 0 ] && kill -TERM "${PIDS2[@]}" 2>/dev/null || true
    sleep 2
    tar -czf "$BACKUP_TAR" -C "$APP_REAL" pgdata || die "pgdata 打包失败（可能有进程正在写入），已中止，未改动现有服务"
  fi
  tar -tzf "$BACKUP_TAR" >/dev/null 2>&1 || die "pgdata 备份包校验失败，已中止部署"
  [ -s "$BACKUP_TAR" ] || die "pgdata 备份包为空，已中止部署"
  log "PGlite 备份成功: $BACKUP_TAR ($(du -h "$BACKUP_TAR" | cut -f1))"
else
  log "警告：无 pgdata 目录，跳过数据库备份（ALLOW_EMPTY_DB 模式）"
fi
KEY_FILES=()
[ -f .env ] && KEY_FILES+=(.env)
[ -f data/secret.key ] && KEY_FILES+=(data/secret.key)
if [ "${#KEY_FILES[@]}" -gt 0 ]; then
  tar -czf "$KEY_TAR" -C "$APP_REAL" "${KEY_FILES[@]}" || die "密钥/配置备份失败，已中止"
fi

log "4/5 切换代码与构建产物（完整保留 pgdata/、data/、.env）"
ROLLBACK_DIR="$APP_REAL/.rollback_before_41451_$TS"
mkdir -p "$ROLLBACK_DIR"
for item in src .next node_modules package.json package-lock.json next.config.ts tsconfig.json start-publish.js; do
  [ -e "$APP_REAL/$item" ] && mv "$APP_REAL/$item" "$ROLLBACK_DIR/"
done
for item in src .next node_modules .env.example drizzle.config.ts eslint.config.mjs next.config.ts package.json package-lock.json pg-embedded.mjs postcss.config.mjs start-publish.js tsconfig.json LICENSE; do
  [ -e "$STAGE/app/$item" ] && cp -a "$STAGE/app/$item" "$APP_REAL/"
done
true

log "5/5 启动并等待健康检查 (PORT=$PORT_QQRT)"
sleep 8
HEALTH_OK=0
for i in $(seq 1 30); do
  if curl -fsS -m 5 "http://127.0.0.1:${PORT_QQRT}/api/health" >/tmp/qqrt-health-41451.json 2>/dev/null; then
    HEALTH_OK=1
    break
  fi
  # 网关未自动拉起时，手动启动一次
  if [ "$i" -eq 10 ] || [ "$i" -eq 20 ]; then
    if ! pgrep -f "next.*${PORT_QQRT}" >/dev/null 2>&1; then
      cd "$APP_REAL"
      PORT="$PORT_QQRT" nohup npm start >> "$APP_REAL/server.log" 2>&1 &
    fi
  fi
  sleep 2
done

if [ "$HEALTH_OK" -ne 1 ]; then
  die "服务未在预期时间内通过 /api/health。已保留数据库备份 $BACKUP_TAR 和旧代码目录 $ROLLBACK_DIR，请查看 $APP_REAL/server.log（或网关托管日志）"
fi

cat /tmp/qqrt-health-41451.json; echo
log "部署完成！"
log "  PGlite 备份 : $BACKUP_TAR"
log "  密钥/配置备份: $KEY_TAR"
log "  回滚目录    : $ROLLBACK_DIR（内含旧 src/.next/node_modules）"
