import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The live careerflix.com serves every page with a trailing slash; keep URLs identical for SEO.
  trailingSlash: true,
  async redirects() {
    return [
      { source: "/pricing", destination: "/plans-and-pricing/", permanent: true },
      { source: "/about", destination: "/about-careerflix/", permanent: true },
      { source: "/terms-of-service", destination: "/terms-and-conditions/", permanent: true },
      { source: "/demo", destination: "/request-demo/", permanent: true },
    ];
  },
};

export default nextConfig;
