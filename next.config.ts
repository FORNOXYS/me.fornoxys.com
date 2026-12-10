import type { NextConfig } from 'next';

const config: NextConfig = {
  // Static export: `next build` writes plain HTML/CSS/JS to out/.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    // [lang]/layout.tsx and (root)/layout.tsx are separate root layouts, so the
    // 404 page cannot be composed from one of them.
    globalNotFound: true,
  },
};

export default config;
