import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // lib/log.ts reads this at runtime to create the table on first write.
  outputFileTracingIncludes: {
    "/api/ask": ["./db/schema.sql"],
  },
};

export default nextConfig;
