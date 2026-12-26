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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Land, houses and shortlets`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  // Not for Google until launch
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#232323" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${naira.variable} ${title.variable}`}>
      <body>{children}</body>
    </html>
  );
}
