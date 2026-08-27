import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "azeedmlunfcctsnthxjr.supabase.co",
      },
    ],
  },
};

export default nextConfig;