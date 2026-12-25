import Link from 'next/link';
import {
  FavoriteButton,
  CompareButton,
} from '@/features/commerce/saved-controls';
import { ProductImage } from './product-image';
import { AddButton } from './cart-controls';
import { formatToman } from '@/lib/format';
import type { Product } from './data';
import { summarizeReviews } from '../assistant/reviews';
import { PiStarFill } from 'react-icons/pi';
export function ProductCard({
  product: p,
  eager = false,
}: {
  product: Product;
  eager?: boolean;
}) {
  const rating = summarizeReviews(p.id);
  return (
    <article className="product-card">
      <div className="card-media">
        <Link href={`/products/${p.id}`} className="block relative">
          <ProductImage
            eager={eager}
            index={p.image}
            alt={p.name}
            className="rounded-[20px]"
            sizes="(max-width: 767px) 34vw, (max-width: 1100px) 26vw, 20vw"
          />
          {p.oldPrice && (
            <span className="discount-tag">
              {Math.round((1 - p.price / p.oldPrice) * 100).toLocaleString(
                'fa-IR',
              )}
              ٪ تخفیف
            </span>
          )}
        </Link>
        <div className="card-save-actions">
          <FavoriteButton id={p.id} />
          <CompareButton id={p.id} />
        </div>
      </div>
      <div className="product-card-info">
        <span className="product-brand" dir="ltr">
          {p.brand}
        </span>
        <Link href={`/products/${p.id}`} className="product-name">
          {p.name}
        </Link>
        {rating.count > 0 && (
          <span className="product-rating">
            <PiStarFill aria-hidden="true" />{' '}
            {rating.average?.toLocaleString('fa-IR', {
              maximumFractionDigits: 1,
            })}{' '}
            <span>({rating.count.toLocaleString('fa-IR')} نظر نمونه)</span>
          </span>
        )}
      </div>
      <div className="product-card-buy">
        <div>
          {p.oldPrice && (
            <del className="block text-xs text-subtle">
              {formatToman(p.oldPrice)}
            </del>
          )}
          <strong className="product-price">{formatToman(p.price)}</strong>
        </div>
        <AddButton id={p.id} full />
      </div>
    </article>
  );
}
