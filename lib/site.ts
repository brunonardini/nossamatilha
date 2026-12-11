/** Canonical production origin (the apex domain redirects here). */
export const SITE_URL = 'https://www.nossamatilharesende.com.br';

/**
 * Public routes listed in the sitemap. Leave out pages marked `noindex`
 * (e.g. `/design-system`) and add every new public page here.
 */
export const INDEXED_PATHS: readonly string[] = [
  '/',
  '/guia-da-hospedagem',
  '/politica-de-privacidade',
];

/**
 * Builds the absolute production URL for a site path.
 *
 * @param path - Route path starting with `/`.
 * @returns The URL on {@link SITE_URL}, without a trailing slash for the home.
 */
export function absoluteUrl(path: string): string {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`;
}
