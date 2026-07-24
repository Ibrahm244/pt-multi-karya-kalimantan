import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pt-multi-karya-kalimantan.vercel.app"),
  title: "PT Multi Karya Kalimantan — Kontraktor, Fabrikasi & Supplier",
  description:
    "PT Multi Karya Kalimantan menyediakan layanan konstruksi, fabrikasi, dan pengadaan material terpadu di seluruh Indonesia — infrastruktur, industri, dan proyek komersial.",
  keywords: [
    "kontraktor konstruksi",
    "general contractor",
    "fabrikasi baja",
    "supplier material",
    "PT Multi Karya Kalimantan",
    "kontraktor Kalimantan Timur",
  ],
  openGraph: {
    title: "PT Multi Karya Kalimantan — Kontraktor, Fabrikasi & Supplier",
    description:
      "Solusi konstruksi, fabrikasi, dan pengadaan terintegrasi untuk mendukung kesuksesan setiap proyek Anda.",
    type: "website",
    locale: "id_ID",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT Multi Karya Kalimantan — Kontraktor, Fabrikasi & Supplier",
    description:
      "Solusi konstruksi, fabrikasi, dan pengadaan terintegrasi untuk mendukung kesuksesan setiap proyek Anda.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
