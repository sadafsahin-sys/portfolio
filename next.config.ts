import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow remote profile pictures pasted as an https URL.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
