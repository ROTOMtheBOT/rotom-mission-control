import os from "node:os";
import { execFileSync } from "node:child_process";
import { prisma } from "@/lib/prisma";

function diskUsedPercent(): number {
  try {
    const out = execFileSync("df", ["-P", "/"], { encoding: "utf-8" });
    const use = out.split("\n")[1]?.trim().split(/\s+/)[4] || "0%";
    return Number(use.replace("%", "")) || 0;
  } catch {
    return 0;
  }
}

export async function collectMetricPoint() {
  const total = os.totalmem();
  const used = total - os.freemem();
  const memUsed = (used / total) * 100;
  const cpuLoad = os.loadavg()[0] * 100 / Math.max(1, os.cpus().length);
  const diskUsed = diskUsedPercent();
  return prisma.metricPoint.create({ data: { cpuLoad, memUsed, diskUsed } });
}
