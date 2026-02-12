"use client";
import { AppShell } from "@/components/layout/shell";

export default function SettingsPage() {
  return <AppShell><h1 className="text-2xl font-semibold mb-4">Ajustes</h1>
    <div className="card">
      <p className="text-sm">Panel ES-first con toggle EN en topbar y tema claro/oscuro persistente por navegador.</p>
      <p className="text-sm mt-2">Para ts.net: publica solo sobre Tailscale, no Internet público.</p>
    </div>
  </AppShell>;
}
