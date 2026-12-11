import { describe, expect, it } from 'vitest';
import { BUSINESS_ADDRESS, INSTAGRAM_URL } from '@/lib/contact';
import { SITE_URL } from '@/lib/site';
import { businessJsonLd, serializeJsonLd } from './structured-data';

const whatsApp = { digits: '5524900000000', display: '(24) 90000-0000' };

describe('businessJsonLd', () => {
  const data = businessJsonLd(whatsApp);

  it('describes a local business on the production site', () => {
    expect(data).toMatchObject({
      '@type': 'LocalBusiness',
      name: 'Nossa Matilha',
      url: SITE_URL,
    });
  });

  it('publishes the official WhatsApp in international format', () => {
    expect(data.telephone).toBe('+5524900000000');
  });

  it('uses the published address, with the district after the street', () => {
    expect(data.address).toMatchObject({
      streetAddress: `${BUSINESS_ADDRESS.street} - ${BUSINESS_ADDRESS.district}`,
      addressLocality: BUSINESS_ADDRESS.city,
      postalCode: BUSINESS_ADDRESS.postalCode,
      addressCountry: 'BR',
    });
  });

  it('links the Instagram profile', () => {
    expect(data.sameAs).toContain(INSTAGRAM_URL);
  });

  it('never claims a rating', () => {
    expect(data).not.toHaveProperty('aggregateRating');
  });
});

describe('serializeJsonLd', () => {
  it('escapes "<" so the payload cannot close the script tag', () => {
    const out = serializeJsonLd({ name: '</script><script>alert(1)' });
    expect(out).not.toContain('<');
    expect(JSON.parse(out)).toEqual({ name: '</script><script>alert(1)' });
  });
});
