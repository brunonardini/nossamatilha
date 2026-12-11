import {
  BUSINESS_ADDRESS,
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  type WhatsAppContact,
} from '@/lib/contact';
import {
  absoluteUrl,
  HOME_DESCRIPTION,
  SHARE_IMAGE,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site';

/** A JSON-LD object (schema.org vocabulary). */
export type JsonLd = { readonly [key: string]: unknown };

/**
 * schema.org `LocalBusiness` for the home page, so search engines can tie the
 * site to the Google Business Profile. States only public facts from
 * docs/business.md and lib/contact.ts: no rating (Google ignores self-served
 * review markup for local businesses) and no opening days, which the owner
 * has not confirmed.
 *
 * @param whatsApp - Official WhatsApp, published as the business phone.
 * @returns The JSON-LD object.
 */
export function businessJsonLd(whatsApp: WhatsAppContact): JsonLd {
  const { street, district, city, state, postalCode } = BUSINESS_ADDRESS;
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#empresa`,
    name: SITE_NAME,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    image: absoluteUrl(SHARE_IMAGE.url),
    telephone: `+${whatsApp.digits}`,
    address: {
      '@type': 'PostalAddress',
      // schema.org has no district field: it goes after the street, as in
      // Brazilian addresses.
      streetAddress: `${street} - ${district}`,
      addressLocality: city,
      addressRegion: state,
      postalCode,
      addressCountry: 'BR',
    },
    hasMap: GOOGLE_MAPS_URL,
    sameAs: [INSTAGRAM_URL, GOOGLE_MAPS_URL],
    areaServed: { '@type': 'City', name: `${city} (${state})` },
  };
}

/**
 * Serializes JSON-LD for a `<script type="application/ld+json">`, escaping `<`
 * so the payload can never close the script tag.
 *
 * @param data - JSON-LD object.
 * @returns Safe script content.
 */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
