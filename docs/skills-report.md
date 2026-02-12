# Skills / Plugins Security Report

## Scope
Initial research baseline for skill/plugin allowlisting in Mission Control.

## Risk model
- **Low**: local read-only helper skills, no shell, no network egress.
- **Medium**: controlled shell/API read operations, bounded outputs.
- **High**: arbitrary command execution, file writes outside app dir, credential access, outbound network to unknown hosts.

## Allowlist policy
1. Default deny for new skills/plugins.
2. Store each candidate in SQLite (`skills` table) with `risk`, `source`, `notes`, and `allowed` flag.
3. Require manual review for all `medium/high` entries.
4. Reject any plugin requiring persistent secrets in UI.
5. Re-review quarterly or on version change.

## Initial recommendations
- Allow only explicitly reviewed operations exposed by `/api/actions` map.
- Keep OS command list static in source control.
- Record all action execution in `action_logs` with secret redaction.
- Add CI check to fail if allowlist changed without review in PR.
