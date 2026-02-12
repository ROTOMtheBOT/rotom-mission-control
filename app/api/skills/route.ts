import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await prisma.skill.findMany({ orderBy: { name: "asc" } });
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const b = await req.json();
  await prisma.skill.upsert({
    where: { name: String(b.name) },
    create: {
      name: String(b.name),
      source: String(b.source || "manual"),
      risk: String(b.risk || "unknown"),
      allowed: Boolean(b.allowed),
      notes: String(b.notes || "")
    },
    update: {
      source: String(b.source || "manual"),
      risk: String(b.risk || "unknown"),
      allowed: Boolean(b.allowed),
      notes: String(b.notes || "")
    }
  });
  return NextResponse.json({ ok: true });
}
