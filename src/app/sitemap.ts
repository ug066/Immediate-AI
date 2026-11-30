import type { MetadataRoute } from "next";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const ROUTES: Array<{ path: string; priority: number }> = [
  { path: "", priority: 1 },
  { path: "/ai-trading-platform", priority: 0.9 },
  { path: "/ai-trading-chart-analysis", priority: 0.9 },
  { path: "/automated-trading-system", priority: 0.8 },
  { path: "/automated-trading-software", priority: 0.8 },
  { path: "/ai-trading-assistant", priority: 0.8 },
  { path: "/contact", priority: 0.6 },
  { path: "/risk-disclaimer", priority: 0.5 },
  { path: "/privacy-policy", priority: 0.3 },
  { path: "/terms-and-conditions", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({
    url: `${BASE}${r.path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: r.priority,
  }));
}
