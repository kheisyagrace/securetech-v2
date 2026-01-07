import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'securetech.sgu.ac.id',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
    ],
    // Allow unoptimized images for uploaded files
    unoptimized: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;
