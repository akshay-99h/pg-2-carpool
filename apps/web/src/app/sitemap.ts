import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = 'https://carpool.akxost.com';
  return [{ url: origin }, { url: `${origin}/terms` }];
}
