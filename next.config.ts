import type { NextConfig } from "next";

// Exact stock-photo catalog used by the homepage and full client treatment routes.
// Keep this list in sync with src/data/home-content.ts and treatment-photos.ts.
const photoIds = [
  6812453, 7622735, 5885674, 37458081, 3845657, 16459028, 4269700,
  4269685, 6627836, 31043312, 6812480, 6812478, 4554000,
  3845735, 7800663, 6627599, 13207280, 13085186, 12746003, 6627274,
  6502306, 5355904, 6502343,
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/webp"],
    minimumCacheTTL: 86400,
    dangerouslyAllowSVG: false,
    dangerouslyAllowLocalIP: false,
    remotePatterns: photoIds.map((id) => ({
      protocol: "https" as const,
      hostname: "images.pexels.com",
      pathname: `/photos/${id}/pexels-photo-${id}.jpeg`,
      search: "?auto=compress&cs=tinysrgb&w=1600",
    })),
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        // Baseline policy only; intentionally no script/style restrictions until
        // the production Next.js runtime and any approved client integrations are tested.
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'" },
      ],
    }];
  },
};

export default nextConfig;
