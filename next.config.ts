import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      // If we use your Google user content images from the homepage later, we should whitelist that too:
      {
        protocol: 'http',
        hostname: 'googleusercontent.com',
      }
    ],
  },
};

export default nextConfig;