import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://prestigedrives.pk/sitemap.xml',
    host: 'https://prestigedrives.pk'
  };
}
