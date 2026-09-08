import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Enable MDX page extensions
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  
  // Static export for deployment
  output: "export",
  
  // Image optimization (disabled for static export)
  images: {
    unoptimized: true,
  },
  
  // Trailing slashes for clean URLs
  trailingSlash: true,
};

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
});

export default withMDX(nextConfig);
