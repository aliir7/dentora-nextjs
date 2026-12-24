'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  PiCube,
  PiArrowLeft,
  PiArrowClockwise,
  PiArrowCounterClockwise,
  PiLightbulb,
  PiLightbulbFill,
  PiArrowUUpLeft,
  PiPlus,
  PiMinus,
  PiCheck,
} from 'react-icons/pi';
import { colors, parts, clampAngle } from './config';
import { SceneGuard, supportsWebGL } from '../storefront/webgl';
import './showroom.css';

const UnitScene = dynamic(() => import('./scene'), { ssr: false });
type Mode = 'poster' | 'loading' | 'ready' | 'fallback';

export function Showroom() {
  const target = useRef<HTMLElement>(null);
  const markers = useRef<(HTMLButtonElement | null)[]>([]);
  const drag = useRef<{ start: number; angle: number } | null>(null);
  const [mode, setMode] = useState<Mode>('poster');
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [focus, setFocus] = useState<number | null>(null);
  const [angle, setAngle] = useState<number | null>(null);
  const [color, setColor] = useState(0);
  const [light, setLight] = useState(true);
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end start'] });
  const progress = useSpring(scrollYProgress, { stiffness: 150, damping: 28, mass: 0.45 });
  const y = useTransform(progress, [0, 1], ['-5%', '5%']);
  const fail = useCallback(() => setMode('fallback'), []);
  const ready = useCallback(() => setMode((m) => (m === 'loading' ? 'ready' : m)), []);
  const start = useCallback(() => {
    setMode(supportsWebGL() ? 'loading' : 'fallback');
  }, []);
  useEffect(() => {
    const pref = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(pref.matches);
    pref.addEventListener('change', update);
    const observer = new IntersectionObserver(
      ([entry]) => {
        update();
        setVisible(entry.isIntersecting);

      },
      { rootMargin: '100px' },
    );
    observer.observe(target.current!);
    return () => {
      observer.disconnect();
      pref.removeEventListener('change', update);
    };
  }, []);
  useEffect(() => {
    if (mode !== 'loading') return;
    const timeout = setTimeout(fail, 15000);
    return () => clearTimeout(timeout);
  }, [mode, fail]);
  const live = mode === 'ready';
  const base = () =>
    angle ??
    (focus !== null ? parts[focus].angle : reduced ? 0.53 : 0.53 + (progress.get() - 0.5) * 0.8);
  const orbit = (step: number) => setAngle(clampAngle(base() + step));
  function inspect(i: number) {
    setFocus(focus === i ? null : i);
    setAngle(null);
  }
  function reset() {
    setFocus(null);
    setAngle(null);
  }
  return (
    <section
      ref={target}
      id="showroom"
      aria-labelledby="unit-title"
      className="showroom-panel store-section unit"
      data-mode={mode}
    >
      <motion.div
        className="showroom-layer"
        style={reduced || live ? undefined : { y }}
        aria-hidden={live}
      >
        <Image
          src="/images/showroom-studio-plum.webp"
          loading="eager"
          fetchPriority="low"
          alt="یونیت دندان‌پزشکی در فضای نمایشگاه"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="unit-copy">
        <span className="unit-kicker">
          <PiCube size={20} /> نمایشگاه دنتورا
        </span>
        <h2 id="unit-title">تجهیز مطب، با دیدی تازه</h2>
        {live ? (
          <div className="unit-features">
            <p aria-live="polite">
              {focus === null
                ? 'یونیت را بچرخانید یا برای دیدن جزئیات، یکی از قطعات را انتخاب کنید.'
                : parts[focus].detail}
            </p>
            <div className="part-tabs" role="group" aria-label="بررسی اجزای یونیت">
              {parts.map((p, i) => (
                <button key={p.name} aria-pressed={i === focus} onClick={() => inspect(i)}>
                  {p.name}
                </button>
              ))}
            </div>
            <div className="unit-colors" role="group" aria-label="تغییر رنگ روکش">
              {colors.map((c, i) => (
                <button
                  key={c.name}
                  aria-label={'روکش ' + c.name}
                  aria-pressed={i === color}
                  onClick={() => setColor(i)}
                >
                  <span style={{ backgroundColor: c.hex }}>{i === color && <PiCheck size={17} />}</span>
                </button>
              ))}
              <span aria-live="polite">روکش {colors[color].name}</span>
            </div>
          </div>
        ) : (
          <p>نمای سه‌بعدی یونیت آریا و جزئیات تجهیزات آن</p>
        )}
        <div className="unit-actions">
          {mode === 'poster' && (
            <button className="store-button accent-button" onClick={start}>
              <PiCube size={19} /> نمایش سه‌بعدی یونیت
            </button>
          )}
          <Link className={live ? 'store-button accent-button' : 'unit-link'} href="/products/chair">
            مشاهده محصول <PiArrowLeft size={18} />
          </Link>
        </div>
        <div role="status">
          {mode === 'loading'
            ? 'در حال آماده‌سازی نمای سه‌بعدی…'
            : mode === 'fallback'
              ? 'نمای سه‌بعدی در دسترس نیست. تصویر یونیت نمایش داده می‌شود.'
              : ''}
        </div>
      </div>
      {(mode === 'loading' || live) && (
        <div className="unit-stage" aria-hidden={!live}>
          <div
            className="unit-model"
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0) return;
              drag.current = { start: e.clientX, angle: base() };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (drag.current && e.isPrimary)
                setAngle(clampAngle(drag.current.angle - (e.clientX - drag.current.start) * 0.009));
            }}
            onLostPointerCapture={() => {
              drag.current = null;
            }}
          >
            <SceneGuard fail={fail}>
              <UnitScene
                angle={angle}
                focus={focus}
                color={colors[color].hex}
                light={light}
                markers={markers}
                visible={visible}
                reduced={reduced}
                progress={progress}
                onReady={ready}
                onFail={fail}
              />
            </SceneGuard>
            {parts.map((part, i) => (
              <button
                key={part.name}
                className="unit-marker"
                ref={(el) => {
                  markers.current[i] = el;
                }}
                hidden={focus !== null && focus !== i}
                aria-label={'نمای نزدیک ' + part.name}
                aria-pressed={focus === i}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => inspect(i)}
              >
                <span>{focus === i ? <PiMinus /> : <PiPlus />}</span>
              </button>
            ))}
          </div>
          <div className="unit-controls" role="group" aria-label="کنترل دوربین و نور یونیت">
            <button
              aria-label="چرخش یونیت به راست"
              onClick={() => orbit(0.32)}
              disabled={angle === 1.16}
            >
              <PiArrowClockwise />
            </button>
            <button aria-label="بازنشانی دوربین یونیت" onClick={reset}>
              <PiArrowUUpLeft />
            </button>
            <button
              aria-label="چرخش یونیت به چپ"
              onClick={() => orbit(-0.32)}
              disabled={angle === -1.16}
            >
              <PiArrowCounterClockwise />
            </button>
            <button aria-pressed={light} aria-label="چراغ یونیت" onClick={() => setLight(!light)}>
              {light ? <PiLightbulbFill /> : <PiLightbulb />}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
