import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Note: i18n is handled via App Router [locale] folder structure and middleware
  // Do NOT add i18n config here - that's for Pages Router only
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
  },
  // Holy Surf Camp proposal: a self-contained static page in public/proposals/holy-surf-camp.
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/:locale(en|de)/proposals/holy-surf-camp",
          destination: "/proposals/holy-surf-camp/index.html",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },
  output: "standalone",
};

export default nextConfig;
