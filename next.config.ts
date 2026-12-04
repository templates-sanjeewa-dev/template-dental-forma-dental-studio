import type { NextConfig } from "next";

// Explicit allowlist of provisional stock photos used in the demo.
const photoIds = [3762102, 6809645, 5622240, 20262732, 4269700, 4269353, 6627836, 31043312, 6812480, 4269264, 4554000, 6812453, 7622735, 5885674, 37458081, 3884101, 16459028, 3845757, 3845657, 4269685, 6812478, 3845735, 7800663, 6627599, 13207280, 13085186, 12746003, 6627274, 6502306, 5355904, 6502343];

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  devIndicators: false,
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
