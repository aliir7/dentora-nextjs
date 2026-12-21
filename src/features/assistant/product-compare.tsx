import Link from 'next/link';
import { products, categories } from '../storefront/data';
import { ProductImage } from '../storefront/product-image';
import { formatToman } from '@/lib/format';
import { summarizeReviews } from './reviews';
const number = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 });
export function ProductCompare({ ids }: { ids: string[] }) {
  const items = ids.flatMap((id) => products.filter((p) => p.id === id));
  if (items.length < 2) return null;
  const min = Math.min(...items.map((p) => p.price));
  const rows = [
    {
      label: 'قیمت',
      value: (p: (typeof items)[number]) => (
        <>
          {formatToman(p.price)}
          {p.price === min && <small className="compare-low">کمترین قیمت</small>}
        </>
      ),
    },
    { label: 'برند', value: (p: (typeof items)[number]) => <bdi>{p.brand}</bdi> },
    {
      label: 'دسته‌بندی',
      value: (p: (typeof items)[number]) => categories.find((c) => c.id === p.category)?.name,
    },
    {
      label: 'امتیاز نمونه',
      value: (p: (typeof items)[number]) =>
        number.format(summarizeReviews(p.id).average ?? 0) +
        ' از ۵ (' +
        number.format(summarizeReviews(p.id).count) +
        ' نظر)',
    },
    {
      label: 'نکته مثبت پرتکرار',
      value: (p: (typeof items)[number]) => summarizeReviews(p.id).positive[0]?.label ?? '—',
    },
    {
      label: 'مورد قابل بهبود',
      value: (p: (typeof items)[number]) => summarizeReviews(p.id).negative[0]?.label ?? 'ذکر نشده',
    },
  ];
  return (
    <div className="compare-scroll" role="region" aria-label="جدول مقایسه محصولات" tabIndex={0}>
      <table className="compare-table">
        <caption className="sr-only">مقایسه محصولات نمونه</caption>
        <thead>
          <tr>
            <th scope="col">مشخصات</th>
            {items.map((p) => (
              <th key={p.id} scope="col">
                <Link href={'/products/' + p.id}>
                  <ProductImage index={p.image} alt="" className="compare-image" />
                  {p.name}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {items.map((p) => (
                <td key={p.id}>{row.value(p)}</td>
              ))}
            </tr>
          ))}
          <tr>
            <th scope="row">جزئیات</th>
            {items.map((p) => (
              <td key={p.id}>
                <Link className="section-link" href={'/products/' + p.id}>
                  مشاهده محصول
                </Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
