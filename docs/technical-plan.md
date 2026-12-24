# Dentora | سند طراحی و معماری

تاریخ بررسی نسخه پکیج‌ها ۲۱ دسامبر ۲۰۲۶

## دامنه پروژه

دنتورا یک فروشگاه فارسی تجهیزات دندان‌پزشکی و نمونه‌کار فرانت‌اند است. صفحه اصلی طبق دو کانسپت تصویری تأییدشده طراحی می‌شود. در نسخه اول، کاتالوگ، نظرات، حساب کاربری و سفارش‌ها داده نمونه دارند. پرداخت، احراز هویت واقعی، دیتابیس، API خارجی و اتصال LLM در دامنه نیستند. هیچ کلید API یا اطلاعات حساس در مرورگر قرار نمی‌گیرد.

### تصمیم‌های بصری تأییدشده

- جهت RTL، زبان fa و فونت محلی Dastkhat.
- پالت تأییدشدهٔ Plum & Champagne در v0.11.0: آلویی، شامپاینی، یاسی ملایم و سفید گرم.
- استوری‌های دایره‌ای، کنترل‌های فرورفته، حاشیه‌های نرم و انحناهای مقعر در بخش‌های شاخص.
- دو نقطه شاخص سه‌بعدی در صفحه اصلی، ایمپلنت و نمایشگاه یونیت.
- تصاویر تأییدشده در Library با نام‌های «Dentora’s Persian dental equipment storefront.png» و «Dentora’s smart dental showroom continuation.png» مرجع بصری هستند. نام‌ها، قیمت‌ها، لوگوها و متن داخل تصاویر نمونه‌اند و در نسخه اجرایی اعتبارسنجی می‌شوند.

## سیستم طراحی

رنگ‌ها به شکل متغیر CSS معنایی در `src/app/globals.css` تعریف می‌شوند و با Tailwind CSS v4 در اختیار اجزا قرار می‌گیرند. رنگ‌های برند از یک منبع مشترک خوانده می‌شوند؛ وضعیت‌های فروشگاه و حالت focus نقش‌های معنایی مستقل دارند.

| Token | مقدار | کاربرد |
|---|---|---|
| `--color-brand` | `#704369` | برند و دکمه اصلی |
| `--color-brand-dark` | `#35253C` | Hero، Footer و بخش‌های تیره |
| `--color-brand-hover` | `#573351` | hover دکمه اصلی |
| `--color-accent` | `#F3CD9A` | تأکید، AI و جزئیات سه‌بعدی |
| `--color-section` | `#F1E8F0` | فرورفتگی و پنل‌ها |
| `--color-background` | `#FBF8F5` | زمینه صفحه |
| `--color-surface` | `#FFFFFF` | کارت و فرم |
| `--color-text` | `#302737` | متن |
| `--color-muted` | `#685B6A` | متن فرعی |
| `--color-border` | `#E3D9E1` | مرزهای تزئینی |
| `--color-border-control` | `#938094` | مرز قابل تشخیص کنترل‌ها |
| `--color-success` / `--color-success-bg` | `#166534` / `#DCFCE7` | موفقیت و موجودی |
| `--color-warning` / `--color-warning-bg` | `#92400E` / `#FEF3C7` | هشدار |
| `--color-error` / `--color-error-bg` | `#B42318` / `#FEE4E2` | خطا |

کنتراست محاسبه‌شده برای سفید روی رنگ برند ۷٫۷۹، متن روی زمینه ۱۳٫۴۹، متن تیره روی شامپاینی ۹٫۵۲، متن فرعی روی پنل ۵٫۳۳ و مرز کنترل روی زمینه ۳٫۴۵ است. این آزمون، فقط ترکیب‌های منتخب رنگ را پوشش می‌دهد و جایگزین ممیزی کامل رابط پس از پیاده‌سازی نیست.

### تایپوگرافی و چیدمان

- Dastkhat Variable، فایل WOFF2 محلی با `next/font/local` و بازه وزن 100–900 بر اساس فایل رسمی. مجوز فونت همراه پروژه بماند. نسخه استاندارد با نقطه مربعی استفاده شود. کد، ایمیل و نام‌های لاتین با جهت LTR و جداسازی دوجهته نمایش داده شوند.
- اندازه متن اصلی 16px، متن کمکی 14px، برچسب ثانویه 12–14px. ارتفاع خط فارسی 1.65–1.9. تیتر Hero با `clamp()` حدود 32–64px و عنوان بخش 24–40px.
- مقیاس فضا 4، 8، 12، 16، 24، 32، 40، 48، 64، 80 و 96px. حداکثر عرض محتوای معمول 1440px. حاشیه افقی موبایل 16px، تبلت 24px، دسکتاپ 40px و نمایشگر عریض 56px.
- Radius کنترل کوچک 8px، فیلد و دکمه 12px، کارت 16px، پنل 24px، Hero 32px و استوری یا کنترل pill به شکل دایره یا 999px. برش مقعر Hero و نوارهای شاخص با CSS mask و fallback حاشیه معمولی. رنگ و خط مرزی برای حالت focus حفظ شود.
- اندازه هدف تعاملی ترجیحاً حداقل 44×44px. کنترل‌های دایره‌ای حاشیه و نام قابل خواندن برای screen reader داشته باشند. وضعیت‌ها تنها با رنگ نمایش داده نشوند.
- Breakpoint هدف 375، 768، 1024، 1440 و 1920px. چیدمان موبایل مستقل طراحی می‌شود و در عرض کمتر نیز محتوا نباید سرریز افقی ناخواسته داشته باشد.

