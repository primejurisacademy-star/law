import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "5000",
        pathname: "/uploads/**",
      },
     
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
     
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],

    dangerouslyAllowLocalIP: true,
  },
};

export default nextConfig;