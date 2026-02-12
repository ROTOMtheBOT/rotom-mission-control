import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "data", "blackboard", "tasks.json");
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ status: "empty", message: "No Blackboard sync yet" }, { status: 404 });
    }

    const raw = fs.readFileSync(filePath, "utf-8");
    const payload = JSON.parse(raw);
    return NextResponse.json({ status: "ok", ...payload });
  } catch {
    return NextResponse.json({ status: "error" }, { status: 500 });
  }
}
