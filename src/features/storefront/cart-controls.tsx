'use client';
import Link from 'next/link';
import { toast } from 'sonner';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  PiCheck,
  PiShoppingBag,
  PiPlus,
  PiMinus,
  PiTrash,
} from 'react-icons/pi';
import { useCart } from './cart-store';
import { products } from './data';
import { ProductImage } from './product-image';
import { formatToman } from '@/lib/format';
const subscribe = () => () => {};
function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
export function CartLink() {
  const mounted = useMounted();
  const count = useCart((s) =>
    Object.values(s.quantities).reduce((a, b) => a + b, 0),
  );
  return (
    <Link href="/cart" className="icon-action relative" aria-label="سبد خرید">
      <PiShoppingBag size={25} />
      {mounted && count > 0 && (
        <span key={count} className="cart-count">
          {count.toLocaleString('fa-IR')}
        </span>
      )}
    </Link>
  );
}
export function AddButton({
  id,
  full = false,
  amount = 1,
}: {
  id: string;
  full?: boolean;
  amount?: number;
}) {
  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function submit() {
    if ((useCart.getState().quantities[id] ?? 0) + amount > 99) {
      toast('حداکثر ۹۹ عدد از هر محصول می‌توانید اضافه کنید.', {
        id: 'cart-added',
      });
      return;
    }
    add(id, amount);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1200);
    toast.success('محصول به سبد خرید اضافه شد', { id: 'cart-added' });
  }
  return (
    <button
      type="button"
      className={full ? 'store-button cart-submit product-add' : 'add-button'}
      data-added={added}
      onClick={submit}
      aria-label={full && added ? 'به سبد اضافه شد' : 'افزودن به سبد خرید'}
    >
      {added ? <PiCheck size={20} /> : <PiShoppingBag size={20} />}
      {full && (added ? 'به سبد اضافه شد' : 'افزودن به سبد خرید')}
    </button>
  );
}
export function CartContents() {
  const mounted = useMounted();
  const quantities = useCart((s) => s.quantities);
  const add = useCart((s) => s.add),
    decrease = useCart((s) => s.decrease),
    remove = useCart((s) => s.remove);
  const items = products.filter((p) => quantities[p.id] > 0);
  if (!mounted) return <p>در حال بارگذاری سبد خرید…</p>;
  if (!items.length)
    return (
      <div className="rounded-3xl bg-paper p-12 text-center">
        <PiShoppingBag size={54} className="mx-auto mb-4 text-primary" />
        <h2 className="text-xl font-bold">سبد خرید شما خالی است</h2>
        <Link href="/shop" className="store-button mt-5">
          مشاهده محصولات
        </Link>
      </div>
    );
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="grid content-start gap-3">
        {items.map((p) => (
          <article
            key={p.id}
            className="flex flex-wrap items-center gap-4 rounded-2xl bg-paper p-4 border border-line"
          >
            <ProductImage
              index={p.image}
              alt={p.name}
              className="w-24 rounded-xl"
            />
            <div className="flex-1 min-w-32">
              <Link href={`/products/${p.id}`} className="font-bold">
                {p.name}
              </Link>
              <p>{formatToman(p.price)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="icon-action"
                disabled={quantities[p.id] >= 99}
                aria-label="افزایش تعداد"
                onClick={() => add(p.id)}
              >
                <PiPlus />
              </button>
              <span className="quantity-value" key={quantities[p.id]}>
                {quantities[p.id].toLocaleString('fa-IR')}
              </span>
              <button
                className="icon-action"
                aria-label="کاهش تعداد"
                onClick={() => decrease(p.id)}
              >
                <PiMinus />
              </button>
              <button
                className="icon-action"
                aria-label="حذف محصول"
                onClick={() => remove(p.id)}
              >
                <PiTrash />
              </button>
            </div>
          </article>
        ))}
      </div>
      <aside className="rounded-2xl bg-panel p-6 self-start">
        <h2 className="font-bold text-xl">خلاصه سبد خرید</h2>
        <p className="mt-4">جمع کل</p>
        <p aria-live="polite" className="text-2xl font-black">
          {formatToman(
            items.reduce((sum, p) => sum + p.price * quantities[p.id], 0),
          )}
        </p>
        <p className="mt-4 text-sm text-subtle">
          این سبد خرید به‌صورت نمایشی در همین مرورگر ذخیره می‌شود.
        </p>
        <Link href="/checkout" className="store-button w-full mt-5">
          ادامه فرایند خرید
        </Link>
        <Link href="/orders" className="section-link mt-4">
          سفارش‌های من
        </Link>
      </aside>
    </div>
  );
}
