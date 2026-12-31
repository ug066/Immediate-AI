import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://*.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws: wss:" : ""} https://www.googletagmanager.com https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://api.binance.com https://api.coingecko.com https://meridianc-au.com`,
  "media-src 'self'",
  "frame-src https://www.googletagmanager.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const LONG_CACHE = "public, max-age=31536000, immutable";
const MEDIUM_CACHE = "public, max-age=2592000";

const cachedAssets: Array<{ source: string; cache: string }> = [
  { source: "/videos/:path*", cache: LONG_CACHE },
  { source: "/images/:path*", cache: LONG_CACHE },
  { source: "/images/banner-img.webp", cache: LONG_CACHE },
  { source: "/logo.webp", cache: LONG_CACHE },
  { source: "/favicon.webp", cache: LONG_CACHE },
  { source: "/favicon.ico", cache: LONG_CACHE },
  { source: "/apple-touch-icon.png", cache: LONG_CACHE },
  { source: "/opengraph-image.jpg", cache: LONG_CACHE },
  { source: "/immediateai-img02.avif", cache: LONG_CACHE },
  { source: "/immediateai-img03.avif", cache: LONG_CACHE },
  { source: "/immediateai-img04.avif", cache: LONG_CACHE },
  { source: "/immediateai-img05.svg", cache: LONG_CACHE },
  { source: "/immediateai-img06.avif", cache: LONG_CACHE },
  { source: "/vendor/:path*", cache: MEDIUM_CACHE },
];

const nextConfig: NextConfig = {
  experimental: {
    inlineCss: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
        ],
      },
      ...cachedAssets.map(({ source, cache }) => ({
        source,
        headers: [{ key: "Cache-Control", value: cache }],
      })),
    ];
  },
};

export default nextConfig;
