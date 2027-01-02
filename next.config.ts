import type { NextConfig } from "next";
import { componentHref, sectionPages } from "./src/lib/section-pages";

const securityHeaders = [
  // Only this site may show its pages in a frame. The previews in the docs need that.
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  poweredByHeader: false,
  // src/app/global-not-found.tsx
  experimental: { globalNotFound: true },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/components", destination: "/docs/components", permanent: true },
      { source: "/components/:slug", destination: "/docs/components/:slug", permanent: true },
      // Dark Admin got the name Orion on 2027-01-01.
      { source: "/templates/dark-admin", destination: "/templates/orion", permanent: true },
      { source: "/live/dark-admin/:path*", destination: "/live/orion/:path*", permanent: true },
      { source: "/r/dark-admin.json", destination: "/r/orion.json", permanent: true },
      // The pricing page became the Pro page on 2027-01-02.
      { source: "/pricing", destination: "/pro", permanent: false },
      // Drafts that were in the gallery until 2026-12-29. Not permanent, they can come back.
      { source: "/templates/:slug(saas-landing|agency-landing|pricing-page|admin-dashboard|analytics-dashboard|store-dashboard)", destination: "/templates", permanent: false },
      ...Object.values(sectionPages)
        .flat()
        .map((slug) => ({ source: `/docs/components/${slug}`, destination: componentHref(slug), permanent: true })),
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
