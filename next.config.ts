import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain files in out/ for Firebase Hosting. There is no server to resize images, so keep the ones in public/ small.
  output: "export",
  images: { unoptimized: true },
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
