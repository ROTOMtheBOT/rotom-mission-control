"use client";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/shell";
import { MiniLine } from "@/components/charts/mini-line";

type Point = { cpuLoad: number; memUsed: number; diskUsed: number; createdAt: string };

export default function Dashboard() {
  const [points, setPoints] = useState<Point[]>([]);
  async function refresh() {
    await fetch("/api/collector", { method: "POST" });
    const r = await fetch("/api/metrics");
    const j = await r.json();
    setPoints(j.points || []);
  }
  useEffect(() => {
    refresh();
    const id = setInterval(refresh, 7000);
    return () => clearInterval(id);
  }, []);
  const latest = points[points.length - 1];
  return <AppShell>
    <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
      <div className="card"><div className="text-sm text-zinc-500">CPU%</div><div className="text-2xl font-bold">{latest?.cpuLoad?.toFixed(1) ?? "-"}</div></div>
      <div className="card"><div className="text-sm text-zinc-500">RAM%</div><div className="text-2xl font-bold">{latest?.memUsed?.toFixed(1) ?? "-"}</div></div>
      <div className="card"><div className="text-sm text-zinc-500">Disk%</div><div className="text-2xl font-bold">{latest?.diskUsed?.toFixed(1) ?? "-"}</div></div>
    </div>
    <div className="grid md:grid-cols-3 gap-4">
      <div className="card"><div className="text-sm mb-2">CPU (15m)</div><MiniLine values={points.map(p => p.cpuLoad)} color="#3b82f6"/></div>
      <div className="card"><div className="text-sm mb-2">RAM (15m)</div><MiniLine values={points.map(p => p.memUsed)} color="#16a34a"/></div>
      <div className="card"><div className="text-sm mb-2">Disk (15m)</div><MiniLine values={points.map(p => p.diskUsed)} color="#a855f7"/></div>
    </div>
  </AppShell>;
}
