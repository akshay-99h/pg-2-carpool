import type { MetadataRoute } from 'next';

import { PUBLIC_SITE_URL } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/terms'].map((path) => ({ url: new URL(path, PUBLIC_SITE_URL).href }));
}
