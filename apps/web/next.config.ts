import { fileURLToPath } from 'node:url';
import type { NextConfig } from 'next';

const monorepoRoot = fileURLToPath(new URL('../../', import.meta.url));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false,
  experimental: { agentUpgrade: false },
  outputFileTracingRoot: monorepoRoot,
  images: {
    remotePatterns: [],
  },
  async headers() {
    const privateRoutes = ['/dashboard/:path*', '/admin/:path*', '/api/:path*', '/login', '/onboarding', '/approval-pending', '/offline'];
    return [
      ...privateRoutes.map((source) => ({
        source,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      })),
      {
        source: '/sw.js',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
