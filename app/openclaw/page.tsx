"use client";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/shell";

export default function OpenClawPage() {
  const [status, setStatus] = useState("checking");
  const controlUrl = process.env.NEXT_PUBLIC_OPENCLAW_CONTROL_UI_URL || "http://127.0.0.1:18789";
  useEffect(() => {
    fetch("/api/openclaw").then(r=>r.json()).then(j=>setStatus(j.status)).catch(()=>setStatus("degraded"));
  }, []);
  return <AppShell>
    <h1 className="text-2xl font-semibold mb-4">OpenClaw</h1>
    <div className="card mb-4">Estado gateway: <b>{status}</b></div>
    <div className="card flex items-center justify-between">
      <div>
        <div className="font-medium">Control UI oficial</div>
        <div className="text-sm text-zinc-500">Abrir en pestaña nueva (recomendado por CSP).</div>
      </div>
      <a href={controlUrl} target="_blank" className="px-4 py-2 rounded bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">Abrir Control UI</a>
    </div>
  </AppShell>;
}
