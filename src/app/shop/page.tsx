import { publicPage } from '@/lib/seo';
import { Header, Footer } from '@/features/storefront/header';
import { ShopCatalog } from '@/features/storefront/shop-catalog';
import { readShopFilters } from '@/features/storefront/shop-query';

export const metadata = publicPage(
  '/shop',
  'فروشگاه تجهیزات',
  'مرور، فیلتر و مقایسه تجهیزات و مواد مصرفی مطب دندان‌پزشکی در کاتالوگ دنتورا.',
);
export default async function Shop({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const raw = await searchParams;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(raw)) {
    if (Array.isArray(value)) value.forEach(v => query.append(key, v));
    else if (value !== undefined) query.set(key, value);
  }
  const initial = readShopFilters(query);
  return (
    <>
      <Header />
      <ShopCatalog key={JSON.stringify(initial)} initial={initial} />
      <Footer />
    </>
  );
}
