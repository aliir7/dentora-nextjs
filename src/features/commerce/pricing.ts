import { products } from '@/features/storefront/data';
export const delivery = [
  { id: 'standard', name: 'ارسال عادی', time: '۳ تا ۵ روز کاری (نمایشی)', price: 85000 },
  { id: 'express', name: 'ارسال سریع', time: '۱ تا ۲ روز کاری (نمایشی)', price: 160000 },
] as const;
export type DeliveryId = (typeof delivery)[number]['id'];
export const addresses = [
  { id: 'office', name: 'مطب نمونه', address: 'تهران، نشانی آزمایشی مطب' },
  { id: 'clinic', name: 'کلینیک نمونه', address: 'تهران، نشانی آزمایشی کلینیک' },
] as const;
export const couponCode = 'DENTORA10';
export function cartLines(quantities: Record<string, number>) {
  return products.flatMap((p) => {
    const quantity = quantities[p.id];
    return Number.isInteger(quantity) && quantity > 0 && quantity <= 99
      ? [{ id: p.id, name: p.name, image: p.image, unitPrice: p.price, quantity }]
      : [];
  });
}
export type CartLine = ReturnType<typeof cartLines>[number];
export function calculateTotal(lines: CartLine[], method: DeliveryId, code: string) {
  const subtotal = lines.reduce((sum, p) => sum + p.unitPrice * p.quantity, 0);
  const coupon = code.trim().toUpperCase() === couponCode;
  const discount = coupon ? Math.min(Math.floor(subtotal / 10), 1_000_000) : 0;
  const shipping = lines.length ? delivery.find((d) => d.id === method)!.price : 0;
  return { subtotal, discount, shipping, total: subtotal - discount + shipping };
}
