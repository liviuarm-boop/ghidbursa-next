import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "s3-symbol-logo.tradingview.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.interactivebrokers.com",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
