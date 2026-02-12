export type Locale = "es" | "en";

type Dict = Record<string, string>;

export const dict: Record<Locale, Dict> = {
  es: {
    dashboard: "Dashboard",
    missions: "Misiones",
    system: "Sistema",
    openclaw: "OpenClaw",
    logs: "Logs",
    skills: "Skills",
    settings: "Ajustes",
    dark: "Oscuro",
    light: "Claro",
    overview: "Resumen",
    last15m: "Últimos 15 minutos",
    run: "Ejecutar",
    create: "Crear"
  },
  en: {
    dashboard: "Dashboard",
    missions: "Missions",
    system: "System",
    openclaw: "OpenClaw",
    logs: "Logs",
    skills: "Skills",
    settings: "Settings",
    dark: "Dark",
    light: "Light",
    overview: "Overview",
    last15m: "Last 15 minutes",
    run: "Run",
    create: "Create"
  }
};
