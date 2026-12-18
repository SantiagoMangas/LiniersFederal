import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-inter",
});

const siteDescription =
  "Ayudanos a representar a Bahía Blanca en la Liga Federal de Vóley 2027. Donaciones para el equipo masculino del Club Liniers.";

function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Club Atletico Liniers Voley",
    template: "%s | Club Atletico Liniers Voley",
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    siteName: "Club Atletico Liniers Voley",
    title: "Club Atletico Liniers Voley — Liga Federal 2027",
    description: siteDescription,
    images: [
      {
        url: "/celebrando.jpeg",
        width: 1200,
        height: 630,
        alt: "Equipo masculino del Club Liniers celebrando",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Club Atletico Liniers Voley — Liga Federal 2027",
    description: siteDescription,
    images: ["/celebrando.jpeg"],
  },
  icons: {
    icon: "/Liniers_BB.png",
    apple: "/Liniers_BB.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="overflow-x-hidden font-sans">{children}</body>
    </html>
  );
}