#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/home/rotom/rotom-mission-control"
BACKUP_ROOT="/home/rotom/backups"
TS="$(date +%Y%m%d-%H%M%S)"

echo "[check] user=$(id -un) host=$(hostname)"
command -v node >/dev/null
command -v npm >/dev/null

if [[ -d "$APP_DIR" ]]; then
  mkdir -p "$BACKUP_ROOT"
  BACKUP_PATH="$BACKUP_ROOT/rotom-mission-control-$TS.tgz"
  echo "[backup] creating $BACKUP_PATH"
  tar -czf "$BACKUP_PATH" -C /home/rotom rotom-mission-control
fi

mkdir -p "$APP_DIR/data"
rsync -a --delete --exclude node_modules --exclude .next ./ "$APP_DIR/"
cd "$APP_DIR"
cp -n .env.example .env || true
npm ci
npm run prisma:generate
npm run prisma:push
npm run check
npm run build

echo "[ok] setup completed"
