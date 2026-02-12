import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  if (process.env.OPENCLAW_PROXY_ENABLE !== "true") {
    return NextResponse.json({ error: "proxy disabled" }, { status: 403 });
  }
  const target = process.env.OPENCLAW_CONTROL_UI_URL || "http://127.0.0.1:18789";
  const path = req.nextUrl.searchParams.get("path") || "/";
  const url = new URL(path, target);
  const upstream = await fetch(url.toString(), { redirect: "manual" });
  const contentType = upstream.headers.get("content-type") || "text/plain";
  const body = await upstream.arrayBuffer();
  return new NextResponse(body, { headers: { "content-type": contentType, "x-proxied-by": "mission-control" } });
}
