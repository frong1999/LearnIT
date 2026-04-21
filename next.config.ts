import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true, // Generate folder structure for better navigation
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
