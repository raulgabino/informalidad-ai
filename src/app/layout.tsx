import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IA e Informalidad en Mexico | InformalidadAI",
  description:
    "Explorando como la inteligencia artificial generativa impacta al mercado laboral mexicano, donde 6 de cada 10 trabajadores son informales.",
  openGraph: {
    title: "IA e Informalidad en Mexico",
    description:
      "La IA generativa viene por tu trabajo? Depende de donde vives, que haces y si tienes internet.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
