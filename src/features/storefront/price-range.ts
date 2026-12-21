import { normalizePersian } from '@/lib/format';

export function priceBound(value?: string) {
  const clean = normalizePersian(value ?? '').replace(/[,٬]/g, '');
  if (!clean) return undefined;
  const amount = Number(clean);
  return /^\d+$/.test(clean) && Number.isSafeInteger(amount) ? amount : NaN;
}

export function priceRangeError(min?: number, max?: number) {
  if (Number.isNaN(min) || Number.isNaN(max)) return 'مبلغ را با عدد صحیح و به تومان وارد کنید.';
  if (min !== undefined && max !== undefined && min > max)
    return 'حداقل قیمت باید کمتر از حداکثر یا برابر با آن باشد.';
  return '';
}
