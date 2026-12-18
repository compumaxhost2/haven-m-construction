/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  experimental: {
    inlineCss: true,
  },
  images: {
    formats: ['image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  async redirects() {

    return [
      {
        source: '/portfolio',
        destination: '/showcase',
        permanent: true,
      },
      {
        source: '/portfolio/:slug*',
        destination: '/showcase',
        permanent: true,
      },
      {
        source: '/veterinary-hospital-construction-nj',
        destination: '/services/veterinary-hospital-construction-nj',
        permanent: true,
      },
      {
        source: '/design-build-construction-nj',
        destination: '/services/design-build',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/veterinary-hospital-construction-:county-county-nj',
        destination: '/services/veterinary-hospital-construction-nj/:county-county-nj',
      },
      {
        source: '/whole-home-additions-:county-county-nj',
        destination: '/services/whole-home-additions/:county-county-nj',
      },
      {
        source: '/services/whole-home-additions-:county-county-nj',
        destination: '/services/whole-home-additions/:county-county-nj',
      },
      {
        source: '/design-build-:county-county-nj',
        destination: '/services/design-build/:county-county-nj',
      },
      {
        source: '/services/design-build-:county-county-nj',
        destination: '/services/design-build/:county-county-nj',
      },
      {
        source: '/value-engineering-:county-county-nj',
        destination: '/services/value-engineering/:county-county-nj',
      },
      {
        source: '/home-additions-:county-county-nj',
        destination: '/services/additions/:county-county-nj',
      },
      {
        source: '/boutique-office-construction-:county-county-nj',
        destination: '/services/boutique-office-construction/:county-county-nj',
      },
    ];
  },
};

module.exports = nextConfig;
