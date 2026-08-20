import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: [
    'the-valley.community', 
    'dubai-properties.local', 
    'uae-investments.local',
    'villanova.community'
  ],
};

export default nextConfig;
