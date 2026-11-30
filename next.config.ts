import path from "node:path";
import type { NextConfig } from "next";

const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // media files are named after their original Wix media id and never change
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [
      { source: "/media/:path*", headers: immutable },
      { source: "/fonts/:path*", headers: immutable },
    ];
  },
  async redirects() {
    return [
      // Wix blog pagination / category URLs -> blog feed
      { source: "/blog/page/:page", destination: "/blog", permanent: true },
      { source: "/blog/categories/:category*", destination: "/blog", permanent: true },
      // Wix default aliases
      { source: "/home", destination: "/", permanent: true },
      { source: "/search-results", destination: "/search", permanent: true },
      { source: "/about", destination: "/resume", permanent: true },
      { source: "/hakkimda", destination: "/resume", permanent: true },
      { source: "/iletisim", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
