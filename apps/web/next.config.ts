import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The shared package ships TypeScript source, so Next compiles it.
  transpilePackages: ['@double-batch/core'],
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'www.themealdb.com' }],
  },
};

export default nextConfig;
