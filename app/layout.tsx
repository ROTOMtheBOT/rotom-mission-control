import "./globals.css";

export const metadata = {
  title: "Rotom Mission Control",
  description: "Professional Mission Control panel for OpenClaw"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
