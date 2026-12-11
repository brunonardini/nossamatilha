import { describe, expect, it } from 'vitest';
import {
  absoluteUrl,
  HOME_DESCRIPTION,
  HOME_TITLE,
  INDEXED_PATHS,
  pageMetadata,
  SHARE_IMAGE,
  SITE_URL,
} from './site';

describe('absoluteUrl', () => {
  it('returns the bare origin for the home page', () => {
    expect(absoluteUrl('/')).toBe(SITE_URL);
  });

  it('prefixes other paths with the origin', () => {
    expect(absoluteUrl('/guia-da-hospedagem')).toBe(
      `${SITE_URL}/guia-da-hospedagem`,
    );
  });
});

describe('INDEXED_PATHS', () => {
  it('leaves the noindex design system page out', () => {
    expect(INDEXED_PATHS).not.toContain('/design-system');
  });
});

describe('home search snippet', () => {
  it('names the services and the city', () => {
    for (const text of [HOME_TITLE, HOME_DESCRIPTION]) {
      expect(text).toMatch(/hospedagem/i);
      expect(text).toMatch(/creche/i);
      expect(text).toContain('Resende');
    }
  });
});

describe('pageMetadata', () => {
  const metadata = pageMetadata({
    path: '/guia-da-hospedagem',
    title: 'Guia | Nossa Matilha',
    description: 'Como funciona a hospedagem.',
  });

  it('points the canonical URL at the production page', () => {
    expect(metadata.alternates?.canonical).toBe(
      `${SITE_URL}/guia-da-hospedagem`,
    );
  });

  it('repeats title, description and URL in the link preview', () => {
    expect(metadata.openGraph).toMatchObject({
      url: `${SITE_URL}/guia-da-hospedagem`,
      title: 'Guia | Nossa Matilha',
      description: 'Como funciona a hospedagem.',
      locale: 'pt_BR',
    });
  });

  it('keeps the shared preview image on every page', () => {
    expect(metadata.openGraph?.images).toEqual([SHARE_IMAGE]);
  });
});
