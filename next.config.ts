import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ["*"],
  reactCompiler: true,
  experimental: {
    scrollRestoration: true,
  },
};

export default nextConfig;
