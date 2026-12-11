import type { MetadataRoute } from 'next';
import { absoluteUrl, INDEXED_PATHS } from '@/lib/site';

/** Serves `/sitemap.xml` with every public, indexable page. */
export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXED_PATHS.map((path) => ({ url: absoluteUrl(path) }));
}
