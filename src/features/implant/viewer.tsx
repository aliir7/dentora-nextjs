'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useMotionValue, useMotionValueEvent, useScroll } from 'motion/react';
import {
  PiArrowCounterClockwise,
  PiArrowClockwise,
  PiArrowUUpLeft,
  PiCube,
  PiMagnifyingGlassPlus,
  PiMagnifyingGlassMinus,
} from 'react-icons/pi';
import { allowAutoScene, SceneGuard, supportsWebGL } from '../storefront/webgl';
import './viewer.css';

const Scene = dynamic(() => import('./scene'), { ssr: false });
const labels = ['روکش سرامیکی', 'اباتمنت', 'فیکسچر تیتانیومی'];
type Mode = 'poster' | 'loading' | 'ready' | 'fallback';
export function ImplantViewer({ posterSrc = '/images/implant-hero-plum.webp', activateOnMount = false }: { posterSrc?: string; activateOnMount?: boolean } = {}) {
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; angle: number } | null>(null);
  const [mode, setMode] = useState<Mode>('poster');
  const [reduced, reduce] = useState(true),
    [visible, mark] = useState(false);
  const [zoom, magnify] = useState(false);
  const [manual, setManual] = useState<boolean | null>(null);
  const [phase, setPhase] = useState<'labels' | 'open' | 'closed'>('labels');
  const angle = useMotionValue(-0.4),
    hover = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end start'] });
  const sync = useCallback((v: number) => {
    const spread = 1 - Math.min(1, v * 1.45);
    setPhase(spread > 0.85 ? 'labels' : spread >= 0.5 ? 'open' : 'closed');
  }, []);
  useMotionValueEvent(scrollYProgress, 'change', sync);
  const onFail = useCallback(() => setMode('fallback'), []);
  const onReady = useCallback(() => setMode((m) => (m === 'loading' ? 'ready' : m)), []);
  const start = useCallback(() => {
    setMode(supportsWebGL() ? 'loading' : 'fallback');
  }, []);
  useEffect(() => {
    if (!activateOnMount) return;
    const frame = requestAnimationFrame(start);
    return () => cancelAnimationFrame(frame);
  }, [activateOnMount, start]);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => reduce(query.matches);
    update();
    query.addEventListener('change', update);
    const observer = new IntersectionObserver(
      ([entry]) => {
        mark(entry.isIntersecting);
        if (!entry.isIntersecting) return;
        sync(scrollYProgress.get());
        // On small screens the model starts below the text. Wait until it can be seen.
        if (
          mode === 'poster' &&
          allowAutoScene(query.matches) &&
          (entry.intersectionRatio >= 0.8 || window.innerWidth >= 768)
        )
          start();
      },
      { threshold: [0, 0.8] },
    );
    observer.observe(box.current!);
    return () => {
      observer.disconnect();
      query.removeEventListener('change', update);
    };
  }, [scrollYProgress, mode, start, sync]);
  useEffect(() => {
    if (mode !== 'loading') return;
    const timeout = setTimeout(onFail, 15000);
    return () => clearTimeout(timeout);
  }, [mode, onFail]);
  const open = manual ?? (reduced || phase !== 'closed');
  const live = mode === 'ready';
  return (
    <div ref={box} className="hero-visual implant" data-live={live} data-mode={mode}>
      <Image
        src={posterSrc}
        alt="نمای تفکیک‌شده تاج سرامیکی و ایمپلنت تیتانیومی"
        fill
        sizes="(max-width: 767px) 100vw, 54vw"
        loading="eager"
        fetchPriority="high"
        className="object-cover"
      />
      {(mode === 'loading' || live) && (
        <div
          className="studio"
          role="group"
          aria-label="مدل سه‌بعدی ایمپلنت"
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            drag.current = { x: e.clientX, angle: angle.get() };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!e.isPrimary) return;
            if (drag.current) angle.set(drag.current.angle + (e.clientX - drag.current.x) * 0.02);
            else if (!reduced && e.pointerType === 'mouse') {
              const rect = e.currentTarget.getBoundingClientRect();
              hover.set((e.clientX - rect.left) / rect.width - 0.5);
            }
          }}
          onLostPointerCapture={() => {
            drag.current = null;
            hover.set(0);
          }}
          onPointerLeave={() => hover.set(0)}
        >
          <SceneGuard fail={onFail}>
            <Scene
              {...{ onReady, onFail, reduced, manual, angle, hover, visible }}
              progress={scrollYProgress}
              zoom={zoom ? 1.12 : 1}
            />
          </SceneGuard>
        </div>
      )}
      {live && (manual ?? (reduced || phase === 'labels')) && !zoom && (
        <div className="part-labels">
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      )}
      {live ? (
        <div className="implant-tools" role="group" aria-label="کنترل مدل">
          <button aria-label="چرخش به راست" onClick={() => angle.set(angle.get() + 0.8)}>
            <PiArrowClockwise />
          </button>
          <button className="assemble" onClick={() => setManual(!open)}>
            {open ? 'مونتاژ قطعات' : 'تفکیک قطعات'}
          </button>
          <button aria-label="چرخش به چپ" onClick={() => angle.set(angle.get() - 0.8)}>
            <PiArrowCounterClockwise />
          </button>
          <button aria-label={zoom ? 'کوچک‌نمایی' : 'بزرگ‌نمایی'} onClick={() => magnify(!zoom)}>
            {zoom ? <PiMagnifyingGlassMinus /> : <PiMagnifyingGlassPlus />}
          </button>
          <button
            aria-label="بازنشانی نما"
            onClick={() => {
              angle.set(-0.4);
              magnify(false);
              setManual(null);
              sync(scrollYProgress.get());
              hover.set(0);
            }}
          >
            <PiArrowUUpLeft />
          </button>
        </div>
      ) : mode === 'poster' ? (
        <button className="hero-caption" onClick={start}>
          <PiCube /> نمایش سه‌بعدی
        </button>
      ) : (
        <span role="status" className="hero-caption">
          {mode === 'fallback' ? 'نمای ثابت ایمپلنت' : 'در حال آماده‌سازی مدل…'}
        </span>
      )}
    </div>
  );
}
