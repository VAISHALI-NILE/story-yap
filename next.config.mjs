/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Don't write AGENTS.md into the repo on every `next dev`.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
