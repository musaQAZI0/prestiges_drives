import type { MetadataRoute } from 'next';

const base = 'https://prestigedrives.pk';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/fleet`, lastModified: now, changeFrequency: 'weekly', priority: .9 },
    { url: `${base}/services`, lastModified: now, changeFrequency: 'monthly', priority: .8 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'monthly', priority: .8 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: .6 }
  ];
}
