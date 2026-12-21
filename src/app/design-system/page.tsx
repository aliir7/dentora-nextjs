import Link from 'next/link';
import { PiArrowDown, PiCube, PiSparkle, PiTooth, PiShieldCheck } from 'react-icons/pi';
import { Container } from '@/components/layout/container';
import { SectionHeading } from '@/components/layout/section-heading';
import { Badge } from '@/components/ui/badge';
import { ButtonLink } from '@/components/ui/button';
import { PreviewControls } from '@/features/foundation/preview-controls';

const capabilities = [
  { Icon: PiTooth, label: 'تجهیزات دندان‌پزشکی' },
  { Icon: PiCube, label: 'نمای سه‌بعدی' },
  { Icon: PiSparkle, label: 'دستیار هوشمند' },
  { Icon: PiShieldCheck, label: 'تجربه خرید' },
];

const colors = [
  { name: 'سرمه‌ای جوهری', value: '#303B63', fg: '#FFFFFF' },
  { name: 'هلویی', value: '#F3B89D', fg: '#202638' },
  { name: 'آبی خاکستری', value: '#E9EDF7', fg: '#202638' },
  { name: 'سفید صدفی', value: '#F8F8FB', fg: '#202638' },
  { name: 'ذغالی سرمه‌ای', value: '#202638', fg: '#FFFFFF' },
];

export default function FoundationPage() {
  return (
    <>
      <header className="border-b border-line bg-paper">
        <Container className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
          <Link href="/" className="flex items-baseline gap-2 text-primary">
            <span className="text-2xl font-black">دنتورا</span>
            <span dir="ltr" className="text-xs font-semibold tracking-widest">
              DENTORA
            </span>
          </Link>
          <a href="#components" className="text-sm font-semibold text-primary">
            کامپوننت‌ها
          </a>
        </Container>
      </header>
      <main id="main-content" className="py-8 sm:py-12">
        <Container>
          <section className="surface-cutout grid items-center gap-8 overflow-hidden px-6 py-10 sm:px-10 lg:grid-cols-[1.2fr_1fr] lg:px-14 lg:py-16">
            <div className="space-y-4">
              <Badge tone="accent">پیش‌نمایش سیستم طراحی</Badge>
              <h1 className="title-hero text-primary">دقت در هر انتخاب</h1>
              <p className="max-w-md leading-relaxed text-subtle">
                زیرساخت بصری فروشگاه تخصصی تجهیزات دندان‌پزشکی دنتورا.
              </p>
              <ButtonLink href="#components">
                بررسی کامپوننت‌ها <PiArrowDown size={20} aria-hidden="true" />
              </ButtonLink>
            </div>
            <div className="grid grid-cols-2 gap-3 rounded-dentora-panel border border-white/80 bg-paper/60 p-4 sm:p-6">
              {capabilities.map(({ Icon, label }) => (
                <div
                  key={label}
                  className="grid min-h-28 content-center justify-items-center gap-2 rounded-dentora-card bg-paper p-2 text-center shadow-[var(--shadow-card)]"
                >
                  <Icon size={34} className="text-primary" aria-hidden="true" />
                  <span className="text-sm font-semibold">{label}</span>
                </div>
              ))}
            </div>
          </section>
          <section id="colors" aria-labelledby="colors-title" className="mt-12">
            <SectionHeading id="colors-title" title="پالت رنگی" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {colors.map((color) => (
                <div
                  key={color.value}
                  className="min-h-28 rounded-dentora-card border border-line p-4"
                  style={{ backgroundColor: color.value, color: color.fg }}
                >
                  <p className="font-bold">{color.name}</p>
                  <p dir="ltr" className="mt-2 text-start font-mono text-xs">
                    {color.value}
                  </p>
                </div>
              ))}
            </div>
          </section>
          <section id="components" aria-labelledby="components-title" className="mt-12">
            <SectionHeading id="components-title" title="کامپوننت‌های پایه" />
            <PreviewControls />
          </section>
          <section aria-labelledby="status-title" className="mt-12">
            <SectionHeading id="status-title" title="وضعیت‌ها" />
            <div className="flex flex-wrap gap-3">
              <Badge tone="success">موجود</Badge>
              <Badge tone="warning">موجودی محدود</Badge>
              <Badge tone="error">ناموجود</Badge>
              <Badge tone="accent">پیشنهاد ویژه</Badge>
              <Badge>محصول جدید</Badge>
            </div>
          </section>
        </Container>
      </main>
      <footer className="mt-8 border-t border-line bg-paper py-5">
        <Container className="flex flex-wrap items-center justify-between gap-2 text-sm text-subtle">
          <strong className="text-primary">دنتورا</strong>
          <span>نسخه طراحی و توسعه پایه</span>
        </Container>
      </footer>
    </>
  );
}