### آیکون‌ها

فقط پکیج `react-icons` استفاده می‌شود. مجموعه اصلی Phosphor با importهای مستقیم `react-icons/pi` است. نمونه‌های تأییدشده در نسخه 5.7.0 شامل `PiTooth`، `PiMagnifyingGlass`، `PiShoppingCartSimple`، `PiUserCircle`، `PiHeart`، `PiHeartFill`، `PiSparkle`، `PiCube`، `PiFunnelSimple`، `PiArrowsLeftRight`، `PiHeadset`، `PiShieldCheck`، `PiPackage`، `PiCaretLeft` و `PiCaretRight` هستند. آیکون‌ها در حالت عادی خطی و در حالت انتخاب‌شده از نوع Fill مناسب خواهند بود. برندهای واقعی از تصاویر یا منابع دارای مجوز بهره می‌برند. مجموعه Lucide و پکیج `lucide-react` استفاده نمی‌شوند. کنترل‌های جهت‌دار در RTL جهت صحیح دارند. لوگوی دنتورا مستقل از آیکون عمومی طراحی می‌شود.

### Motion و 3D

- تعامل کوچک 120–180ms، hover و بازخورد 180–250ms، ورود عناصر 250–400ms و جابه‌جایی بخش‌ها 350–600ms. Motion برای DOM، Three.js/R3F برای صحنه و `useFrame` با ref برای به‌روزرسانی پرسرعت استفاده شود.
- Hero از مدل ایمپلنت سه‌تکه (روکش، اباتمنت، فیکسچر) با نورپردازی استودیویی، عمق طبیعی و تنظیم دوربین بهره می‌برد. باز و بسته شدن اجزا، نقاط توضیحی و کنترل چرخش در دسترس باشند.
- نمایشگاه یونیت در بخش پایین با چرخش محدود دوربین، نقاط توضیحی محصول و ورود کنترل‌شده هنگام اسکرول. جزئیات محصول منتخب دارای نمایشگر 360 درجه، zoom، reset و دکمه‌های قابل استفاده با کیبورد است.
- داده و وضعیت اسکرول را با MotionValue و ref بین DOM و صحنه هماهنگ کنید. رندر پیوسته فقط در زمان تغییر صحنه، کاهش DPR و pause هنگام خروج از viewport. پوستر تصویری باعث شود محتوای اصلی پیش از بارگیری WebGL قابل مشاهده باشد. در reduced motion، WebGL ناموجود یا دستگاه ضعیف، تصویر ثابت/حالت ساده در دسترس است.
- GLB همراه poster و اطلاعات مجوز برای مدل‌های ساخته‌شده/دریافتی. اولویت بودجه پیشنهادی مدل ایمپلنت حدود 1MB و یونیت حدود 2.5MB پس از بهینه‌سازی است. اندازه واقعی پس از بررسی مدل و کیفیت بصری تعیین می‌شود. از بارگذاری همزمان همه مدل‌ها و افزودن shader یا postprocessing سنگین بدون نیاز خودداری شود.

## معماری برنامه

یک پروژه Next.js App Router مستقل با npm، TypeScript strict، Tailwind CSS v4، ESLint، ماژول‌های قابل نگهداری و داده Mock تایپ‌شده. اصول KISS، DRY و YAGNI. HTML صفحات عمومی و اطلاعات محصولات توسط Server Components یا خروجی از پیش تولیدشده ارائه می‌شوند. Client Components فقط برای فرم، فروشگاه تعاملی، وضعیت کاربر، انیمیشن و WebGL وارد می‌شوند. Next.js server rendering به معنی اضافه شدن بک‌اند تجاری نیست. نسخه اول نیاز به Route Handler، Server Action، دیتابیس یا شبکه ندارد.

