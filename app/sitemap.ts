import type { MetadataRoute } from 'next';
import { lastUpdated } from '../lib/papers';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.SITE_URL;
  if (!siteUrl) return [];

  return [
    {
      url: siteUrl,
      lastModified: new Date(`${lastUpdated}T00:00:00Z`),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
