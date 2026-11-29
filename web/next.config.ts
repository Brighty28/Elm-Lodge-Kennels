import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The old Boarding page was merged into Kennels.
    return [{ source: "/boarding", destination: "/kennels", permanent: true }];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
