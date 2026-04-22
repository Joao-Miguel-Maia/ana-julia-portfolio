import { Inter, Archivo, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./lib/ThemeProvider";
import { LanguageProvider } from "./lib/LanguageProvider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "700", "800", "900"],
  display: "swap",
  variable: "--font-display",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-accent",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ana-julia-melo.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ana Júlia Melo — Arquitetura",
    template: "%s · Ana Júlia Melo",
  },
  description:
    "Portefólio de Ana Júlia Melo, estudante de Mestrado Integrado em Arquitetura no ISCTE-IUL. Projetos, exposições e explicações de geometria descritiva.",
  keywords: [
    "Ana Júlia Melo",
    "Arquitetura",
    "ISCTE",
    "Portefólio",
    "Geometria Descritiva",
    "Revit",
    "ArchiCAD",
    "Portugal",
  ],
  authors: [{ name: "Ana Júlia Melo" }],
  creator: "Ana Júlia Melo",
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: siteUrl,
    title: "Ana Júlia Melo — Arquitetura",
    description:
      "Estudante de Arquitetura no ISCTE-IUL. Projetos, exposições e explicações de geometria descritiva.",
    siteName: "Ana Júlia Melo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ana Júlia Melo — Arquitetura",
    description:
      "Estudante de Arquitetura no ISCTE-IUL. Projetos, exposições e explicações de geometria descritiva.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0b" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt"
      suppressHydrationWarning
      className={`${inter.variable} ${archivo.variable} ${instrument.variable}`}
    >
      <body className="min-h-screen bg-[rgb(var(--bg))] font-sans text-[rgb(var(--text))] antialiased">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
