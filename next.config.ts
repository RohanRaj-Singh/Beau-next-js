import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'beau.pk',
        pathname: '/wp-content/**',
      },
      {
        protocol: 'https',
        hostname: 'api.beau.pk',
        pathname: '/wp-content/**',
      },
    ],
  },
};

export default nextConfig;
