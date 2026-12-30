import type { NextConfig } from "next";
import vercel from "./vercel.json";

const nextConfig: NextConfig = {
  // Only the traced server goes into the image instead of all of node_modules.
  output: "standalone",
  poweredByHeader: false,
  async headers() {
    return vercel.headers;
  },
  // lib/pages-server.ts reads the page data from disk.
  outputFileTracingIncludes: { "/**": ["./data/pages/**/*"] },
  /* config options here */
};

export default nextConfig;
