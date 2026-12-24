import type { Metadata } from 'next';
export function siteOrigin(input?: string) {
  if (!input) return null;
  try {
    const url = new URL(input);
    if (
      url.protocol !== 'https:' ||
      url.username ||
      url.password ||
      url.pathname !== '/' ||
      url.search ||
      url.hash
    )
      return null;
    return url.origin;
  } catch {
    return null;
  }
}
// Build with the final HTTPS origin only when publishing the public catalog.
export const origin = siteOrigin(process.env.DENTORA_SITE_URL);
export function publicPage(
  path: string,
  title: string,
  description: string,
  image = '/images/editorial-clinic-plum.webp',
  article = false,
): Metadata {
  if (!origin) return { title, description };
  const url = new URL(path, origin).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      url,
      locale: 'fa_IR',
      type: article ? 'article' : 'website',
      siteName: 'دنتورا',
      title,
      description,
      images: [new URL(image, origin).href],
    },
  };
}
