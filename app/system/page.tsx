"use client";
import { useState } from "react";
import { AppShell } from "@/components/layout/shell";

export default function SystemPage() {
  const [output, setOutput] = useState("-");
  async function run(action: string) {
    const r = await fetch("/api/actions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action }) });
    const j = await r.json();
    setOutput((j.stdout || j.error || "") + (j.stderr ? `\n${j.stderr}` : ""));
  }
  return <AppShell><h1 className="text-2xl font-semibold mb-4">Sistema</h1>
    <div className="card space-x-2 mb-4">
      <button className="px-3 py-2 rounded border" onClick={() => run("gatewayStatus")}>Gateway status</button>
      <button className="px-3 py-2 rounded border" onClick={() => run("dockerPs")}>Docker ps</button>
      <button className="px-3 py-2 rounded border" onClick={() => run("systemctlMissionControl")}>Service status</button>
    </div>
    <pre className="card overflow-auto text-xs whitespace-pre-wrap">{output}</pre>
  </AppShell>;
}
