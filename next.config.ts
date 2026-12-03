import type { NextConfig } from "next";

// Explicit allowlist of provisional stock photos used in the demo.
const photoIds = [6812479, 6809645, 5622240, 20262732, 4269700, 4269353, 6627836, 31043312, 6812480, 4269264, 4554000];

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: photoIds.map((id) => ({
      protocol: "https" as const,
      hostname: "images.pexels.com",
      pathname: `/photos/${id}/pexels-photo-${id}.jpeg`,
      search: "?auto=compress&cs=tinysrgb&w=1600",
    })),
  },
};

export default nextConfig;
