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
  title: "AirSchool - Qualidade do Ar para Escolas",
  description: "Indicador de qualidade do ar para prevenção de doenças respiratórias nas cidades mais frias do Paraná",
  keywords: ["qualidade do ar", "poluição", "saúde respiratória", "Paraná", "escolas", "AQI"],
  authors: [{ name: "AirSchool Team" }],
  openGraph: {
    title: "AirSchool - Qualidade do Ar para Escolas",
    description: "Indicador de qualidade do ar para prevenção de doenças respiratórias nas cidades mais frias do Paraná",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
