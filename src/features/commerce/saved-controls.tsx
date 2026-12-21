'use client';
import Link from 'next/link';
import { PiHeart, PiHeartFill, PiScales } from 'react-icons/pi';
import { toast } from 'sonner';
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
      onClick={() => toggle(id)}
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
        toggle(id);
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
      <Link className="icon-action relative" href="/favorites" aria-label="علاقه‌مندی‌ها">
        <PiHeart size={23} />
        {mounted && favorites > 0 && (
          <span className="cart-count">{favorites.toLocaleString('fa-IR')}</span>
        )}
      </Link>
      <Link className="icon-action relative" href="/compare" aria-label="مقایسه محصولات">
        <PiScales size={23} />
        {mounted && compare > 0 && <span className="cart-count">{compare.toLocaleString('fa-IR')}</span>}
      </Link>
    </>
  );
}