```text
src/
  app/
    (storefront)/
      page.tsx
      shop/page.tsx
      categories/[slug]/page.tsx
      products/[slug]/page.tsx
      compare/page.tsx
      wishlist/page.tsx
      assistant/page.tsx
      cart/page.tsx
      checkout/page.tsx
      order/success/page.tsx
      account/page.tsx
      magazine/page.tsx
      magazine/[slug]/page.tsx
      about/page.tsx
      contact/page.tsx
    layout.tsx
    globals.css
    not-found.tsx
    sitemap.ts
    robots.ts
  components/
    ui/           # Button, Input, Dialog, Badge, Carousel, EmptyState
    layout/       # Header, MegaMenu, Footer, MobileNav
  features/
    home/         # Stories, Hero, Categories, Offers, AI entry, Showroom
    catalog/      # ProductCard, Search, filters, product details
    commerce/     # cart, wishlist, checkout, compare, demo account
    assistant/    # recommendation, review summary, intent parsing
    magazine/
  scenes/         # ImplantScene, ShowroomScene, ProductViewer, shared controls
  data/fixtures/  # محصولات، دسته‌ها، برندها، نظرات و مقالات نمونه
  lib/           # formatters, normalization, shared helpers
  stores/        # وضعیت مشترک محدود و persist نسخه‌دار
  types/
public/
  fonts/
  images/
  models/
  environments/
  licenses/
tests/
  unit/
  e2e/
```

### داده و وضعیت

- Product شامل id، slug، نام فارسی، categoryId، brandId، priceToman عدد صحیح، وضعیت موجودی، مشخصات فنی، تصاویر، برچسب‌ها و مدل اختیاری با URL محلی و poster است. Review به productId مرتبط و دارای امتیاز، متن، تاریخ و برچسب‌های مشخص در داده Mock است. Category، Brand و Article مجزا هستند.
- فیلتر زنده بدون Submit و وضعیت فیلتر و جست‌وجو در URL (q، category، brand، price range، sort، offers). نرمال‌سازی ی/ي و ک/ك و ارقام فارسی/عربی برای جست‌وجو.
- Zustand تنها برای سبد، علاقه‌مندی، مقایسه و سفارش‌های نمایشی با کلیدهای localStorage نسخه‌دار. جمع قیمت، تعداد و موجودی از داده مرجع محاسبه و بعد از hydration اعتبارسنجی شوند. اطلاعات حساس، آدرس واقعی و اطلاعات پرداخت ذخیره نشوند. اطلاعات فرم فقط در زمان لازم نگه داشته شوند.
- مقایسه حداکثر سه محصول هم‌دسته در نسخه اولیه. سبد از تعداد مثبت و موجودی معتبر تبعیت کند. تسویه‌حساب نمایشی پیام واضح دارد و پول واقعی دریافت نمی‌کند.
- نیازی به TanStack Query، MSW، ORM یا monorepo در این نسخه نیست. اگر نیاز به Mock API مبتنی بر شبکه برای ادامه پروژه ایجاد شد، دوباره ارزیابی شود.

### AI شبیه‌سازی‌شده

- دستیار پرسش فارسی کاربر را برای دسته محصول، بودجه و نیاز استخراج می‌کند، با chips یا پرسش کوتاه اطلاعات نامشخص را تکمیل می‌کند و فقط از کاتالوگ واقعیِ Mock گزینه پیشنهاد می‌دهد. امتیازدهی بر اساس تناسب دسته، بودجه و ویژگی‌های ثبت‌شده، موجودی و امتیاز نمونه؛ اعداد و دلیل پیشنهاد قابل ردیابی به محصول باشند. اگر گزینه مناسب نبود، پیام شفاف و اصلاح فیلتر پیشنهاد شود. ادعای توصیه پزشکی یا تشخیص درمانی وجود ندارد.
- خلاصه نظرات هر محصول به تعداد، توزیع امتیاز و برچسب‌های نقاط قوت و محدودیت‌های نظرات نمونه متکی است. برای نظرات کم، صریحاً کمبود داده نمایش داده می‌شود. متن تولیدی از خارج داده، ادعاهای جعلی و منابع پزشکی ندارد. قابلیت با عنوان «نسخه نمایشی» یا توضیح کوتاه روشن مشخص می‌شود.
- سرویس محلی deterministic با تابع pure پیاده‌سازی می‌شود تا بعداً جایگزین شدن آن با API واقعی ممکن باشد. مسیرهای عادی، بدون نتیجه، ورودی ناقص و داده کم با Vitest بررسی می‌شوند.

## پکیج‌ها

نسخه‌ها مستقیماً از npm registry و dist-tag `latest` در تاریخ فوق بررسی شده‌اند. تنها استثناها آخرین نسخه پایدار سازگار با peer dependencyهای Next.js ESLint و خط اصلی Node 24 هستند. هنگام شروع نصب مجدداً بررسی می‌شوند. نسخه‌های مستقیم pin شده و package-lock.json با npm نگه داشته می‌شود. از `--force` و `--legacy-peer-deps` استفاده نمی‌شود.

