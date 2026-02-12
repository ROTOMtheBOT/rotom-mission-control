import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const since = new Date(Date.now() - 15 * 60 * 1000);
  const points = await prisma.metricPoint.findMany({ where: { createdAt: { gte: since } }, orderBy: { createdAt: "asc" } });
  return NextResponse.json({ points });
}
