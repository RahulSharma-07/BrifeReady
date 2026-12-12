import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  serverExternalPackages: ['@google/generative-ai', 'groq-sdk'],
  reactStrictMode: true,
  // Skip ESLint during build — handled separately in CI
  eslint: { ignoreDuringBuilds: true },
  // Skip type errors that don't affect runtime (we fix them below)
  typescript: { ignoreBuildErrors: false },
};

export default nextConfig;
