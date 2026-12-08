import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Club Atletico Liniers Voley",
  description: "Ayudanos a representar a Bahía Blanca en la Liga Federal de Vóley 2027. Donaciones para el equipo masculino del Club Liniers.",
  icons: {
    icon: '/Liniers_BB.png',
    apple: '/Liniers_BB.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}