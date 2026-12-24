'use client';
import Link from 'next/link';
import { PiHeart, PiHeartFill, PiScales } from 'react-icons/pi';
import { toast } from 'sonner';
import { products } from '../storefront/data';
import { useCommerce, useMounted } from './store';
export function FavoriteButton({ id }: { id: string }) {
  const mounted = useMounted(),
    active = useCommerce((s) => s.favorites.includes(id)),
    toggle = useCommerce((s) => s.toggleFavorite);
  return (
    <button
      type="button"
      className="save-button"
      aria-label="علاقه‌مندی"
      aria-pressed={mounted && active}
      onClick={() => {
        const wasActive = useCommerce.getState().favorites.includes(id);
        toggle(id);
        toast.success(
          wasActive ? 'از علاقه‌مندی‌ها حذف شد' : 'به علاقه‌مندی‌ها اضافه شد',
          {
            description: products.find((p) => p.id === id)?.name,
            action: wasActive
              ? {
                  label: 'بازگردانی',
                  onClick: () => {
                    if (!useCommerce.getState().favorites.includes(id))
                      toggle(id);
                  },
                }
              : undefined,
          },
        );
      }}
    >
      {mounted && active ? <PiHeartFill size={19} /> : <PiHeart size={19} />}
    </button>
  );
}
export function CompareButton({ id }: { id: string }) {
  const mounted = useMounted(),
    active = useCommerce((s) => s.compare.includes(id)),
    toggle = useCommerce((s) => s.toggleCompare);
  return (
    <button
      type="button"
      className="save-button"
      aria-label="مقایسه محصول"
      aria-pressed={mounted && active}
      onClick={() => {
        const s = useCommerce.getState();
        if (!s.compare.includes(id) && s.compare.length >= 3) {
          toast('حداکثر ۳ محصول را می‌توان مقایسه کرد.');
          return;
        }
        const wasActive = s.compare.includes(id);
        toggle(id);
        toast.success(wasActive ? 'از مقایسه حذف شد' : 'به مقایسه اضافه شد', {
          description: products.find((p) => p.id === id)?.name,
          action: wasActive
            ? {
                label: 'بازگردانی',
                onClick: () => {
                  const current = useCommerce.getState();
                  if (
                    !current.compare.includes(id) &&
                    current.compare.length < 3
                  )
                    toggle(id);
                },
              }
            : undefined,
        });
      }}
    >
      <PiScales size={19} />
    </button>
  );
}
export function SavedLinks() {
  const mounted = useMounted(),
    favorites = useCommerce((s) => s.favorites.length),
    compare = useCommerce((s) => s.compare.length);
  return (
    <>
      <Link
        className="icon-action relative"
        href="/favorites"
        aria-label="علاقه‌مندی‌ها"
      >
        <PiHeart size={23} />
        {mounted && favorites > 0 && (
          <span className="cart-count">
            {favorites.toLocaleString('fa-IR')}
          </span>
        )}
      </Link>
      <Link
        className="icon-action relative"
        href="/compare"
        aria-label="مقایسه محصولات"
      >
        <PiScales size={23} />
        {mounted && compare > 0 && (
          <span className="cart-count">{compare.toLocaleString('fa-IR')}</span>
        )}
      </Link>
    </>
  );
}

export function CompareTray() {
  const mounted = useMounted();
  const ids = useCommerce((s) => s.compare);
  const clear = useCommerce((s) => s.clearCompare);
  if (!mounted || !ids.length) return null;
  return (
    <aside className="compare-tray" aria-label="محصولات انتخاب شده برای مقایسه">
      <strong>{ids.length.toLocaleString('fa-IR')} محصول برای مقایسه</strong>
      <span>
        {ids.map((id) => products.find((p) => p.id === id)?.name).join('، ')}
      </span>
      <button
        type="button"
        onClick={() => {
          clear();
          toast.success('فهرست مقایسه پاک شد');
        }}
      >
        پاک کردن
      </button>
      <Link href="/compare" className="store-button">
        مشاهده مقایسه
      </Link>
    </aside>
  );
}
