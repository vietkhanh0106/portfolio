import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // static export — works with GitHub Pages & Netlify
  trailingSlash: true,
  images: {
    unoptimized: true, // required for static export
  },
};

export default nextConfig;
