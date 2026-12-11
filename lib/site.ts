import type { Metadata } from 'next';

/** Canonical production origin (the apex domain redirects here). */
export const SITE_URL = 'https://www.nossamatilharesende.com.br';

/** Brand name shown in titles, link previews and structured data. */
export const SITE_NAME = 'Nossa Matilha';

/** Search title of the home page (pt-BR). */
export const HOME_TITLE =
  'Hospedagem, creche e adestramento de cães em Resende (RJ) | Nossa Matilha';

/** Search description of the home page (pt-BR), from docs/business.md. */
export const HOME_DESCRIPTION =
  'Hospedagem, creche e adestramento para cães em Resende (RJ): mais de 1.200 m² de lazer, monitoramento 24h e equipe com formação de auxiliar veterinário.';

/**
 * Link-preview image, served from `app/opengraph-image.jpg` (1200×630). Pages
 * that set their own `openGraph` must repeat it, or they lose the image.
 */
export const SHARE_IMAGE = {
  url: '/opengraph-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Silvia Matrumoto, CEO da Nossa Matilha, abraçando o Bacon, um labrador caramelo, ao lado do logo e do texto “A rotina que seu cão merece. Hospedagem e creche em Resende/RJ”.',
} as const;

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

/** Input of {@link pageMetadata}. */
export type PageMetadataInput = {
  /** Route path starting with `/`. */
  path: string;
  /** Full page title, brand included. */
  title: string;
  /** Search and link-preview description (pt-BR). */
  description: string;
};

/**
 * Metadata of an indexable page: title, description, canonical URL and the
 * Open Graph fields used by link previews (WhatsApp, Instagram, Facebook).
 * Every page gets the shared preview image ({@link SHARE_IMAGE}).
 *
 * @param input - Page path, title and description.
 * @returns Metadata to export from the page.
 */
export function pageMetadata({
  path,
  title,
  description,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: SITE_NAME,
      url: absoluteUrl(path),
      title,
      description,
      images: [SHARE_IMAGE],
    },
  };
}
