# Rotom Mission Control v2

Professional SaaS-style Mission Control panel for Ubuntu 22.04 + OpenClaw.

## Delivered
- Spanish-first UI with EN toggle
- Sidebar + topbar navigation
- Dark mode toggle (persisted)
- Routes: `/dashboard`, `/missions`, `/system`, `/openclaw`, `/logs`, `/skills`, `/settings`
- 15-minute charts (CPU/RAM/Disk), collector tick every 7s from dashboard client
- SQLite + Prisma persistence (missions, metrics, action logs, skills)
- Secure allowlisted mission runner (`sudo -n` + fixed command map)
- Strict output sanitization/redaction before storing logs
- OpenClaw Control UI launch button + optional safe proxy endpoint
- Deploy scripts + systemd unit + runbook

## Stack
- Next.js 14, TypeScript, Tailwind, Lucide icons
- Prisma + SQLite

## Paths
- App: `/home/rotom/rotom-mission-control`
- OpenClaw docker stack: `/home/rotom/openclaw-docker`
- DB: `/home/rotom/rotom-mission-control/data/mission-control.db`

## Install
```bash
cd /home/rotom/rotom-mission-control
./scripts/setup.sh
./scripts/deploy-systemd.sh
```

## Minimal sudoers (example)
Use `visudo` and restrict tightly:
```sudoers
rotom ALL=(root) NOPASSWD: /usr/bin/install, /bin/systemctl daemon-reload, /bin/systemctl enable --now rotom-mission-control.service, /bin/systemctl restart rotom-mission-control.service, /bin/systemctl --no-pager status rotom-mission-control.service, /usr/bin/openclaw gateway status, /usr/bin/docker ps --format *, /usr/bin/docker logs --tail * openclaw-gateway, /bin/systemctl status --no-pager rotom-mission-control.service, /usr/bin/uptime
```
Adjust binary paths for your host.

## ts.net / tailscale access
Recommended:
1. Keep app on `127.0.0.1:3600`
2. Publish through Tailscale only (`tailscale serve` or ts.net reverse proxy)
3. Avoid public `0.0.0.0` exposure

Example:
```bash
tailscale serve --bg 443 http://127.0.0.1:3600
```

## Verification checklist
- [ ] `npm run check` and `npm run build` pass
- [ ] `systemctl status rotom-mission-control` is active
- [ ] `ss -ltnp | grep 3600` shows loopback bind
- [ ] `/dashboard` renders charts with recent points
- [ ] `/api/openclaw` returns status
- [ ] `/api/actions` executes allowlisted commands only
- [ ] Logs show `[REDACTED]` for sensitive values

## Blackboard sync (browser session)
1. Set `BLACKBOARD_BASE_URL` in `.env`.
2. Run one-time interactive login:
```bash
npm run blackboard:login
```
3. Sync tasks to JSON:
```bash
npm run blackboard:sync
```
4. Read latest sync:
```bash
curl -s http://127.0.0.1:3600/api/blackboard
```
