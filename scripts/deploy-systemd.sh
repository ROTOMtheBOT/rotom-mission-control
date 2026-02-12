#!/usr/bin/env bash
set -euo pipefail

SERVICE="rotom-mission-control.service"
APP_DIR="/home/rotom/rotom-mission-control"

cd "$APP_DIR"

if ! sudo -n true 2>/dev/null; then
  echo "sudo -n is required (NOPASSWD for install/systemctl commands)."
  exit 1
fi

sudo -n install -m 0644 ./deploy/$SERVICE /etc/systemd/system/$SERVICE
sudo -n systemctl daemon-reload
sudo -n systemctl enable --now $SERVICE
sudo -n systemctl restart $SERVICE
sudo -n systemctl --no-pager status $SERVICE | head -n 30

echo "[ok] deployed"
