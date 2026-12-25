'use client';
import { useState, useRef, useEffect, type FormEvent } from 'react';
import {
  PiSparkle,
  PiArrowLeft,
  PiPaperPlaneTiltFill,
  PiArrowsClockwise,
  PiScales,
  PiChatCircleText,
  PiUser,
  PiX,
  PiWallet,
} from 'react-icons/pi';
import Link from 'next/link';
import { products, categories } from '../storefront/data';
import { formatToman } from '@/lib/format';
import {
  answerQuery,
  compareSelection,
  type Result,
  type Context,
} from './engine';
import { ReviewSummary } from './review-summary';
import { ProductCompare } from './product-compare';

type Turn = { query: string; result: Result };
const examples = [
  {
    label: 'مواد مصرفی تا ۲ میلیون',
    query: 'مواد مصرفی تا ۲ میلیون تومان',
    icon: PiWallet,
  },
  {
    label: 'مقایسه دو محصول',
    query: 'مقایسه توربین و ست آینه',
    icon: PiScales,
  },
  {
    label: 'خلاصه نظرات توربین',
    query: 'نظرات توربین',
    icon: PiChatCircleText,
  },
];
export function AssistantChat({
  initialQuery,
  embedded = false,
}: {
  initialQuery: string;
  embedded?: boolean;
}) {
  const [turns, setTurns] = useState<Turn[]>(() =>
    initialQuery
      ? [{ query: initialQuery, result: answerQuery(initialQuery) }]
      : [],
  );
  const shouldScroll = useRef(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const saved = JSON.parse(sessionStorage.getItem('dentora-chat') ?? '[]') as Turn[];
        const history = Array.isArray(saved) ? saved.slice(-20) : [];
        const next = initialQuery
          ? [...history, { query: initialQuery, result: answerQuery(initialQuery, history.at(-1)?.result.context) }].slice(-20)
          : history;
        shouldScroll.current = true;
        setTurns(next);
        if (initialQuery) {
          sessionStorage.setItem('dentora-chat', JSON.stringify(next));
          // The entry message has been consumed; refresh must not send it again.
          window.history.replaceState(null, '', '/assistant');
        }
      } catch {}
    });
    return () => cancelAnimationFrame(id);
  }, [initialQuery]);
  const [draft, setDraft] = useState('');
  const [selection, setSelection] = useState<string[]>([]);
  const [pending, setPending] = useState(false);
  const [pendingQuery, setPendingQuery] = useState('');
  const [announcement, setAnnouncement] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const newest = useRef<HTMLDivElement>(null);
  const thread = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const context: Context = turns.at(-1)?.result.context ?? {};
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (shouldScroll.current) {
      if (thread.current)
        thread.current.scrollTop = thread.current.scrollHeight;
      shouldScroll.current = false;
    }
  }, [turns, pending]);
  function append(query: string, result: Result) {
    if (pending) return;
    shouldScroll.current = true;
    setPending(true);
    setPendingQuery(query);
    setAnnouncement('در حال بررسی کاتالوگ نمونه');
    setDraft('');
    // Brief UI transition; the result itself is computed locally and deterministically.
    timer.current = setTimeout(
      () => {
        shouldScroll.current = true;
        setTurns((t) => {
          const next = [...t.slice(-19), { query, result }];
          return next;
        });
        try {
            sessionStorage.setItem(
              'dentora-chat',
              JSON.stringify([...turns.slice(-19), { query, result }]),
            );
          } catch {}
        setPending(false);
        setPendingQuery('');
        setAnnouncement(result.text);
      },
      matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 250,
    );
  }
  function send(query: string) {
    const value = query.trim().slice(0, 300);
    if (value && !pending) append(value, answerQuery(value, context));
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    send(draft);
  }
  function toggle(id: string) {
    setSelection((ids) =>
      ids.includes(id)
        ? ids.filter((i) => i !== id)
        : ids.length < 3
          ? [...ids, id]
          : ids,
    );
  }
  function reset() {
    clearTimeout(timer.current);
    setTurns([]);
    try {
        sessionStorage.removeItem('dentora-chat');
      } catch {}
    setSelection([]);
    setDraft('');
    setPending(false);
    setPendingQuery('');
    setAnnouncement('گفت‌وگوی جدید آغاز شد.');
    inputRef.current?.focus();
  }
  return (
    <div className={embedded ? 'smart-layout embedded-chat' : 'smart-layout'}>
      <section className="smart-chat" aria-label="گفت‌وگو با دستیار">
        <header className="smart-chat-header">
          <div className="smart-icon">
            <PiSparkle size={27} />
          </div>
          <div>
            <h2>دستیار خرید دنتورا</h2>
            <p className="text-xs text-subtle">نسخه نمایشی · پردازش محلی</p>
          </div>
          <button type="button" className="smart-reset" onClick={reset}>
            <PiArrowsClockwise size={18} /> گفت‌وگوی جدید
          </button>
        </header>
        <div
          className="smart-thread"
          ref={thread}
          role="log"
          aria-label="پیام‌های گفتگو"
        >
          {!turns.length && !pending && (
            <div className="smart-welcome">
              <div className="smart-icon large">
                <PiSparkle size={32} />
              </div>
              <h2>چه تجهیزاتی نیاز دارید؟</h2>
              <p>
                نام محصول و بودجه‌تان را بگویید یا نظرهای نمونه را بررسی کنید.
              </p>
              <div className="smart-starters">
                {examples.map(({ label, query, icon: Icon }) => (
                  <button
                    key={query}
                    type="button"
                    disabled={pending}
                    onClick={() => send(query)}
                  >
                    <Icon size={20} />
                    {label}
                    <PiArrowLeft size={16} />
                  </button>
                ))}
              </div>
            </div>
          )}
          {turns.map((turn, i) => (
            <div
              key={turn.query + '-' + i}
              ref={i === turns.length - 1 ? newest : undefined}
              className="smart-turn"
            >
              <div className="smart-user">
                <span>{turn.query}</span>
                <PiUser size={23} aria-hidden="true" />
              </div>
              <div className="smart-response">
                <div className="flex items-start gap-2">
                  <PiSparkle size={22} className="text-primary shrink-0 mt-1" />
                  <p>{turn.result.text}</p>
                </div>
                {turn.result.mode === 'recommend' && (
                  <ol className="chat-recommendations">
                    {turn.result.ids.map((id) => {
                      const p = products.find((p) => p.id === id);
                      if (!p) return null;
                      return (
                        <li key={id}>
                          <Link href={'/products/' + id}>
                            <strong>{p.name}</strong>{' '}
                            <PiArrowLeft aria-hidden="true" />
                          </Link>
                          <span className="chat-price">
                            {formatToman(p.price)}
                          </span>
                          <p>{turn.result.reasons[id]?.join('؛ ')}</p>
                          <div className="smart-product-actions">
                            <label>
                              <input
                                type="checkbox"
                                checked={selection.includes(id)}
                                disabled={
                                  !selection.includes(id) &&
                                  selection.length >= 3
                                }
                                onChange={() => toggle(id)}
                              />{' '}
                              مقایسه
                            </label>
                            <button
                              type="button"
                              disabled={pending}
                              onClick={() => send('نظرات ' + p.name)}
                            >
                              خلاصه نظرات
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}
                {turn.result.mode === 'compare' && (
                  <ProductCompare ids={turn.result.ids} />
                )}
                {turn.result.mode === 'reviews' &&
                  turn.result.ids.map((id) => (
                    <div key={id}>
                      <Link href={'/products/' + id} className="section-link">
                        {products.find((p) => p.id === id)?.name}
                        <PiArrowLeft size={16} />
                      </Link>
                      <ReviewSummary id={id} compact />
                    </div>
                  ))}
              </div>
            </div>
          ))}
          {pending && (
            <div className="smart-pending">
              <div className="smart-user"><span>{pendingQuery}</span><PiUser size={23} aria-hidden="true" /></div>
              <div className="smart-loading" aria-hidden="true"><i /><i /><i /> در حال بررسی…</div>
            </div>
          )}
        </div>
        <div className="smart-composer">
          {selection.length > 0 && (
            <div className="smart-inline-compare">
              <span>
                {selection.length.toLocaleString('fa-IR')} کالا برای مقایسه
              </span>
              <button
                type="button"
                disabled={selection.length < 2 || pending}
                onClick={() =>
                  append(
                    'مقایسه کالاهای انتخاب‌شده',
                    compareSelection(selection, context),
                  )
                }
              >
                <PiScales size={18} /> مقایسه انتخابی
              </button>
              <button
                type="button"
                onClick={() => setSelection([])}
                aria-label="پاک کردن انتخاب مقایسه"
              >
                <PiX size={18} />
              </button>
            </div>
          )}
          <form onSubmit={submit}>
            <label htmlFor="assistant-query" className="sr-only">
              پیام به دستیار
            </label>
            <input
              id="assistant-query"
              ref={inputRef}
              value={draft}
              maxLength={300}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="مثلاً ابزار معاینه تا ۱ میلیون تومان…"
              autoComplete="off"
              enterKeyHint="send"
            />
            <button
              type="submit"
              className="store-button"
              disabled={!draft.trim() || pending}
              aria-label="ارسال پیام"
            >
              <PiPaperPlaneTiltFill size={23} />
            </button>
          </form>
          <p>
            داده‌ها و نظرها ساختگی‌اند. پیشنهادها تنها برای انتخاب از کاتالوگ
            نمونه هستند.
          </p>
          <span className="sr-only" role="status">
            {announcement}
          </span>
        </div>
      </section>
      {!embedded && (
        <aside className="smart-sidebar" aria-label="فیلترهای گفتگو و مقایسه">
          <section className="smart-side-panel">
            <h2>
              <PiWallet size={21} /> نیاز و بودجه
            </h2>
            <dl className="smart-context">
              <div>
                <dt>محصول</dt>
                <dd>
                  {context.ids?.length
                    ? context.ids
                        .map((id) => products.find((p) => p.id === id)?.name)
                        .join('، ')
                    : (categories.find((c) => c.id === context.category)
                        ?.name ?? 'همه دسته‌ها')}
                </dd>
              </div>
              <div>
                <dt>سقف قیمت هر کالا</dt>
                <dd>
                  {context.max !== undefined
                    ? formatToman(context.max)
                    : 'تعیین نشده'}
                </dd>
              </div>
              <div>
                <dt>برند</dt>
                <dd>
                  <bdi>{context.brand ?? 'همه برندها'}</bdi>
                </dd>
              </div>
            </dl>
            <div className="smart-quick-actions">
              {context.max !== undefined && (
                <button
                  disabled={pending}
                  onClick={() => send('بدون محدودیت بودجه')}
                >
                  حذف محدودیت بودجه
                </button>
              )}
              {context.brand && (
                <button disabled={pending} onClick={() => send('همه برندها')}>
                  حذف فیلتر برند
                </button>
              )}
              <button disabled={pending} onClick={() => send('ارزان‌ترین')}>
                ارزان‌ترین گزینه‌ها
              </button>
            </div>
          </section>
          <section className="smart-side-panel">
            <h2>
              <PiScales size={22} /> مقایسه انتخابی{' '}
              <span className="smart-count">
                {selection.length.toLocaleString('fa-IR')}/۳
              </span>
            </h2>
            {selection.length === 0 ? (
              <p className="text-sm text-subtle">
                دو یا سه کالا از پیشنهادها انتخاب کنید.
              </p>
            ) : (
              <ul className="smart-selection">
                {selection.map((id) => (
                  <li key={id}>
                    <span>{products.find((p) => p.id === id)?.name}</span>
                    <button
                      aria-label={
                        'حذف ' +
                        products.find((p) => p.id === id)?.name +
                        ' از مقایسه'
                      }
                      onClick={() => toggle(id)}
                    >
                      <PiX size={18} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <button
              className="store-button w-full!"
              disabled={selection.length < 2 || pending}
              onClick={() =>
                append(
                  'مقایسه کالاهای انتخاب‌شده',
                  compareSelection(selection, context),
                )
              }
            >
              مقایسه محصولات <PiArrowLeft />
            </button>
          </section>
          <Link href="/shop" className="section-link">
            بازگشت به کاتالوگ <PiArrowLeft size={18} />
          </Link>
        </aside>
      )}
    </div>
  );
}
