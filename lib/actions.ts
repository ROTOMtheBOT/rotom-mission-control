import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

type AllowItem = { bin: string; args: string[]; description: string };

export const ACTION_ALLOWLIST: Record<string, AllowItem> = {
  gatewayStatus: { bin: "openclaw", args: ["gateway", "status"], description: "OpenClaw Gateway status" },
  dockerPs: { bin: "docker", args: ["ps", "--format", "{{.Names}}\t{{.Status}}"], description: "Docker containers" },
  dockerLogsGateway: { bin: "docker", args: ["logs", "--tail", "80", "openclaw-gateway"], description: "Gateway logs" },
  systemctlMissionControl: { bin: "systemctl", args: ["status", "--no-pager", "rotom-mission-control.service"], description: "Mission Control service" },
  uptime: { bin: "uptime", args: [], description: "Host uptime" }
};

export async function runAllowlistedAction(action: string) {
  const item = ACTION_ALLOWLIST[action];
  if (!item) throw new Error("Action not allowlisted");
  const { stdout, stderr } = await execFileAsync("sudo", ["-n", item.bin, ...item.args], {
    timeout: 8000,
    env: process.env
  });
  return { stdout, stderr, description: item.description };
}
