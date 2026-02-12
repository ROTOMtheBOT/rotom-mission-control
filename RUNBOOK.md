# RUNBOOK - Rotom Mission Control

## Deploy
```bash
cd /home/rotom/rotom-mission-control
./scripts/setup.sh
./scripts/deploy-systemd.sh
```

## Operate
```bash
sudo -n systemctl status rotom-mission-control.service
sudo -n systemctl restart rotom-mission-control.service
journalctl -u rotom-mission-control.service -n 100 --no-pager
```

## OpenClaw integration
- Gateway expected at `ws://127.0.0.1:18789`
- Control UI button points to `OPENCLAW_CONTROL_UI_URL`
- Optional proxy route: `/api/openclaw/proxy?path=/` (disabled by default)

## Security
- Loopback bind only (`127.0.0.1:3600`)
- Mission actions are hard allowlisted and executed only with `sudo -n`
- Outputs are sanitized before persistence/display

## Backup / rollback
- Setup script creates `/home/rotom/backups/rotom-mission-control-*.tgz`
- Rollback:
```bash
cd /home/rotom
tar -xzf backups/rotom-mission-control-<timestamp>.tgz
```
