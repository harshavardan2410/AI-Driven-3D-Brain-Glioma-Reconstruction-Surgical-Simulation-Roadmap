import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep Turbopack root pinned to this app directory in multi-lockfile workspaces
  turbopack: {
    root: __dirname,
  },

  // Static export for zero serverless function usage on Vercel free tier
  output: 'export',

  // Compress assets
  compress: true,

  // Optimize images (disabled for static export)
  images: {
    unoptimized: true,
  },

  // Production optimizations
  reactStrictMode: true,

  // Minimize bundle size
  experimental: {
    optimizePackageImports: [
      'framer-motion',
      'three',
      '@react-three/fiber',
      '@react-three/drei',
      '@react-three/postprocessing',
    ],
  },
};

export default nextConfig;
