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
  // Build trigger: 2026-12-12 13:56 - Next.js 16.5.1
  env: {
    NEXT_TELEMETRY_DISABLED: '1',
  },
};

export default nextConfig;
