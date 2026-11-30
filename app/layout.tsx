import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tjcpaintingfinishing.com";

export const metadata: Metadata = {
  title: {
    template: "%s | TJC Painting & Finishing",
    default:
      "TJC Painting & Finishing | Residential Painters North Shore & Merrimack Valley MA",
  },
  description:
    "TJC Painting & Finishing provides professional residential painting, trim and finish work, exterior painting, and deck staining for homeowners across the North Shore and Merrimack Valley, Massachusetts.",
  metadataBase: new URL(SITE_URL),
  keywords: [
    "interior painters North Shore MA",
    "exterior painters North Shore MA",
    "residential painting North Shore MA",
    "house painters Merrimack Valley MA",
    "trim painting North Shore MA",
    "deck staining North Shore MA",
    "painter Topsfield MA",
    "painter Ipswich MA",
    "painter Newburyport MA",
    "painter Andover MA",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "TJC Painting & Finishing",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TJC Painting & Finishing — Residential Painters North Shore MA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
