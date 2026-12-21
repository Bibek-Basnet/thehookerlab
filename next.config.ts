import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Remove global unoptimized: true, restore optimization capability
    remotePatterns: [{ protocol: "https", hostname: "**" }],
    qualities: [75, 85],
    // Optional: reduce redundant variants and lower cache write pressure
    formats: ["image/webp"],
    minimumCacheTTL: 2678400, // 31 days, for images that don't change often
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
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
