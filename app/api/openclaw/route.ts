import { NextResponse } from "next/server";
import { execFileSync } from "node:child_process";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const out = execFileSync("sudo", ["-n", "openclaw", "gateway", "status"], { encoding: "utf-8", timeout: 6000 });
    const healthy = /running|active|ok/i.test(out);
    return NextResponse.json({ status: healthy ? "ok" : "degraded", detail: out.slice(0, 600) });
  } catch {
    return NextResponse.json({ status: "degraded" });
  }
}
