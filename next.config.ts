import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Vercel's builder runs static generation with 1 worker, which sends every
  // page's result back in one IPC message; past ~1,500 pages that message
  // exceeds V8's max string length (RangeError: Invalid string length).
  // Each page's result also grows with the post count, so the batches must
  // shrink as posts are added: four workers overflowed again at ~555 posts
  // (~2,150 pages). Eight workers split the pages into eight smaller batches.
  experimental: { cpus: 8 },
  partialPrefetching: true,
  outputFileTracingIncludes: {
    "/*": ["./assets/fonts/**/*", "./public/logo.png"],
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
