import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // ── Images ──────────────────────────────────────────────────────────────
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: '**.sanity.io' },
    ],
    deviceSizes: [390, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    qualities: [25, 50, 75, 100],
  },

  // ── Compression ──────────────────────────────────────────────────────────
  compress: true,

  // ── PoweredByHeader ──────────────────────────────────────────────────────
  poweredByHeader: false,

  // ── Strict mode ──────────────────────────────────────────────────────────
  reactStrictMode: true,

  // ── Security & cache headers ─────────────────────────────────────────────
  async headers() {
    return [
      {
        // Fonts & images in public/
        source: '/fonts/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        // Video and raw images in public/ (not content-hashed, so cache for a week rather than forever)
        source: '/:path*\\.(mp4|webm|png|jpg|jpeg|webp|avif|svg)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' },
        ],
      },
      {
        // Default security headers on all pages
        source: '/(.*)',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },

  // ── Canonical service & case-study redirects ─────────────────────────────
  async redirects() {
    return [
      // City pages live under /website-development/[city]; the bare path goes to the service page
      { source: '/website-development', destination: '/services/websites', permanent: true },
      // Legacy service slugs -> canonical service routes
      { source: '/services/web-development', destination: '/services/websites', permanent: true },
      { source: '/services/web-app-development', destination: '/services/web-applications', permanent: true },
      { source: '/services/saas-development', destination: '/services/saas-platforms', permanent: true },
      { source: '/services/mobile-app-development', destination: '/services/mobile-applications', permanent: true },
      { source: '/services/ai-development', destination: '/services/ai-solutions', permanent: true },

      // Former city pages (/services/<service>/<city>) were removed -> the matching service page
      { source: '/services/web-development/:city', destination: '/services/websites', permanent: true },
      { source: '/services/web-app-development/:city', destination: '/services/web-applications', permanent: true },
      { source: '/services/saas-development/:city', destination: '/services/saas-platforms', permanent: true },
      { source: '/services/mobile-app-development/:city', destination: '/services/mobile-applications', permanent: true },
      { source: '/services/ai-development/:city', destination: '/services/ai-solutions', permanent: true },

      // Legacy sample case-study slugs -> portfolio (those projects no longer exist)
      { source: '/work/urbanfit-app', destination: '/work', permanent: true },
      { source: '/work/nexusecom', destination: '/work', permanent: true },
      { source: '/work/fintech-vault', destination: '/work', permanent: true },
    ];
  },

  // ── Experimental ─────────────────────────────────────────────────────────
  experimental: {
    // Optimise package imports — tree-shake large icon/animation libs
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },
};

export default nextConfig;
