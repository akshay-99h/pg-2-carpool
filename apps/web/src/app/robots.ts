import type { MetadataRoute } from 'next';

import { PUBLIC_SITE_URL } from '@/lib/constants';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', PUBLIC_SITE_URL).href,
  };
}
