import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/about', '/events', '/projects', '/data-io', '/partners', '/blog'].map(path => ({ url: siteUrl + path }));
}
