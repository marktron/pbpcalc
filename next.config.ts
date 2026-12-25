import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the site is plain files in out/, served by Netlify.
  output: "export",
  trailingSlash: true,
  experimental: {
    // Needed because / and /fr have separate root layouts (for <html lang>).
    globalNotFound: true,
  },
};

export default nextConfig;
