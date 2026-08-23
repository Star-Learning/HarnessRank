import type { MetadataRoute } from 'next';
import { getPlugins } from '@/lib/database/plugins';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = (process.env.NEXT_PUBLIC_SITE_URL || 'https://harnessrank.dev').replace(/\/$/, '');
  const plugins = await getPlugins();
  const staticRoutes = ['', '/trending', '/ranking', '/categories', '/submit'];
  return [
    ...staticRoutes.map((route) => ({ url: `${origin}${route}`, lastModified: new Date(), changeFrequency: route === '' || route === '/trending' ? 'daily' as const : 'weekly' as const, priority: route === '' ? 1 : .8 })),
    ...plugins.map((plugin) => ({ url: `${origin}/plugin/${plugin.slug}`, lastModified: new Date(plugin.updatedAt), changeFrequency: 'weekly' as const, priority: .7 })),
  ];
}
