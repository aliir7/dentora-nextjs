'use client';
import * as Dialog from '@radix-ui/react-dialog';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { PiArrowLeft, PiCaretLeft, PiCaretRight, PiX } from 'react-icons/pi';
import { stories } from './data';
import { ProductImage } from './product-image';

export function Stories() {
  const [active, setActive] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const [seen, setSeen] = useState<number[]>([]);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const origin = useRef<{ x: number; y: number } | null>(null);
  const story = active === null ? null : stories[active];

  function visit(index: number) {
    if (index < 0 || index >= stories.length || index === active) return;
    setDirection(active === null ? 0 : Math.sign(index - active));
    setActive(index);
    setSeen((previous) => (previous.includes(index) ? previous : [...previous, index]));
  }
  function step(delta: number) {
    if (active !== null) visit(active + delta);
  }
  return (
    <Dialog.Root
      open={active !== null}
      onOpenChange={(open) => {
        if (!open) setActive(null);
      }}
    >
      <div className="stories-row" role="group" aria-label="استوری‌های دنتورا">
        {stories.map((s, i) => (
          <button
            key={s.name}
            className="story-button"
            data-seen={seen.includes(i)}
            onClick={(event) => {
              trigger.current = event.currentTarget;
              visit(i);
            }}
          >
            <span className="story-ring">
              <ProductImage src={`/images/story-${i}.webp`} eager index={s.image} alt="" className="story-image" />
            </span>
            <span>{s.name}</span>
          </button>
        ))}
      </div>
      <Dialog.Portal>
        <Dialog.Overlay className="story-overlay" />
        <Dialog.Content
          className="story-dialog"
          dir="rtl"
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
              e.preventDefault();
              step(e.key === 'ArrowLeft' ? 1 : -1);
            }
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            trigger.current?.focus({ preventScroll: true });
          }}
        >
          {story && active !== null && (
            <>
              <div className="story-progress flex gap-1" aria-hidden="true">
                {stories.map((s, i) => (
                  <span
                    key={s.name}
                    className={`h-1 flex-1 rounded-full ${i <= active ? 'bg-peach' : 'bg-white/25'}`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between">
                <Dialog.Title className="text-xl font-bold" aria-live="polite">
                  {story.name}
                </Dialog.Title>
                <Dialog.Close className="icon-action" aria-label="بستن استوری">
                  <PiX size={22} />
                </Dialog.Close>
              </div>
              <div
                className="story-frame"
                onPointerDown={(e) => {
                  if (!e.isPrimary) return;
                  origin.current = { x: e.clientX, y: e.clientY };
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerCancel={() => {
                  origin.current = null;
                }}
                onPointerUp={(e) => {
                  if (!origin.current || !e.isPrimary) return;
                  const dx = e.clientX - origin.current.x,
                    dy = e.clientY - origin.current.y;
                  origin.current = null;
                  if (Math.abs(dx) > 44 && Math.abs(dx) > 1.4 * Math.abs(dy)) step(dx > 0 ? 1 : -1);
                }}
              >
                <div key={story.name} data-direction={direction}>
                  <ProductImage src={story.name === "آموزش" ? "/images/guide-1.webp" : undefined} index={story.image} alt={story.name} className="rounded-3xl" />
                </div>
              </div>
              <Dialog.Description className="text-white/80">{story.description}</Dialog.Description>
              <Link
                onClick={() => setActive(null)}
                href={story.href}
                className="store-button peach-button"
              >
                {story.name === "آموزش" ? "مطالعهٔ مجله" : "مشاهده محصولات"} <PiArrowLeft />
              </Link>
              <div className="flex justify-between">
                <button
                  className="icon-action"
                  aria-label="استوری قبلی"
                  disabled={active === 0}
                  onClick={() => step(-1)}
                >
                  <PiCaretRight size={24} />
                </button>
                <button
                  className="icon-action"
                  aria-label="استوری بعدی"
                  disabled={active === stories.length - 1}
                  onClick={() => step(1)}
                >
                  <PiCaretLeft size={24} />
                </button>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
