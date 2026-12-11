import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

/**
 * Serves `/robots.txt`. Everything may be crawled: `/design-system` stays out
 * of search through its `noindex` meta tag, which crawlers only see if they
 * are allowed to fetch the page.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
