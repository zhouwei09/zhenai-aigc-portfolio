import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.GITHUB_ACTIONS ? "/zhenai-aigc-portfolio" : "",
  assetPrefix: process.env.GITHUB_ACTIONS ? "/zhenai-aigc-portfolio/" : "",
  images: { unoptimized: true },
};

export default nextConfig;
