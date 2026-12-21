const priceFormatter = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 });

export function formatToman(value: number): string {
  if (!Number.isSafeInteger(value) || value < 0)
    throw new RangeError('Price must be a non-negative integer in toman');
  return `${priceFormatter.format(value)} تومان`;
}

export function normalizePersian(value: string): string {
  return value
    .normalize('NFKC')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[\u064b-\u065f\u0670]/g, '')
    .replace(/[\u200c\u200d\u0640]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}
