"use client";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/shell";

type L = { id: number; action: string; success: boolean; createdAt: string; output: string };

export default function LogsPage() {
  const [rows, setRows] = useState<L[]>([]);
  useEffect(() => { fetch('/api/logs').then(r=>r.json()).then(setRows).catch(()=>setRows([])); }, []);
  return <AppShell><h1 className="text-2xl font-semibold mb-4">Logs</h1>
    <div className="card space-y-3">{rows.map(r=><div key={r.id} className="border rounded p-3 text-sm"><div className="font-medium">{r.action} · {r.success ? "ok" : "fail"}</div><div className="text-xs text-zinc-500">{new Date(r.createdAt).toLocaleString()}</div><pre className="mt-2 text-xs whitespace-pre-wrap">{r.output}</pre></div>)}</div>
  </AppShell>;
}
