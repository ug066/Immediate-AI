import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import RevealInit from "@/components/RevealInit";
import Analytics from "@/components/Analytics";
import { SITE_URL, SITE_NAME } from "@/lib/seo";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const DEFAULT_DESCRIPTION =
  "Immediate AI is an AI trading platform with market analysis, chart analysis, signals, paper trading, a strategy builder and backtesting in one place.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "Immediate AI | AI Trading Platform",
    template: "%s | Immediate AI",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "ai trading platform",
    "trading bot",
    "ai trading",
    "automated trading system",
    "automated trading software",
    "ai trading assistant",
    "ai trading chart analysis",
    "ai trading analyzer",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "3WZAqf4b8tbKli5IVC2_B0gkxgyOHcln0BeBOet0-uM",
  },
  openGraph: {
    title: "Immediate AI | AI Trading Platform",
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Immediate AI | AI Trading Platform",
    description: DEFAULT_DESCRIPTION,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.webp", type: "image/webp", sizes: "128x128" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} bg-ink text-paper font-body antialiased`}
      >
        <Analytics />
        <RevealInit />
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
