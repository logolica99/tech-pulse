import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Default HTML-limited bots (Bingbot, Twitterbot, Slackbot, …) skip the
  // prerender cache and dynamically render every page. Metadata is already in
  // the static HTML <head>, so serve those crawlers the same cached pages.
  htmlLimitedBots: /$^/,
  // Static generation workers send each page's result, including its "use
  // cache" resume data, back to the main process. lib/posts.ts keeps those
  // cache entries small and page-specific (no full post list with bodies), so
  // results no longer grow with the archive. Two workers match Vercel's
  // 2-core build machine: ~2.2 GB peak RSS for ~2,450 pages and about the
  // same for 3x the posts. More workers only add memory on 2 cores.
  experimental: { cpus: 2 },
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
