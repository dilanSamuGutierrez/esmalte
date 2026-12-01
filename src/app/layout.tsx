import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Google Fonts no responde desde el entorno de build: fuentes locales (woff2 de @fontsource)
const titulo = localFont({
  src: [
    { path: "../fuentes/familjen-grotesk-latin-400-normal.woff2", weight: "400" },
    { path: "../fuentes/familjen-grotesk-latin-500-normal.woff2", weight: "500" },
    { path: "../fuentes/familjen-grotesk-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "../fuentes/familjen-grotesk-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--fuente-titulo",
  display: "swap",
});

const sans = localFont({
  src: [
    { path: "../fuentes/figtree-latin-400-normal.woff2", weight: "400" },
    { path: "../fuentes/figtree-latin-500-normal.woff2", weight: "500" },
    { path: "../fuentes/figtree-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--fuente-sans",
  display: "swap",
});

const mono = localFont({
  src: [{ path: "../fuentes/dm-mono-latin-400-normal.woff2", weight: "400" }],
  variable: "--fuente-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://esmalte.example"), // dominio de ejemplo
  title: "Esmalte · Estudio dental en Usaquén, Bogotá",
  description:
    "Ortodoncia invisible, diseño de sonrisa, implantes y blanqueamiento en el norte de Bogotá. Valoración con escáner 3D y plan por etapas. Agenda por WhatsApp.",
  openGraph: {
    title: "Esmalte · Estudio dental en Usaquén",
    description: "Valoración con escáner 3D, plan con simulación en 48 horas y pagos por etapas.",
    locale: "es_CO",
    type: "website",
    images: [{ url: "/imagenes/hero-sonrisa.jpg", width: 2400, height: 1350 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#eef2f1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${titulo.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
