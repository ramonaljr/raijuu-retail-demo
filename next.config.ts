import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/retail-demo",
  images: {
    unoptimized: true,
  },
  redirects: async () => [
    {
      source: "/",
      destination: "/retail-demo",
      basePath: false,
      permanent: false,
    },
  ],
};

export default nextConfig;
