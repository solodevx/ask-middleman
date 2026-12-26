import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/config/site";

const body = localFont({
  src: [
    { path: "../fonts/hanken-grotesk-latin-wght-normal.woff2", weight: "100 900" },
  ],
  variable: "--font-body",
});
const naira = localFont({
  src: "../fonts/hanken-grotesk-latin-ext-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-naira",
  preload: false,
});
const title = localFont({
  src: "../fonts/playfair-display-latin-wght-normal.woff2",
  weight: "400 900",
  variable: "--font-title",
});
const wide = localFont({
  src: "../fonts/archivo-latin-wdth-normal.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-wide",
  preload: false,
});

// On a preview address the shared picture must load from that address
const previewHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(previewHost ? `https://${previewHost}` : site.url),
  title: {
    default: `${site.name} | Land, houses and shortlets`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: { siteName: site.name, images: [{ url: "/share.jpg", width: 1200, height: 630, alt: site.name }] },
  // Not for Google until launch
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#232323" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${naira.variable} ${title.variable} ${wide.variable}`}>
      <body>{children}</body>
    </html>
  );
}
