import { describe, expect, it } from 'vitest';
import { absoluteUrl, INDEXED_PATHS, SITE_URL } from './site';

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
