import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_LOCAL_GRADING: process.env.NEXT_PUBLIC_LOCAL_GRADING === "true" ? "true" : "false",
  },
  output: "export",
  basePath: "/IELTS_web",
  // Static course pages can be reused across short study sessions.
  experimental: {
    staleTimes: { dynamic: 120 },
    optimizePackageImports: ["@phosphor-icons/react/dist/ssr", "@phosphor-icons/react"],
  },
  onDemandEntries: { maxInactiveAge: 180_000, pagesBufferLength: 12 },
  devIndicators: false,
};

export default nextConfig;
