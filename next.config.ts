import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/real-estate-meta-ads", destination: "/real-estate-ads", permanent: true }];
  },
};

export default nextConfig;
