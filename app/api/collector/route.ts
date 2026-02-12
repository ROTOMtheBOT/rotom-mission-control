import { NextResponse } from "next/server";
import { collectMetricPoint } from "@/lib/metrics";

export async function POST() {
  const row = await collectMetricPoint();
  return NextResponse.json({ ok: true, id: row.id });
}
