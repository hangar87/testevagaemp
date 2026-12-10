import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_URL } from "@/lib/content";
import "./globals.css";

const display = localFont({
  src: "./fonts/bricolage-grotesque-latin.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-bricolage",
});

const body = localFont({
  src: "./fonts/geist-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-geist",
});

const description =
  "Versalo translates your whole Shopify store into 30 languages in one click: products, pages, SEO tags and checkout. Starter plan from $19/month.";
const shareTitle = "Versalo: Sell in 30 languages by Friday";
const shareDescription =
  "Translate your whole Shopify store into 30 languages in one click. Products, pages, SEO tags and checkout included.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Versalo: Sell in 30 languages by Friday | Shopify translation app",
  description,
  alternates: { canonical: "/" },
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  openGraph: {
    type: "website",
    siteName: "Versalo",
    url: "/",
    title: shareTitle,
    description: shareDescription,
    images: [{ url: "/assets/og-image.jpg", width: 1200, height: 630, alt: shareTitle }],
  },
  twitter: { card: "summary_large_image", title: shareTitle, description: shareDescription },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1f4fe0",
};

// Created before any other script, so tag managers and checks find the array.
const DATA_LAYER_INIT = "window.dataLayer = window.dataLayer || [];";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: DATA_LAYER_INIT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
