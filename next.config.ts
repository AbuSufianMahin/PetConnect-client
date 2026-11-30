import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  // 90 is for large photographs, such as the auth page picture.
  images: {
    qualities: [75, 90],
    // Pet photos are uploaded to Cloudinary.
    remotePatterns: [new URL("https://res.cloudinary.com/dlrzwaoga/image/upload/**")],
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
