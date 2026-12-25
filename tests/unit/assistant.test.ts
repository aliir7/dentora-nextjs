import { describe, it, expect } from 'vitest';
import { answerQuery, parseBudget, compareSelection } from '@/features/assistant/engine';
import { summarizeReviews } from '@/features/assistant/reviews';
import { products } from '@/features/storefront/data';

describe('local assistant', () => {
  it('parses Persian digits, separators, units and decimals', () => {
    expect(parseBudget('تا ۲٫۵ میلیون تومان')).toBe(2500000);
    expect(parseBudget('بودجه ۱٬۰۰۰٬۰۰۰ تومان')).toBe(1000000);
    expect(parseBudget('3M تا ٢ میلیون')).toBe(2000000);
    expect(parseBudget('۲۰۰۰۰۰۰ ریال')).toBe(200000);
    expect(parseBudget('برند 3M')).toBeUndefined();
  });
  it('filters data by category and per-item budget', () => {
    const r = answerQuery('مواد مصرفی تا ۲ میلیون تومان');
    expect(r.mode).toBe('recommend');
    expect(r.ids).toEqual(['gloves', 'disposables', 'impression']);
    expect(r.context.max).toBe(2000000);
    expect(r.reasons.gloves?.join(' ')).toContain('بودجه');
  });
  it('preserves context in follow-up and clears budgets explicitly', () => {
    const r = answerQuery('ابزار دندان‌پزشکی تا ۱۰ میلیون');
    const next = answerQuery('زیر ۱ میلیون', r.context);
    expect(next.ids).toEqual(['mirror-set']);
    expect(answerQuery('بدون محدودیت بودجه', next.context).ids).toEqual(['mirror-set', 'turbine']);
  });
  it('handles brand, no matches, and unknown prompts', () => {
    expect(answerQuery('برند 3M تا ۲ میلیون').ids).toEqual(['impression', 'composite']);
    expect(answerQuery('توربین تا ۱ میلیون').ids).toEqual([]);
    expect(answerQuery('سلام امروز هوا چطور است').mode).toBe('clarify');
    expect(answerQuery('برای درمان بیمار چه کنم').mode).toBe('clarify');
  });
  it('responds conversationally to greetings and thanks without dropping shopping context', () => {
    const context = answerQuery('مواد مصرفی تا ۲ میلیون').context;
    expect(answerQuery('سلام!', context).text).toContain('خوش آمدید');
    expect(answerQuery('ممنونم', context).text).toContain('خواهش می‌کنم');
    expect(answerQuery('سلام', context).context).toEqual(context);
    expect(answerQuery('سلام توربین تا ۱۰ میلیون', context).mode).toBe('recommend');
  });
  it('compares valid products and allows review requests', () => {
    expect(answerQuery('مقایسه توربین و ست آینه').ids).toEqual(['turbine', 'mirror-set']);
    expect(answerQuery('نظرات توربین').mode).toBe('reviews');
    expect(compareSelection(['turbine', 'bad', 'turbine'], {}).mode).toBe('clarify');
  });
  it('aggregates actual review tags and ratings', () => {
    expect(summarizeReviews('turbine')).toMatchObject({
      count: 4,
      average: 4.25,
      positive: [
        { label: 'طراحی خوش‌دست', count: 3 },
        { label: 'کیفیت ساخت', count: 2 },
        { label: 'بسته‌بندی مرتب', count: 1 },
      ],
      negative: [{ label: 'قیمت بالا', count: 2 }],
    });
    expect(summarizeReviews('unknown').average).toBeNull();
    expect(products.every((p) => summarizeReviews(p.id).count > 0)).toBe(true);
  });
});
