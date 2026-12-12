import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  serverExternalPackages: ['@google/generative-ai', 'groq-sdk'],
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Disable Next.js telemetry in CI/production
  env: {
    NEXT_TELEMETRY_DISABLED: '1',
  },
};

export default nextConfig;
