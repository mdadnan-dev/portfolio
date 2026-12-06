
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages static deployment
  output: "export",

  // GitHub repository base path
  basePath: "/portfolio",

  // Generate directory-based URLs
  trailingSlash: true,

  // Disable server-dependent image optimization
  images: {
    unoptimized: true,
  },

  // React Compiler optimization
  reactCompiler: true,

  // Tailwind CSS integration
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
