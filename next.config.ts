import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the dev server run its scripts when opened via these addresses
  // as well as localhost. Development only.
  allowedDevOrigins: ["127.0.0.1", "192.168.56.1"],
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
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
