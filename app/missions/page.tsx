"use client";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/shell";

type Mission = { id: number; title: string; status: string; notes: string; updatedAt: string };

export default function MissionsPage() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [title, setTitle] = useState("");
  async function load() { const r = await fetch("/api/missions"); setMissions(await r.json()); }
  async function create() {
    await fetch("/api/missions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title, notes: "" }) });
    setTitle(""); load();
  }
  useEffect(() => { load(); }, []);
  return <AppShell><h1 className="text-2xl font-semibold mb-4">Misiones</h1>
    <div className="card mb-4 flex gap-2"><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Nueva misión" className="border rounded px-3 py-2 flex-1 bg-transparent"/><button onClick={create} className="px-4 py-2 rounded bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">Crear</button></div>
    <div className="card"><table className="w-full text-sm"><thead><tr className="text-left text-zinc-500"><th>ID</th><th>Título</th><th>Estado</th><th>Actualizado</th></tr></thead><tbody>{missions.map(m=><tr key={m.id} className="border-t border-zinc-200 dark:border-zinc-800"><td>{m.id}</td><td>{m.title}</td><td>{m.status}</td><td>{new Date(m.updatedAt).toLocaleString()}</td></tr>)}</tbody></table></div>
  </AppShell>;
}
