import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? "/14" : "",
  assetPrefix: isProd ? "/14/" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;