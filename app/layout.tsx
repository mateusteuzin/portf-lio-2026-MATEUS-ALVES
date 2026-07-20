import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import globalStyles from "./globals.css?raw";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const githubPagesUrl =
  "https://mateusteuzin.github.io/portf-lio-2026-MATEUS-ALVES";

export const metadata: Metadata = {
  metadataBase: new URL(`${githubPagesUrl}/`),
  title: "Mateus Alves — Desenvolvimento Web & Dados",
  description:
    "Portfólio de Mateus Alves: landing pages, sites institucionais, dashboards e soluções com banco de dados.",
  icons: {
    icon: [
      {
        url: `${githubPagesUrl}/favicon-32.png`,
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: `${githubPagesUrl}/favicon-192.png`,
        sizes: "192x192",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: `${githubPagesUrl}/apple-touch-icon.png`,
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    title: "Mateus Alves — Web & Data",
    description: "Sites que posicionam marcas. Dados que simplificam decisões.",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: `${githubPagesUrl}/og.webp`,
        width: 1200,
        height: 630,
        alt: "Mateus Alves — Desenvolvimento Web e Dados",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mateus Alves — Web & Data",
    description: "Sites que posicionam marcas. Dados que simplificam decisões.",
    images: [`${githubPagesUrl}/og.webp`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <style dangerouslySetInnerHTML={{ __html: globalStyles }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
