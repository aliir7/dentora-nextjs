import Link from 'next/link';
import { FavoriteButton, CompareButton } from '@/features/commerce/saved-controls';
import { ProductImage } from './product-image';
import { AddButton } from './cart-controls';
import { formatToman } from '@/lib/format';
import type { Product } from './data';
export function ProductCard({ product: p, eager = false }: { product: Product; eager?: boolean }) {
  return (
    <article className="product-card">
      <div className="card-media">
        <Link href={`/products/${p.id}`} className="block relative">
          <ProductImage eager={eager} index={p.image} alt={p.name} className="rounded-[20px]" />
          {p.oldPrice && (
            <span className="discount-tag">
              {Math.round((1 - p.price / p.oldPrice) * 100).toLocaleString('fa-IR')}٪ تخفیف
            </span>
          )}
        </Link>
        <div className="card-save-actions">
          <FavoriteButton id={p.id} />
          <CompareButton id={p.id} />
        </div>
      </div>
      <div className="flex-1 pt-3">
        <span className="text-xs text-subtle" dir="ltr">
          {p.brand}
        </span>
        <Link href={`/products/${p.id}`} className="block font-bold text-[15px] mt-1">
          {p.name}
        </Link>
      </div>
      <div className="flex gap-2 justify-between items-end mt-4">
        <div>
          {p.oldPrice && <del className="block text-xs text-subtle">{formatToman(p.oldPrice)}</del>}
          <strong className="text-primary text-sm">{formatToman(p.price)}</strong>
        </div>
        <AddButton id={p.id} />
      </div>
    </article>
  );
}
