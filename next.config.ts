import type { NextConfig } from "next";
import packageJson from "./package.json";

const allowedDevOrigins = Array.from(
  new Set(
    [
      "127.0.0.1",
      "localhost",
      ...(process.env.NEXT_ALLOWED_DEV_ORIGINS?.split(",").map((origin) =>
        origin.trim(),
      ) ?? []),
    ].filter(Boolean),
  ),
);

// Versions the service worker's caches per deploy (see public/sw.js).
const serviceWorkerVersion = (
  process.env.VERCEL_GIT_COMMIT_SHA ??
  process.env.GITHUB_SHA ??
  Date.now().toString(36)
).slice(0, 12);

const nextConfig: NextConfig = {
  allowedDevOrigins,
  env: {
    // Shown in the public footer; read at build time so it never drifts from package.json.
    NEXT_PUBLIC_APP_VERSION: packageJson.version,
    NEXT_PUBLIC_SW_VERSION: serviceWorkerVersion,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year in seconds
  },
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "Service-Worker-Allowed",
            value: "/",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
