import { describe, it, expect } from 'vitest';
import { cartLines, calculateTotal } from '../../src/features/commerce/pricing';
describe('demo checkout', () => {
  it('ignores unknown or invalid quantities', () =>
    expect(cartLines({ gloves: 2, turbine: 100, missing: 2, chair: -1 })).toHaveLength(1));
  it('computes subtotal, coupon, shipping and final amount', () => {
    const lines = cartLines({ gloves: 2 });
    expect(calculateTotal(lines, 'express', ' dentora10 ')).toEqual({
      subtotal: 780000,
      discount: 78000,
      shipping: 160000,
      total: 862000,
    });
  });
  it('caps the discount and charges nothing for an empty cart', () => {
    expect(calculateTotal(cartLines({ chair: 1 }), 'standard', 'DENTORA10').discount).toBe(1000000);
    expect(calculateTotal([], 'standard', 'DENTORA10').total).toBe(0);
  });
  it('rejects unknown coupons', () =>
    expect(calculateTotal(cartLines({ gloves: 1 }), 'standard', 'bad').discount).toBe(0));
});
