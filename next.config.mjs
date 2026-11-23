import { legacyProductRedirects } from './src/lib/legacyRedirects.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '7h4qznnnsa.ufs.sh',
      },
      {
        protocol: 'https',
        hostname: 'jbajlm82js.ufs.sh',
      },
      {
        protocol: 'https',
        hostname: 'ilf6s48f28.ufs.sh',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    outputFileTracingExcludes: {
      '*': ['./public/**/*'],
    },
  },
  compress: true,
  poweredByHeader: false,
  // Old product-ID URLs (printed QR codes, Google-indexed links) -> current slug URLs.
  // Handled by the router before rendering, so every hit is a real 308 with a Location
  // header. Regenerate the map with: node scripts/gen-legacy-redirects.mjs
  async redirects() {
    return legacyProductRedirects.map(([id, slug]) => ({
      source: `/productdetails/${id}`,
      destination: `/productdetails/${slug}`,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-DNS-Prefetch-Control',  value: 'on' },
          { key: 'X-Frame-Options',          value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options',   value: 'nosniff' },
          { key: 'Referrer-Policy',          value: 'origin-when-cross-origin' },
        ],
      },
      {
        source: '/optimized/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/assets/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

export default nextConfig;
