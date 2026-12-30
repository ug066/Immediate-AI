import type { Metadata } from "next";

export const SITE_URL = "https://immediateai.cc";
export const SITE_NAME = "Immediate AI";
export const SUPPORT_EMAIL = "support@immediateai.cc";

export const SHARE_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Immediate AI - AI trading platform with market analysis, signals, paper trading and backtesting",
};

type PageMetaInput = {
  path: string;
  title: string;
  description: string;
  /** Use the title exactly as given, without the "| Immediate AI" suffix. */
  absoluteTitle?: boolean;
  noindex?: boolean;
  type?: "website" | "article";
};

/**
 * Full per-page metadata: title, description, canonical, Open Graph and
 * Twitter tags. Next.js merges metadata shallowly, so every page must send
 * its own openGraph/twitter objects or the layout defaults are used as-is.
 * The share image (app/opengraph-image.jpg) is set explicitly for the same reason.
 */
export function pageMeta({
  path,
  title,
  description,
  absoluteTitle = false,
  noindex = false,
  type = "website",
}: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(noindex
      ? { robots: { index: false, follow: false } }
      : { alternates: { canonical: url } }),
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}

/** Kept for backwards compatibility: canonical only. Prefer pageMeta(). */
export function seo(path: string) {
  return {
    alternates: { canonical: `${SITE_URL}${path}` },
  } as const;
}

/** FAQPage structured data for Google rich results. */
export function faqLd(items: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
