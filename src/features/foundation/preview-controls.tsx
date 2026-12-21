'use client';
import { useState } from 'react';
import {
  PiCheckCircle,
  PiHeart,
  PiHeartFill,
  PiMagnifyingGlass,
  PiShoppingCartSimple,
} from 'react-icons/pi';
import { toast } from 'sonner';
import { Button, IconButton } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { Input } from '@/components/ui/input';
import { formatToman, normalizePersian } from '@/lib/format';

export function PreviewControls() {
  const [favorite, setFavorite] = useState(false);
  const [count, setCount] = useState(0);
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const results = ['ایمپلنت دندان', 'یونیت دندان‌پزشکی', 'اتوکلاو'].filter((item) =>
    normalizePersian(item).includes(normalizePersian(query)),
  );
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="grid content-start gap-5 rounded-dentora-panel border border-line bg-paper p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-extrabold">کنترل‌های فروشگاه</h3>
          <IconButton
            label={favorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
            aria-pressed={favorite}
            onClick={() => setFavorite(!favorite)}
          >
            {favorite ? (
              <PiHeartFill size={22} aria-hidden="true" />
            ) : (
              <PiHeart size={22} aria-hidden="true" />
            )}
          </IconButton>
        </div>
        <p className="text-sm text-subtle">قیمت نمونه</p>
        <p className="text-2xl font-extrabold text-primary">{formatToman(4890000)}</p>
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => {
              setCount((n) => n + 1);
              toast.success('به سبد اضافه شد');
            }}
          >
            <PiShoppingCartSimple size={20} aria-hidden="true" />
            افزودن به سبد
          </Button>
          <Dialog
            trigger={<Button variant="outline">جزئیات</Button>}
            title="پیش‌نمایش محصول"
            description="نمایش دیالوگ و وضعیت سبد خرید آزمایشی."
          >
            <p className="rounded-dentora-control bg-panel p-4">
              تعداد در سبد خرید <strong>{count.toLocaleString('fa-IR')}</strong>
            </p>
            <Button variant="quiet" className="mt-3" onClick={() => setCount(0)}>
              پاک کردن سبد
            </Button>
          </Dialog>
        </div>
        <p aria-live="polite" className="flex items-center gap-2 text-sm text-subtle">
          <PiCheckCircle size={18} aria-hidden="true" /> تعداد در سبد{' '}
          <b>{count.toLocaleString('fa-IR')}</b>
        </p>
      </div>
      <div className="grid content-start gap-4 rounded-dentora-panel border border-line bg-paper p-5 sm:p-6">
        <h3 className="text-xl font-extrabold">جست‌وجو</h3>
        <form
          className="grid gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            setSearched(true);
          }}
        >
          <Input
            label="نام محصول"
            icon={<PiMagnifyingGlass size={22} />}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSearched(false);
            }}
            placeholder="مثلاً ایمپلنت"
          />
          <Button type="submit" variant="accent">
            جست‌وجو
          </Button>
        </form>
        {searched &&
          (results.length ? (
            <ul className="grid gap-2" aria-live="polite">
              {results.map((item) => (
                <li key={item} className="rounded-dentora-control bg-panel px-3 py-2 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={<PiMagnifyingGlass size={25} />}
              title="محصولی پیدا نشد"
              description="عبارت دیگری را امتحان کنید."
            />
          ))}
      </div>
    </div>
  );
}
