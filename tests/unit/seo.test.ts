import { describe, expect, it } from 'vitest';
import { siteOrigin } from '../../src/lib/seo';
describe('deployment origin', () => {
  it('ignores absent, insecure and non-origin URLs', () => {
    for (const candidate of [
      undefined,
      '',
      'http://localhost:3000',
      'https://user@example.com',
      'https://example.com/shop',
      'https://example.com/?x=1',
      'garbage',
    ])
      expect(siteOrigin(candidate)).toBeNull();
  });
  it('keeps canonical URLs independent of trailing slash', () => {
    expect(siteOrigin('https://dentora.example/')).toBe('https://dentora.example');
  });
});
