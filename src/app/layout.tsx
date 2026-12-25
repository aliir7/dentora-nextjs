import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Toaster } from 'sonner';
import './globals.css';
import './refinement.css';
import './mobile-polish.css';

const dastkhat = localFont({
  src: './fonts/Dastkhat-Variable.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  variable: '--font-dastkhat',
  adjustFontFallback: false,
});

export const viewport: Viewport = { viewportFit: 'cover', interactiveWidget: 'resizes-content' };

export const metadata: Metadata = {
  title: { default: 'دنتورا | تجهیزات دندان‌پزشکی', template: '%s | دنتورا' },
  description: 'دنتورا، فروشگاه تخصصی تجهیزات دندان‌پزشکی.',
  // Public pages opt into indexing through publicPage. Keep local-only routes private from indexing.
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      data-scroll-behavior="smooth"
      className={dastkhat.variable}
    >
      <body>
        <a className="skip-link" href="#main-content">
          رفتن به محتوای اصلی
        </a>
        {children}
        <Toaster
          dir="rtl"
          position="bottom-left"
          mobileOffset={{ bottom: 80, left: 12, right: 12 }}
          closeButton
        />
      </body>
    </html>
  );
}
