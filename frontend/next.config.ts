import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow next/image to serve images from WordPress
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname:  "localhost",
        port:      "8080",
        pathname:  "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "*.wordpress.com",
        pathname: "/**",
      },
    ],
  },
  // Enable ISR for department + news pages
  experimental: {},
  // Strict mode
  reactStrictMode: true,
};

export default nextConfig;
