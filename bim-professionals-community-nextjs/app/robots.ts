import type { MetadataRoute } from 'next';
import { env } from '@/lib/server/env';
import { PRIVATE_PATHS } from '@/lib/routes';

/* SITE_NOINDEX=1 (demo or staging copy): nothing may be crawled */
export default function robots(): MetadataRoute.Robots {
  if (env.noindex) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: [...PRIVATE_PATHS, '/api/', '/*?q='] }],
    sitemap: env.siteUrl + '/sitemap.xml'
  };
}
