import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { GUIDES } from "@/content/guides";

/*
 * lastModified is a fixed date per page. Update the date when a page's
 * content really changes; a date that changes on every build tells search
 * engines nothing and can be ignored by them.
 */
const CONTENT_UPDATED = "2026-12-02";
const NEW_PAGES_UPDATED = "2026-12-30";
const PRIVACY_UPDATED = "2026-12-30";

const ROUTES: Array<{
  path: string;
  priority: number;
  lastModified: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
}> = [
  { path: "", priority: 1, lastModified: CONTENT_UPDATED, changeFrequency: "weekly" },
  { path: "/ai-trading-platform", priority: 0.9, lastModified: CONTENT_UPDATED, changeFrequency: "monthly" },
  { path: "/ai-trading-chart-analysis", priority: 0.9, lastModified: CONTENT_UPDATED, changeFrequency: "monthly" },
  { path: "/automated-trading-system", priority: 0.8, lastModified: CONTENT_UPDATED, changeFrequency: "monthly" },
  { path: "/automated-trading-software", priority: 0.8, lastModified: CONTENT_UPDATED, changeFrequency: "monthly" },
  { path: "/ai-trading-assistant", priority: 0.8, lastModified: CONTENT_UPDATED, changeFrequency: "monthly" },
  { path: "/guides", priority: 0.8, lastModified: CONTENT_UPDATED, changeFrequency: "weekly" },
  { path: "/about", priority: 0.6, lastModified: NEW_PAGES_UPDATED, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.7, lastModified: NEW_PAGES_UPDATED, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.6, lastModified: CONTENT_UPDATED, changeFrequency: "yearly" },
  { path: "/risk-disclaimer", priority: 0.5, lastModified: "2026-11-30", changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.3, lastModified: PRIVACY_UPDATED, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.3, lastModified: "2026-03-03", changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ROUTES.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
  const guides = GUIDES.map((g) => ({
    url: `${SITE_URL}/guides/${g.slug}`,
    lastModified: g.updated,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...guides];
}
