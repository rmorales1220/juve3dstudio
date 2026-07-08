import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const serif = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl = "https://juve3dstudio.com";
const description =
  "Diego de Leon (juve3dstudio) — creador de contenido de arquitectura y construccion. Divulgacion, asesoria, proyecto arquitectonico y colaboraciones. 3.2M seguidores.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "juve3dstudio — Diego de Leon | Arquitectura y construccion",
    template: "%s | juve3dstudio",
  },
  description,
  keywords: [
    "juve3dstudio",
    "Diego de Leon",
    "arquitectura",
    "construccion",
    "El Arqui",
    "divulgacion arquitectonica",
    "asesoria",
    "proyecto arquitectonico",
  ],
  authors: [{ name: "Diego de Leon" }],
  creator: "Diego de Leon",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: siteUrl,
    siteName: "juve3dstudio",
    title: "juve3dstudio — Diego de Leon | Arquitectura y construccion",
    description,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "juve3dstudio — Construccion y arquitectura, sin rodeos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "juve3dstudio — Diego de Leon",
    description,
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0d0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
