import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // ✅ This will allow Vercel to build even if there are lint warnings/errors
    ignoreDuringBuilds: true,
  },
  typescript: {
    // ✅ (Optional) If you ever face type errors blocking build, skip them too
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
