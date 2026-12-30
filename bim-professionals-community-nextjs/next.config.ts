import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  /* the database client is a native Node module: keep it out of the bundle */
  serverExternalPackages: ['@libsql/client', 'libsql'],
  images: { formats: ['image/avif', 'image/webp'] },
  /* the learning hub lists courses, paths and tutorials; only their detail pages have their own address */
  async redirects() {
    return [{ source: '/bim-learning/:section(courses|paths|tutorials)', destination: '/bim-learning', permanent: true }];
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
      ]
    }];
  }
};

export default nextConfig;
