import { products, categories, brands, type Product } from '@/features/storefront/data';
import { normalizePersian, formatToman } from '@/lib/format';
import { summarizeReviews } from './reviews';

export type Context = {
  category?: Product['category'];
  ids?: string[];
  brand?: string;
  max?: number;
  sort?: 'cheap' | 'rated';
};
export type Result = {
  text: string;
  ids: string[];
  mode: 'recommend' | 'compare' | 'reviews' | 'clarify';
  context: Context;
  reasons: Record<string, string[]>;
};
const aliases: Record<string, string[]> = {
  'implant-kit': ['ایمپلنت', 'فیکسچر', 'اباتمنت', 'کیت ایمپلنت'],
  turbine: ['توربین', 'هندپیس'],
  composite: ['کامپوزیت', 'کیت ترمیمی'],
  gloves: ['دستکش', 'نیتریل'],
  chair: ['یونیت', 'صندلی', 'آریا'],
  autoclave: ['اتوکلاو', 'اتوكلاو'],
  'mirror-set': ['آینه', 'سوند', 'ست معاینه'],
  'apex-locator': ['اپکس', 'لوکیتور'],
  impression: ['قالب گیری', 'قالبگیری'],
  scaler: ['جرم گیر', 'جرمگیر', 'اولتراسونیک'],
  disposables: ['پک مواد مصرفی', 'پک مصرفی', 'پک مطب'],
};
const categoryWords: Record<Product['category'], string[]> = {
  equipment: ['تجهیزات مطب', 'تجهیز مطب', 'تجهیزات کلینیک'],
  sterilization: ['استریل', 'ضدعفونی', 'ضد عفونی'],
  instruments: ['ابزار دندان پزشکی', 'ابزار', 'ابزار معاینه'],
  implant: ['ایمپلنت و جراحی', 'جراحی'],
  consumables: ['مواد مصرفی', 'مصرفی', 'مواد ترمیمی'],
  endo: ['اندودنتیکس', 'اندو'],
};
const digits = new Intl.NumberFormat('fa-IR');
export function parseBudget(input: string): number | undefined {
  const q = normalizePersian(input).replace(/[٬,،]/g, '').replace(/٫/g, '.');
  const match =
    q.match(/(\d+(?:\.\d+)?)\s*(میلیارد|میلیون|هزار)\s*(تومان|تومن|ریال)?/) ??
    q.match(/(\d+(?:\.\d+)?)\s*()(تومان|تومن|ریال)/) ??
    q.match(/(?:بودجه|زیر|تا|حداکثر|کمتر از|سقف)\s*(\d+(?:\.\d+)?)()()/);
  if (!match) return;
  const amount =
    (Number(match[1]) *
      (match[2] === 'میلیارد' ? 1e9 : match[2] === 'میلیون' ? 1e6 : match[2] === 'هزار' ? 1e3 : 1)) /
    (match[3] === 'ریال' ? 10 : 1);
  if (Number.isSafeInteger(amount) && amount >= 0) return amount;
}
export function answerQuery(input: string, previous: Context = {}): Result {
  const q = normalizePersian(input);
  const reviewMode = /(نظر|نظرات|امتیاز|بازخورد|نقاط قوت|نقاط ضعف|رضایت)/.test(q);
  const compareMode = /مقایسه|تفاوت|فرق/.test(q);
  const explicitIds = products
    .filter((p) => [p.name, ...(aliases[p.id] ?? [])].some((a) => q.includes(normalizePersian(a))))
    .map((p) => p.id);
  const category = categories.find((c) => categoryWords[c.id].some((a) => q.includes(a)))?.id;
  const brand =
    brands.find((b) =>
      new RegExp(
        '(^|[^a-z0-9])' + b.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z0-9])',
      ).test(q),
    ) ?? (/دنتورا/.test(q) ? 'Dentora' : undefined);
  const max = parseBudget(q);
  const clearBudget = /(بدون محدودیت|بدون بودجه|هر قیمتی|هر قیمت)/.test(q);
  const clearBrand = /(همه برندها|هر برندی|هر برند)/.test(q);
  const cheap = /(ارزان|اقتصادی|کمترین قیمت|کم هزینه)/.test(q);
  const rated = /(امتیاز بالا|بالاترین امتیاز|بهترین نظر|محبوب)/.test(q);
  const all = /(همه محصولات|تمام محصولات)/.test(q);
  const reset = /(شروع دوباره|جستجوی جدید|جست و جوی جدید)/.test(q);
  const recognized =
    explicitIds.length ||
    category ||
    brand ||
    max !== undefined ||
    clearBudget ||
    clearBrand ||
    cheap ||
    rated ||
    all ||
    compareMode ||
    reviewMode;
  const context: Context = reset ? {} : { ...previous };
  const base = (
    text: string,
    mode: Result['mode'] = 'clarify',
    ids: string[] = [],
    reasons: Result['reasons'] = {},
  ): Result => ({ text, mode, ids, reasons, context });
  if (/درمان|بیمار|تجویز|درد|تشخیص|جراحی کنم/.test(q)) {
    return base(
      'این دستیار برای بررسی قیمت، دسته‌بندی و نظرات نمونهٔ فروشگاه است. برای تصمیم درمانی باید با متخصص مشورت کنید. اگر نام یا دستهٔ کالا و بودجهٔ خرید را بگویید، کاتالوگ را بررسی می‌کنم.',
    );
  }
  if (reset && !recognized) return base('باشه؛ انتخاب جدید را از نام محصول یا بودجه شروع کنیم.');
  if (!recognized && /^(سلام(?: علیکم| وقت بخیر| خوبی| خسته نباشید)?|درود|وقت بخیر|صبح بخیر|عصر بخیر|شب بخیر|hi|hello)[!؟?،.\s]*$/.test(q))
    return base('سلام! خوش آمدید. من دستیار خرید آزمایشی دنتورا هستم. دنبال محصول خاصی هستید یا می‌خواهید گزینه‌های مناسب بودجه‌تان را پیدا کنید؟');
  if (!recognized && /^(ممنون(?:م)?|متشکرم|مرسی|سپاس(?:گزارم)?|تشکر|خیلی ممنون|دستت درد نکنه)[!؟?،.\s]*$/.test(q))
    return base('خواهش می‌کنم! اگر درباره قیمت، مقایسه یا نظرات نمونهٔ محصول دیگری سؤال دارید، در خدمتم.');
  if (!recognized)
    return base(
      'منظورتان را در کاتالوگ پیدا نکردم. نام محصول، دسته‌بندی یا سقف بودجه را مشخص کنید؛ برای نمونه «مواد مصرفی تا ۲ میلیون تومان».',
    );
  if (all) {
    delete context.category;
    delete context.ids;
  }
  if (explicitIds.length) {
    context.ids = explicitIds;
    delete context.category;
  } else if (category) {
    context.category = category;
    delete context.ids;
  }
  if (brand) context.brand = brand;
  if (clearBrand) delete context.brand;
  if (max !== undefined) context.max = max;
  if (clearBudget) delete context.max;
  if (cheap) context.sort = 'cheap';
  if (rated) context.sort = 'rated';
  const pool = products.filter(
    (p) =>
      (!context.ids || context.ids.includes(p.id)) &&
      (!context.category || p.category === context.category) &&
      (!context.brand || p.brand === context.brand),
  );
  if (reviewMode || compareMode) {
    const choices = explicitIds.length
      ? products.filter((p) => explicitIds.includes(p.id))
      : pool.filter((p) => context.max === undefined || p.price <= context.max);
    if (compareMode && choices.length < 2)
      return base('برای مقایسه، دو محصول از کاتالوگ را مشخص کنید؛ مثلاً «مقایسه توربین و ست آینه».');
    if (
      reviewMode &&
      !explicitIds.length &&
      !previous.ids &&
      !category &&
      !previous.category &&
      !brand &&
      !previous.brand
    )
      return base('نام محصولی که می‌خواهید نظرات نمونه‌اش را ببینید وارد کنید.');
    if (reviewMode && !choices.length) return base('در این محدوده محصولی برای بررسی نظرها پیدا نشد.');
    const ids = choices.slice(0, compareMode ? 3 : 1).map((p) => p.id);
    return base(
      compareMode
        ? 'مقایسه بر اساس قیمت، برند و نظرهای نمونهٔ محصولات منتخب است.'
        : 'این جمع‌بندی از متن و برچسب‌های نظرات نمونهٔ محصول محاسبه شده است.',
      compareMode ? 'compare' : 'reviews',
      ids,
    );
  }
  const eligible = pool.filter((p) => context.max === undefined || p.price <= context.max);
  if (!eligible.length) {
    const lowest = [...pool].sort((a, b) => a.price - b.price)[0];
    return base(
      lowest && context.max !== undefined
        ? 'در محدودهٔ انتخابی و بودجهٔ شما محصولی وجود ندارد. کمترین قیمت در این محدوده ' +
            formatToman(lowest.price) +
            ' است. بودجه یا نوع کالا را تغییر دهید.'
        : 'محصولی با این ترکیب فیلترها در کاتالوگ نمونه وجود ندارد. برند یا دسته‌بندی دیگری انتخاب کنید.',
    );
  }
  eligible.sort((a, b) =>
    context.sort === 'rated'
      ? (summarizeReviews(b.id).average ?? 0) - (summarizeReviews(a.id).average ?? 0) ||
        a.price - b.price
      : a.price - b.price,
  );
  const ids = eligible.slice(0, 3).map((p) => p.id);
  const reasons = Object.fromEntries(
    eligible.map((p) => [
      p.id,
      [
        context.ids
          ? 'مطابق نام محصول در درخواست شما'
          : context.category
            ? 'در دستهٔ ' + categories.find((c) => c.id === p.category)!.name
            : 'از کاتالوگ فعلی دنتورا',
        ...(context.max !== undefined ? ['در سقف بودجهٔ ' + formatToman(context.max)] : []),
        ...(context.brand ? ['از برند ' + p.brand] : []),
        ...(context.sort === 'rated'
          ? [
              'امتیاز نمونه ' +
                digits.format(Number((summarizeReviews(p.id).average ?? 0).toFixed(1))) +
                ' از ۵',
            ]
          : context.sort === 'cheap'
            ? ['مرتب‌شده بر اساس قیمت کمتر']
            : []),
      ],
    ]),
  );
  return base(
    digits.format(eligible.length) +
      ' محصول مطابق درخواست شما پیدا شد.' +
      (eligible.length > 3 ? ' سه گزینهٔ اول را ببینید.' : '') +
      (context.max !== undefined ? ' بودجه برای قیمت هر محصول اعمال شده است.' : ''),
    'recommend',
    ids,
    reasons,
  );
}
export function compareSelection(ids: string[], context: Context): Result {
  const valid = [...new Set(ids)].filter((id) => products.some((p) => p.id === id)).slice(0, 3);
  return {
    text:
      valid.length >= 2
        ? 'مقایسهٔ محصولات انتخابی بر اساس داده‌های فعلی فروشگاه.'
        : 'حداقل دو محصول را انتخاب کنید.',
    mode: valid.length >= 2 ? 'compare' : 'clarify',
    ids: valid.length >= 2 ? valid : [],
    context,
    reasons: {},
  };
}
