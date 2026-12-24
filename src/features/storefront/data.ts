import { matchesSearch } from './search';

import { priceBound, priceRangeError } from './price-range';

export const categories = [
  { id: 'equipment', name: 'یونیت و تجهیزات مطب', image: 0 },
  { id: 'sterilization', name: 'استریل و ضدعفونی', image: 1 },
  { id: 'instruments', name: 'ابزار دندان‌پزشکی', image: 2 },
  { id: 'implant', name: 'ایمپلنت و جراحی', image: 3 },
  { id: 'consumables', name: 'مواد مصرفی', image: 4 },
  { id: 'endo', name: 'اندودنتیکس', image: 7 },
] as const;
export type Product = {
  id: string;
  name: string;
  category: (typeof categories)[number]['id'];
  brand: string;
  price: number;
  oldPrice?: number;
  image: number;
  description: string;
};
export const products: Product[] = [
  {
    id: 'implant-kit',
    name: 'کیت ایمپلنت تیتانیومی',
    category: 'implant',
    brand: 'Dentora',
    price: 4850000,
    oldPrice: 5400000,
    image: 3,
    description:
      'مجموعه نمایشی فیکسچر و اباتمنت برای بررسی جزئیات ساخت و مقایسه تجهیزات.',
  },
  {
    id: 'turbine',
    name: 'توربین دندان‌پزشکی',
    category: 'instruments',
    brand: 'NSK',
    price: 8900000,
    oldPrice: 9900000,
    image: 2,
    description: 'هندپیس فلزی با طراحی ارگونومیک برای مجموعه تجهیزات مطب.',
  },
  {
    id: 'composite',
    name: 'کیت کامپوزیت ترمیمی',
    category: 'consumables',
    brand: '3M',
    price: 1890000,
    oldPrice: 2300000,
    image: 4,
    description: 'کیت مواد ترمیمی در بسته‌بندی چندقطعه‌ای.',
  },
  {
    id: 'gloves',
    name: 'دستکش نیتریل بدون پودر',
    category: 'consumables',
    brand: 'Dentora',
    price: 390000,
    oldPrice: 460000,
    image: 5,
    description: 'بسته دستکش نیتریل بدون پودر در مجموعه مواد مصرفی.',
  },
  {
    id: 'chair',
    name: 'یونیت دندان‌پزشکی آریا',
    category: 'equipment',
    brand: 'Dentora',
    price: 178000000,
    image: 0,
    description: 'یونیت کامل با صندلی قابل تنظیم، چراغ معاینه و مجموعه ابزار.',
  },
  {
    id: 'autoclave',
    name: 'اتوکلاو رومیزی',
    category: 'sterilization',
    brand: 'W&H',
    price: 68500000,
    image: 1,
    description: 'دستگاه رومیزی در مجموعه تجهیزات استریل مطب.',
  },
  {
    id: 'mirror-set',
    name: 'ست آینه و سوند معاینه',
    category: 'instruments',
    brand: 'Dentora',
    price: 780000,
    image: 6,
    description: 'مجموعه ابزار معاینه با دسته فلزی.',
  },
  {
    id: 'apex-locator',
    name: 'اپکس لوکیتور دیجیتال',
    category: 'endo',
    brand: 'Woodpecker',
    price: 12400000,
    image: 7,
    description: 'دستگاه الکترونیکی مجهز به نمایشگر برای مجموعه اندودنتیکس.',
  },
  {
    id: 'impression',
    name: 'ست مواد قالب‌گیری',
    category: 'consumables',
    brand: '3M',
    price: 1650000,
    image: 8,
    description: 'مجموعه تیوب‌های مواد قالب‌گیری.',
  },
  {
    id: 'scaler',
    name: 'دستگاه جرم‌گیر اولتراسونیک',
    category: 'equipment',
    brand: 'Woodpecker',
    price: 11900000,
    image: 10,
    description: 'دستگاه جمع‌وجور برای مجموعه تجهیزات دندان‌پزشکی.',
  },
  {
    id: 'disposables',
    name: 'پک مواد مصرفی مطب',
    category: 'consumables',
    brand: 'Dentora',
    price: 520000,
    image: 11,
    description: 'مجموعه اقلام مصرفی یک‌بارمصرف.',
  },
];
export const stories = [
  {
    name: 'تازه‌ها',
    image: 10,
    description: 'جدیدترین تجهیزات را در فروشگاه بررسی کنید.',
    href: '/shop?sort=new',
  },
  {
    name: 'ایمپلنت',
    image: 3,
    description: 'مجموعه ایمپلنت و ابزارهای جراحی را ببینید.',
    href: '/shop?category=implant',
  },
  {
    name: 'تجهیز مطب',
    image: 0,
    description: 'از یونیت تا تجهیزات تخصصی مطب.',
    href: '/shop?category=equipment',
  },
  {
    name: 'ابزارها',
    image: 6,
    description: 'ابزارهای معاینه و تجهیزات دستی.',
    href: '/shop?category=instruments',
  },
  {
    name: 'استریل',
    image: 1,
    description: 'مجموعه تجهیزات استریل مطب.',
    href: '/shop?category=sterilization',
  },
  {
    name: 'برندها',
    image: 2,
    description: 'محصولات را بر اساس برند مقایسه کنید.',
    href: '/shop#filters',
  },
  {
    name: 'آموزش',
    image: 11,
    description: 'راهنمای انتخاب و شناخت تجهیزات مطب را بخوانید.',
    href: '/magazine',
  },
  {
    name: 'پیشنهاد ویژه',
    image: 4,
    description: 'پیشنهادهای منتخب فروشگاه را مرور کنید.',
    href: '/shop?offers=1',
  },
];
export const brands = [...new Set(products.map((product) => product.brand))];
export function filterProducts(params: {
  q?: string;
  category?: string;
  brand?: string | string[];
  sort?: string;
  min?: string;
  max?: string;
  offers?: string;
}) {
  const q = params.q ?? '';
  const min = priceBound(params.min);
  const max = priceBound(params.max);
  if (priceRangeError(min, max)) return [];
  const result = products.filter(
    (p) =>
      (min === undefined || p.price >= min) &&
      (max === undefined || p.price <= max) &&
      (!q ||
        matchesSearch(
          p.name +
            ' ' +
            p.brand +
            ' ' +
            categories.find((c) => c.id === p.category)?.name,
          q,
        )) &&
      (!params.category || p.category === params.category) &&
      (!params.brand ||
        (Array.isArray(params.brand)
          ? params.brand.length === 0 || params.brand.includes(p.brand)
          : p.brand === params.brand)) &&
      (!params.offers || p.oldPrice),
  );
  if (params.sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  if (params.sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  if (params.sort === 'new') result.reverse();
  return result;
}
