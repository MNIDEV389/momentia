import type { NextConfig } from 'next';

// Static export: `npm run build` writes a plain HTML site to out/,
// which any static host (Hostinger, Netlify, Cloudflare Pages, Vercel) can serve.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    // Images are pre-sized WebP files in public/images (see scripts/images.mjs).
    unoptimized: true,
  },
};

export default nextConfig;
