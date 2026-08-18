import type { Metadata } from "next";
import { Anton, Archivo } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFaqWidget } from "@/components/whatsapp/WhatsAppFaqWidget";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const defaultTitle = `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.url),
  title: {
    default: defaultTitle,
    template: `%s — ${siteConfig.brand.name}`,
  },
  description: siteConfig.brand.tagline,
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteConfig.brand.url,
    siteName: siteConfig.brand.name,
    title: defaultTitle,
    description: siteConfig.brand.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.brand.tagline,
  },
};

const brandStyle = {
  "--brand-bg": siteConfig.colores.bg,
  "--brand-surface": siteConfig.colores.surface,
  "--brand-surface-alt": siteConfig.colores.surfaceAlt,
  "--brand-border": siteConfig.colores.border,
  "--brand-accent": siteConfig.colores.accent,
  "--brand-accent-foreground": siteConfig.colores.accentForeground,
  "--brand-accent-blue": siteConfig.colores.accentBlue,
  "--brand-foreground": siteConfig.colores.foreground,
  "--brand-muted-foreground": siteConfig.colores.mutedForeground,
} as React.CSSProperties;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${anton.variable} ${archivo.variable} h-full antialiased`}
      style={brandStyle}
    >
      <body className="min-h-full flex flex-col bg-bg text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFaqWidget />
      </body>
    </html>
  );
}
