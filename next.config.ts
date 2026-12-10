import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // data/db.json is read at request time, so it must be shipped with the server code.
  outputFileTracingIncludes: {
    "/*": ["./data/**/*"],
  },
  experimental: {
    // The "new item" form uploads up to 4 pictures of 8 MB each.
    serverActions: { bodySizeLimit: "40mb" },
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
