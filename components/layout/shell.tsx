"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Wrench, LayoutDashboard, Logs, Rocket, Cpu, Bot, Settings } from "lucide-react";
import { useEffect, useState } from "react";
import { dict, Locale } from "@/lib/i18n";

const nav = [
  ["/dashboard", "dashboard", LayoutDashboard],
  ["/missions", "missions", Rocket],
  ["/system", "system", Cpu],
  ["/openclaw", "openclaw", Bot],
  ["/logs", "logs", Logs],
  ["/skills", "skills", Wrench],
  ["/settings", "settings", Settings]
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [locale, setLocale] = useState<Locale>("es");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const l = (localStorage.getItem("locale") as Locale) || "es";
    const d = localStorage.getItem("theme") === "dark";
    setLocale(l); setDark(d);
    document.documentElement.classList.toggle("dark", d);
  }, []);

  function toggleLocale() {
    const n = locale === "es" ? "en" : "es";
    setLocale(n); localStorage.setItem("locale", n);
  }

  function toggleTheme() {
    const n = !dark; setDark(n); localStorage.setItem("theme", n ? "dark" : "light");
    document.documentElement.classList.toggle("dark", n);
  }

  const t = dict[locale];

  return <div className="min-h-screen bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
    <div className="flex">
      <aside className="w-64 min-h-screen border-r border-zinc-200 dark:border-zinc-800 p-4">
        <div className="flex items-center gap-2 font-semibold mb-6"><Activity className="w-4 h-4"/> Mission Control</div>
        <nav className="space-y-1">
          {nav.map(([href, k, Icon]) => <Link key={href} href={href} className={`flex gap-2 px-3 py-2 rounded-lg ${pathname===href?"bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900":"hover:bg-zinc-200 dark:hover:bg-zinc-800"}`}>
            <Icon className="w-4 h-4 mt-0.5"/> {t[k]}
          </Link>)}
        </nav>
      </aside>
      <main className="flex-1">
        <header className="h-14 border-b border-zinc-200 dark:border-zinc-800 px-6 flex items-center justify-end gap-2">
          <button onClick={toggleLocale} className="px-3 py-1.5 text-sm rounded-md border">{locale === "es" ? "EN" : "ES"}</button>
          <button onClick={toggleTheme} className="px-3 py-1.5 text-sm rounded-md border">{dark ? t.light : t.dark}</button>
        </header>
        <div className="p-6">{children}</div>
      </main>
    </div>
  </div>;
}
