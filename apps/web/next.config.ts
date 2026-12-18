import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@workspace/ui"],
  agentRules: false,
  experimental: {
    agentUpgrade: false
  }
}

export default nextConfig
