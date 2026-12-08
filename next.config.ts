import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // node-postgres is a Node-only dependency; keep it out of the server bundle.
  serverExternalPackages: ["pg"],
  images: {
    // Swap in your real image host here once photography is delivered.
    // remotePatterns: [{ protocol: "https", hostname: "images.clearpathcleaners.com" }],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // /services was folded into /commercial and /residential.
    return [{ source: "/services", destination: "/commercial", permanent: true }];
  },
};

export default nextConfig;
