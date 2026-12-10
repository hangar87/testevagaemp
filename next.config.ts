import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the build is plain HTML, CSS and JS in out/.
  // No Node server, no API routes, no server actions at runtime.
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: { unoptimized: true },
};

export default nextConfig;
