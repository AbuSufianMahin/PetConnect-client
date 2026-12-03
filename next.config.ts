import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Puts the CSS in the HTML, so first paint doesn't wait on a stylesheet request.
    inlineCss: true,
  },
  cacheComponents: true,
  // 90 is for large photographs, such as the auth page picture.
  images: {
    qualities: [75, 90],
    // Pet photos are uploaded to Cloudinary.
    remotePatterns: [new URL("https://res.cloudinary.com/dlrzwaoga/image/upload/**")],
  },
  partialPrefetching: true,
};

export default nextConfig;
