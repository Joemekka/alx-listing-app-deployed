import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  images: {
    domains: [
      "https://images.pexels.com",
      "images.pexels.com",
      "www.pexels.com",
    ], // Add your allowed domains here
  },
};

export default nextConfig;
