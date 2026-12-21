import { origin } from '@/lib/seo';
import { products } from '@/features/storefront/data';
import { articles } from '@/features/editorial/articles';
export function GET() {
  if (!origin) return new Response(null, { status: 404 });
  const paths = [
    '/',
    '/shop',
    '/magazine',
    '/about',
    '/contact',
    ...products.map((p) => '/products/' + p.id),
    ...articles.map((a) => '/magazine/' + a.slug),
  ];
  const rows = paths.map((path) => '<url><loc>' + origin + path + '</loc></url>').join('');
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      rows +
      '</urlset>',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
