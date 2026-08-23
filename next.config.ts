import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Swap in your real image host here once photography is delivered.
    // remotePatterns: [{ protocol: "https", hostname: "images.clearpathcleaners.com" }],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
