import { describe, it, expect } from 'vitest';
import { articles, filterArticles, readMinutes } from '../../src/features/editorial/articles';
describe('editorial fixtures', () => {
  it('has unique slugs and nonempty article sections', () => {
    expect(new Set(articles.map((a) => a.slug)).size).toBe(articles.length);
    expect(articles.every((a) => a.sections.length >= 3 && readMinutes(a) >= 2)).toBe(true);
  });
  it('filters by topic and normalizes Persian search', () => {
    expect(filterArticles('مطب', 'equipment')).toHaveLength(2);
    expect(filterArticles('كالا')).toHaveLength(0);
    expect(filterArticles('مقايسه').length).toBeGreaterThan(0);
  });
});
