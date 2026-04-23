import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**', // This tells Next.js to allow ALL images from Unsplash
      },
      {
        protocol: 'http',
        hostname: 'googleusercontent.com',
        pathname: '/**', // For your homepage images later
      }
    ],
  },
};

export default nextConfig;