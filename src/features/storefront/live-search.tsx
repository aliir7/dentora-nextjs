'use client';
import * as Dialog from '@radix-ui/react-dialog';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  PiMagnifyingGlass,
  PiX,
  PiSparkle,
  PiArrowLeft,
  PiClockCounterClockwise,
} from 'react-icons/pi';
import { products, categories, brands } from './data';
import { matchesSearch } from './search';
import { ProductImage } from './product-image';
import { formatToman } from '@/lib/format';

function Highlight({ text, query }: { text: string; query: string }) {
  const index = text.toLowerCase().indexOf(query.trim().toLowerCase());
  return index < 0 || !query.trim() ? (
    <>{text}</>
  ) : (
    <>
      {text.slice(0, index)}
      <mark>{text.slice(index, index + query.trim().length)}</mark>
      {text.slice(index + query.trim().length)}
    </>
  );
}
const popular = ['ایمپلنت', 'توربین', 'اتوکلاو', 'یونیت'];
export function LiveSearch() {
  const [open, setOpen] = useState(false),
    [query, setQuery] = useState(''),
    [history, setHistory] = useState<string[]>([]),
    [active, setActive] = useState(-1);
  const router = useRouter(),
    input = useRef<HTMLInputElement>(null);
  const trimmed = query.trim();
  const items = trimmed
    ? products
        .filter((p) =>
          matchesSearch(
            p.name +
              ' ' +
              p.brand +
              ' ' +
              categories.find((c) => c.id === p.category)?.name,
            trimmed,
          ),
        )
        .slice(0, 6)
    : [];
  const groups = trimmed
    ? categories.filter((c) => matchesSearch(c.name, trimmed)).slice(0, 3)
    : [];
  const matchedBrands = trimmed
    ? brands.filter((b) => matchesSearch(b, trimmed)).slice(0, 3)
    : [];
  const allHref = '/shop?q=' + encodeURIComponent(trimmed);
  const destinations = [
    ...items.map((p) => '/products/' + p.id),
    ...groups.map((c) => '/shop?category=' + c.id),
    ...matchedBrands.map((b) => '/shop?brand=' + encodeURIComponent(b)),
    allHref,
  ];
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
        try {
          const saved = JSON.parse(
            localStorage.getItem('dentora-search-history') ?? '[]',
          );
          if (Array.isArray(saved))
            setHistory(saved.filter((x) => typeof x === 'string').slice(0, 5));
        } catch {}
      }
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, []);
  function remember() {
    if (!trimmed) return;
    const updated = [trimmed, ...history.filter((s) => s !== trimmed)].slice(
      0,
      5,
    );
    setHistory(updated);
    try {
      localStorage.setItem('dentora-search-history', JSON.stringify(updated));
    } catch {}
  }
  function changeOpen(value: boolean) {
    setOpen(value);
    if (value)
      try {
        const data = JSON.parse(
          localStorage.getItem('dentora-search-history') ?? '[]',
        );
        if (Array.isArray(data))
          setHistory(data.filter((x) => typeof x === 'string').slice(0, 5));
      } catch {}
  }
  function navigate(url: string) {
    remember();
    setOpen(false);
    router.push(url);
  }
  return (
    <Dialog.Root open={open} onOpenChange={changeOpen}>
      <Dialog.Trigger
        className="search-field live-search-trigger"
        aria-label="جست‌وجوی محصول، برند یا تجهیزات... Ctrl K — باز کردن جست‌وجو"
        aria-keyshortcuts="Control+K Meta+K"
      >
        <PiMagnifyingGlass size={23} />
        <span>جست‌وجوی محصول، برند یا تجهیزات...</span>
        <kbd aria-hidden="true">Ctrl K</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="story-overlay" />
        <Dialog.Content
          className="live-search-modal"
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            input.current?.focus();
          }}
        >
          <div className="search-modal-heading">
            <Dialog.Title>جست‌وجوی تجهیزات</Dialog.Title>
            <Dialog.Close className="icon-action" aria-label="بستن جست‌وجو">
              <PiX size={22} />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">
            نام محصول، دسته‌بندی یا برند را وارد کنید.
          </Dialog.Description>
          <form
            className="live-search-form"
            onSubmit={(e) => {
              e.preventDefault();
              navigate(
                trimmed && active >= 0
                  ? (destinations[active] ?? allHref)
                  : allHref,
              );
            }}
          >
            <PiMagnifyingGlass size={24} />
            <input
              ref={input}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(-1);
              }}
              maxLength={100}
              placeholder="مثلاً توربین یا NSK"
              aria-label="جست‌وجوی محصولات"
              onKeyDown={(e) => {
                if (trimmed && ['ArrowDown', 'ArrowUp'].includes(e.key)) {
                  e.preventDefault();
                  setActive((i) =>
                    i < 0
                      ? e.key === 'ArrowDown'
                        ? 0
                        : destinations.length - 1
                      : (i +
                          (e.key === 'ArrowDown' ? 1 : -1) +
                          destinations.length) %
                        destinations.length,
                  );
                }
              }}
            />
            {query && (
              <button
                type="button"
                className="icon-action"
                aria-label="پاک کردن جست‌وجو"
                onClick={() => {
                  setQuery('');
                  setActive(-1);
                  input.current?.focus();
                }}
              >
                <PiX />
              </button>
            )}
            <button type="submit" className="store-button">
              جست‌وجو
            </button>
          </form>
          <div className="live-search-results">
            {!trimmed ? (
              <>
                <h3>جست‌وجوهای محبوب</h3>
                <div className="search-chips">
                  {popular.map((q) => (
                    <button
                      type="button"
                      key={q}
                      onClick={() => {
                        setQuery(q);
                        setActive(-1);
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
                {history.length > 0 && (
                  <>
                    <div className="search-history-title">
                      <h3>جست‌وجوهای اخیر</h3>
                      <button
                        type="button"
                        onClick={() => {
                          setHistory([]);
                          try {
                            localStorage.removeItem('dentora-search-history');
                          } catch {}
                        }}
                      >
                        پاک کردن
                      </button>
                    </div>
                    {history.map((q) => (
                      <button
                        type="button"
                        className="history-result"
                        key={q}
                        onClick={() => {
                          setQuery(q);
                          setActive(-1);
                        }}
                      >
                        <PiClockCounterClockwise />
                        {q}
                      </button>
                    ))}
                  </>
                )}
              </>
            ) : (
              <>
                <p role="status">
                  {items.length.toLocaleString('fa-IR')} پیشنهاد محصول
                </p>
                {items.map((p, i) => (
                  <Link
                    key={p.id}
                    href={'/products/' + p.id}
                    className="live-result"
                    data-active={active === i}
                    onClick={() => {
                      remember();
                      setOpen(false);
                    }}
                  >
                    <ProductImage
                      index={p.image}
                      alt=""
                      className="search-result-image"
                    />
                    <div>
                      <strong>
                        <Highlight text={p.name} query={trimmed} />
                      </strong>
                      <small>
                        <Highlight text={p.brand} query={trimmed} />
                      </small>
                    </div>
                    <b>{formatToman(p.price)}</b>
                    <PiArrowLeft />
                  </Link>
                ))}
                {groups.map((c, i) => (
                  <Link
                    key={c.id}
                    data-active={active === items.length + i}
                    className="live-result text-result"
                    href={'/shop?category=' + c.id}
                    onClick={() => {
                      remember();
                      setOpen(false);
                    }}
                  >
                    دسته‌بندی: {c.name}
                    <PiArrowLeft />
                  </Link>
                ))}
                {matchedBrands.map((b, i) => (
                  <Link
                    key={b}
                    data-active={active === items.length + groups.length + i}
                    className="live-result text-result"
                    href={'/shop?brand=' + encodeURIComponent(b)}
                    onClick={() => {
                      remember();
                      setOpen(false);
                    }}
                  >
                    برند: {b}
                    <PiArrowLeft />
                  </Link>
                ))}
                {!items.length && !groups.length && !matchedBrands.length && (
                  <p className="search-empty">
                    نتیجه‌ای پیدا نشد؛ عبارت دیگری را امتحان کنید.
                  </p>
                )}
                <Link
                  href={allHref}
                  className="live-result text-result"
                  data-active={active === destinations.length - 1}
                  onClick={() => {
                    remember();
                    setOpen(false);
                  }}
                >
                  مشاهده همه نتایج <PiArrowLeft />
                </Link>
                <Link
                  href={'/assistant?q=' + encodeURIComponent(trimmed)}
                  className="search-ai"
                  onClick={() => {
                    remember();
                    setOpen(false);
                  }}
                >
                  <PiSparkle size={22} /> از دستیار خرید بپرسید <PiArrowLeft />
                </Link>
              </>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