| وابستگی Runtime | نسخه پیشنهادی | نقش |
|---|---|---|
| `next` | 16.5.3 | App Router و رندر |
| `react` و `react-dom` | 19.3.1 | UI |
| `react-icons` | 5.7.0 | Phosphor |
| `motion` | 15.0.3 | موشن DOM و اسکرول |
| `three` | 0.187.0 | WebGL |
| `@react-three/fiber` | 9.8.2 | React renderer |
| `@react-three/drei` | 10.7.9 | 3D helpers |
| `zustand` | 5.1.0 | وضعیت محدود و persist |
| `react-hook-form` | 7.94.0 | فرم‌ها |
| `zod` | 4.6.7 | schema و validation |
| `@hookform/resolvers` | 7.0.24 | اتصال فرم به Zod |
| `embla-carousel-react` | 8.6.0 | Carousel و استوری RTL |
| `@radix-ui/react-dialog` | 1.3.6 | Dialog یا نمایش استوری و فیلتر موبایل |
| `sonner` | 2.0.8 | بازخورد/Toast |

| ابزار توسعه | نسخه پیشنهادی |
|---|---|
| `typescript` | 6.0.3 (سازگار؛ latest عمومی 7.1.2) |
| `tailwindcss` و `@tailwindcss/postcss` | 4.3.5 |
| `postcss` | 8.5.35 |
| `eslint` | 9.39.5 (سازگار؛ latest عمومی 10.17.0) |
| `eslint-config-next` | 16.5.3 |
| `@types/node` | 24.19.5 (مطابق Node 24؛ latest عمومی 26.6.12) |
| `@types/react` | 19.3.4 |
| `@types/react-dom` | 19.3.0 |
| `@types/three` | 0.187.0 |
| `vitest` | 5.1.2 |
| `@playwright/test` | 1.66.1 |
| `@gltf-transform/cli` | 4.5.1 |

**نتیجه آزمون سازگاری** — در پوشه موقت، نصب فقط lockfile با `npm install --package-lock-only --ignore-scripts --no-audit --no-fund` بدون نادیده گرفتن peer dependencyها موفق شد و 732 وابستگی مستقیم و غیرمستقیم حل شدند. این آزمون اجرای برنامه یا build تولیدی نیست. TS 7.1.2 خارج از محدوده `eslint-config-next` (`>=4.8.4 <6.1.0`) است و برخی وابستگی‌های lint آن (از جمله `eslint-plugin-react` و `eslint-plugin-jsx-a11y`) با ESLint 10 سازگار اعلام نشده‌اند. برای محیط Node 24 نیز typings هم‌نسخه انتخاب شده است. GSAP در شروع نصب نمی‌شود و تنها با نیاز واقعی به timeline پیچیده بررسی خواهد شد.

## کنترل کیفیت و مراحل پیاده‌سازی

1. ساخت پروژه و تنظیمات npm، تایپ، ESLint، فونت، RTL و tokens. اجزای UI عمومی و ناوبری ریسپانسیو.
2. ساخت کاتالوگ و داده Mock؛ صفحه اصلی بدون وابستگی WebGL، صفحات فروشگاه و جزئیات، فیلتر و جست‌وجو.
3. ساخت Hero و نمایشگاه سه‌بعدی، مدل‌ها، Motion، تعاملات و fallback. برای بخش‌های دشوار، Astra Medium یا High مناسب است.
4. جریان خرید نمایشی، علاقه‌مندی، مقایسه و سفارش‌ها.
5. دستیار هوشمند، خلاصه نظرات و مجله. تمام قابلیت‌ها با داده محلی.
6. بازبینی واقعی در مرورگر، تست مسیر خرید/جست‌وجو/دستیار، lint، typecheck، build، تست‌های واحد حساس، صفحه‌بندی RTL، کیبورد، focus، reduced motion و fallback WebGL. اهداف پیشنهادی LCP کمتر از ۲٫۵ ثانیه، INP کمتر یا مساوی ۲۰۰ms و CLS کمتر از ۰٫۱ پس از اندازه‌گیری. کیفیت تضمین نمی‌شود تا نسخه قابل اجرا در دسترس باشد.

## منابع

- [npm Registry](https://registry.npmjs.org/)
- [React Icons](https://github.com/react-icons/react-icons)
- [Dastkhat](https://github.com/dastyar-io/dastkhat-font)
- [Three.js](https://threejs.org/)
- [React Three Fiber](https://r3f.docs.pmnd.rs/)
- [Motion](https://motion.dev/)
- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- [Three.js Skills](https://github.com/CloudAI-X/threejs-skills)

این سند برنامه فنی مرحله قبل از کدنویسی است. هنوز سورس پروژه، نصب runtime در پروژه، تست اجرایی یا استقرار انجام نشده است.
