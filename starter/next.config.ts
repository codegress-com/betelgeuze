import type { NextConfig } from "next"

const config: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  devIndicators: false,
  distDir: process.env.BETELGEUZE_NEXT_DIST_DIR || ".next",
}

export default config
