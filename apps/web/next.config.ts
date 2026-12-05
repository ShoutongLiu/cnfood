// apps/web/next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  transpilePackages: ['@repo/game-core'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
