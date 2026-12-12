import type { MetadataRoute } from 'next';
import { ROUTES, SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({
    url: `${SITE_URL}${path}/`,
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : path.split('/').length > 2 ? 0.7 : 0.8,
  }));
}
