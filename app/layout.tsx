import type { Metadata } from "next";
import globalStyles from "./globals.css?raw";

const githubPagesUrl =
  "https://mateusteuzin.github.io/portf-lio-2026-MATEUS-ALVES";

export const metadata: Metadata = {
  metadataBase: new URL(`${githubPagesUrl}/`),
  title: "Mateus Alves — Desenvolvimento Web & Dados",
  description:
    "Crio sites, lojas e cardápios online para receber pedidos, além de sistemas para gerenciar estoque, vendas e caixa.",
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
    description:
      "Sites, agendamentos, lojas e cardápios para pedidos online. Peça um orçamento pelo WhatsApp.",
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
    description:
      "Sites, agendamentos, lojas e cardápios para pedidos online. Peça um orçamento pelo WhatsApp.",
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
        {/* Register before the Vinext router. These static pages only use
            history traversal within the same URL for native section hashes. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function () {
          var page = location.pathname + location.search;
          window.addEventListener('popstate', function (event) {
            if (location.pathname + location.search === page) event.stopImmediatePropagation();
          });
        })();`,
          }}
        />
        <link
          rel="preload"
          href={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/inter.woff2"}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <style
          dangerouslySetInnerHTML={{
            __html: globalStyles.replaceAll(
              "BASE_PATH",
              process.env.NEXT_PUBLIC_BASE_PATH ?? "",
            ),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
