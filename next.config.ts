import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
        pathname: "/photos/3884101/pexels-photo-3884101.jpeg",
        search: "?auto=compress&cs=tinysrgb&w=1600",
      },
    ],
  },
};

export default nextConfig;
