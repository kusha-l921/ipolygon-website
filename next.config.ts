import type { NextConfig } from "next";
import { gtmServices } from "./src/lib/gtm-services";

const serviceSlugs = gtmServices.map((s) => s.slug).join("|");

const nextConfig: NextConfig = {
  devIndicators: false,
  images: { qualities: [75, 90] },
  cacheComponents: true,
  partialPrefetching: true,
  // Keep links to the old WordPress addresses working after launch.
  async redirects() {
    return [
      { source: "/about-final", destination: "/about", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us-final", destination: "/contact", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/data-driven-marketing", destination: "/services#gtm-growth", permanent: true },
      { source: "/data-centric-designing", destination: "/services#gtm-studio", permanent: true },
      { source: "/digital-media-buying-selling", destination: "/services/gtm-media-buying", permanent: true },
      // Service pages from before the four GTM groups.
      { source: "/services/marketing", destination: "/services#gtm-growth", permanent: true },
      { source: "/services/designing", destination: "/services#gtm-studio", permanent: true },
    ];
  },
  // An unknown service page would start as a normal page and answer "200". Sent to an address that does not exist,
  // it gets the "page not found" page with a real 404.
  async rewrites() {
    return {
      beforeFiles: [{ source: `/services/:slug((?!(?:${serviceSlugs})$)[^/]+)`, destination: "/no-such-service" }],
      afterFiles: [],
      fallback: [],
    };
  },
  // The studio stays out of search engines and caches, and loads styles from this site only.
  async headers() {
    return [
      {
        source: "/studio",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Content-Security-Policy", value: "style-src 'self' 'unsafe-inline'; frame-ancestors 'none'" },
        ],
      },
    ];
  },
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
