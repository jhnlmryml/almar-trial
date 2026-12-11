import type { NextConfig } from "next";

const isPublicProduction = process.env.VERCEL_ENV === "production";
const noindexHeader = { key: "X-Robots-Tag", value: "noindex, nofollow" };

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  async headers() {
    if (!isPublicProduction) {
      return [{ source: "/:path*", headers: [noindexHeader] }];
    }

    return [
      { source: "/", headers: [{ key: "X-Robots-Tag", value: "index, follow" }] },
      { source: "/admin/:path*", headers: [noindexHeader] },
      { source: "/private/:path*", headers: [noindexHeader] },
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
