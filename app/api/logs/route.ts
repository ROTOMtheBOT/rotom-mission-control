import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await prisma.actionLog.findMany({ orderBy: { createdAt: "desc" }, take: 80 });
  return NextResponse.json(rows);
}
