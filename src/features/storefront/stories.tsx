'use client';
import * as Dialog from '@radix-ui/react-dialog';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  PiArrowLeft,
  PiCaretLeft,
  PiCaretRight,
  PiX,
  PiPause,
  PiPlay,
} from 'react-icons/pi';
import { stories } from './data';
import { ProductImage } from './product-image';

export function Stories() {
  const [active, setActive] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const [seen, setSeen] = useState<number[]>([]);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);
  const elapsed = useRef(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const saved = JSON.parse(
          localStorage.getItem('dentora-seen-stories') ?? '[]',
        );
        if (Array.isArray(saved))
          setSeen(
            saved.filter(
              (x) => Number.isInteger(x) && x >= 0 && x < stories.length,
            ),
          );
      } catch {}
    });
    return () => cancelAnimationFrame(id);
  }, []);
  useEffect(() => {
    if (seen.length)
      try {
        localStorage.setItem('dentora-seen-stories', JSON.stringify(seen));
      } catch {}
  }, [seen]);
  useEffect(() => {
    if (active === null || paused || held) return;
    let last = performance.now(),
      frame = 0;
    const tick = (now: number) => {
      if (!document.hidden) elapsed.current += Math.min(now - last, 100);
      last = now;
      if (bar.current)
        bar.current.style.transform =
          'scaleX(' + Math.min(elapsed.current / 5000, 1) + ')';
      if (elapsed.current >= 5000) {
        elapsed.current = 0;
        if (active + 1 >= stories.length) setActive(null);
        else {
          setDirection(1);
          setActive(active + 1);
          setSeen((old) =>
            old.includes(active + 1) ? old : [...old, active + 1],
          );
        }
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, paused, held]);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const origin = useRef<{ x: number; y: number; time: number } | null>(null);
  const story = active === null ? null : stories[active];

  function visit(index: number) {
    if (index < 0 || index >= stories.length || index === active) return;
    elapsed.current = 0;
    if (bar.current) bar.current.style.transform = 'scaleX(0)';
    if (active === null)
      setPaused(matchMedia('(prefers-reduced-motion: reduce)').matches);
    setHeld(false);
    setDirection(active === null ? 0 : Math.sign(index - active));
    setActive(index);
    setSeen((previous) =>
      previous.includes(index) ? previous : [...previous, index],
    );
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
              <ProductImage
                src={`/images/stories/story-${i}.webp`}
                eager
                index={s.image}
                alt=""
                className="story-image"
              />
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
                  <span key={s.name} className="story-time">
                    {i <= active && (
                      <span
                        key={active}
                        ref={i === active ? bar : undefined}
                        style={{
                          transform: i < active ? 'scaleX(1)' : 'scaleX(0)',
                        }}
                      />
                    )}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <Dialog.Title className="text-xl font-bold" aria-live="polite">
                  {story.name}
                </Dialog.Title>
                <button
                  type="button"
                  className="icon-action ms-auto me-2"
                  aria-label={paused ? 'ادامه پخش' : 'توقف پخش'}
                  onClick={() => setPaused((v) => !v)}
                >
                  {paused ? <PiPlay /> : <PiPause />}
                </button>
                <Dialog.Close className="icon-action" aria-label="بستن استوری">
                  <PiX size={22} />
                </Dialog.Close>
              </div>
              <div
                className="story-frame"
                onPointerDown={(e) => {
                  if (!e.isPrimary) return;
                  setHeld(true);
                  origin.current = {
                    x: e.clientX,
                    y: e.clientY,
                    time: performance.now(),
                  };
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerCancel={() => {
                  origin.current = null;
                  setHeld(false);
                }}
                onPointerUp={(e) => {
                  setHeld(false);
                  if (!origin.current || !e.isPrimary) return;
                  const dx = e.clientX - origin.current.x,
                    dy = e.clientY - origin.current.y,
                    duration = performance.now() - origin.current.time;
                  origin.current = null;
                  if (Math.abs(dx) > 44 && Math.abs(dx) > 1.4 * Math.abs(dy))
                    step(dx > 0 ? 1 : -1);
                  else if (
                    Math.abs(dx) < 12 &&
                    Math.abs(dy) < 12 &&
                    duration < 300
                  ) {
                    const bounds = e.currentTarget.getBoundingClientRect();
                    const ratio = (e.clientX - bounds.left) / bounds.width;
                    if (ratio < 0.25) step(1);
                    else if (ratio > 0.75) step(-1);
                  }
                }}
              >
                <div key={story.name} data-direction={direction}>
                  <ProductImage
                    src={`/images/stories/story-${active}.webp`}
                    index={story.image}
                    alt={story.name}
                    eager
                    sizes="(max-width: 767px) calc(100vw - 32px), 346px"
                    className="story-preview rounded-3xl"
                  />
                </div>
              </div>
              <Dialog.Description className="text-white/80">
                {story.description}
              </Dialog.Description>
              <Link
                onClick={() => setActive(null)}
                href={story.href}
                className="store-button accent-button"
              >
                {story.name === 'آموزش' ? 'مطالعهٔ مجله' : 'مشاهده محصولات'}{' '}
                <PiArrowLeft />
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
