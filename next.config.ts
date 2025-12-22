import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: [
    '192.168.1.101',
    'localhost',
    'localhost:8000',
    '127.0.0.1:8000',
    'localhost:3000',
    '127.0.0.1:3000',
    '192.168.1.101:3000',
    '192.168.1.101:8000',
  ],
};

export default nextConfig;
