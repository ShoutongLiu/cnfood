// apps/web/next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@repo/game-core'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
