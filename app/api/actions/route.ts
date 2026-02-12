import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { runAllowlistedAction } from "@/lib/actions";
import { sanitizeLog } from "@/lib/sanitize";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const { action } = await req.json();
  try {
    const result = await runAllowlistedAction(String(action));
    await prisma.actionLog.create({ data: {
      action: String(action),
      input: sanitizeLog(JSON.stringify({ action })),
      output: sanitizeLog(`${result.stdout}\n${result.stderr}`),
      success: true
    } });
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "unknown error";
    await prisma.actionLog.create({ data: {
      action: String(action),
      input: sanitizeLog(JSON.stringify({ action })),
      output: sanitizeLog(msg),
      success: false
    } });
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}
