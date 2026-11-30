import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Immediate AI | AI Trading Platform",
    template: "%s | Immediate AI",
  },
  description:
    "Immediate AI is an AI trading platform built for global traders. Get AI market analysis, chart analysis, trading signals, a paper trading simulator, a strategy builder and backtesting in one place.",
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
  icons: {
    icon: [{ url: "/favicon.webp", type: "image/webp" }],
  },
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
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
