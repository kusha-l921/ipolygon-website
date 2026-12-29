import type { NextConfig } from "next";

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
      { source: "/data-driven-marketing", destination: "/services/marketing", permanent: true },
      { source: "/data-centric-designing", destination: "/services/designing", permanent: true },
      { source: "/digital-media-buying-selling", destination: "/services", permanent: true },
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
