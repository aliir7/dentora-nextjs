import { describe, it, expect } from 'vitest';
import { matchesSearch } from '@/features/storefront/search';
describe('live catalog search', () => {
  it('normalizes Arabic/Persian characters and mixed brand text', () => {
    expect(matchesSearch('کیت ایمپلنت Dentora', 'كيت dentora')).toBe(true);
    expect(matchesSearch('دندان‌پزشکی', 'دندان پزشکی')).toBe(true);
  });
  it('supports a one-character typo in a long word', () => {
    expect(matchesSearch('توربین دندان‌پزشکی', 'تورببن')).toBe(true);
    expect(matchesSearch('توربین دندان‌پزشکی', 'اتوکلاو')).toBe(false);
  });
});
