export const SITE_URL = "https://immediateai.cc";

export function seo(path: string) {
  return {
    alternates: { canonical: `${SITE_URL}${path}` },
  } as const;
}
