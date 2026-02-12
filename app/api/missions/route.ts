import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await prisma.mission.findMany({ orderBy: { updatedAt: "desc" }, take: 100 });
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const title = String(body.title || "").trim();
  if (!title) return NextResponse.json({ error: "title required" }, { status: 400 });
  const created = await prisma.mission.create({ data: { title, notes: String(body.notes || "") } });
  return NextResponse.json(created, { status: 201 });
}
