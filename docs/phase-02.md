# Dentora v0.2.0 — Storefront

- Homepage: header, category menu, stories with dialog navigation, hero poster, categories, offers, guide search, recommended products, showroom poster, brand links, buying guide, footer and mobile navigation.
- Local typed mock catalog: 11 products, six categories; search, category/brand filters, sorting, offer filter and product detail routes.
- Local Zustand persistent cart with add, decrement, remove and calculated total. No checkout or payment.
- Assets: generated original dental product renders (contact sheet separated into WebP packshots), implant and showroom posters. Images are illustrative, not verified manufacturer photography. Prices and specs are mock.
- Static placeholder posters are not interactive 3D. The guide search is ordinary catalog searching, not AI. Real WebGL scenes, scroll choreography, advanced product interactions, and review/recommendation demo follow in separate stages.
- All controls use react-icons/pi; no Lucide. No dependency changes from the foundation.
- Indexing remains disabled for unfinished portfolio. No commercial backend, API calls or credentials.
- Validation: lint, TypeScript, unit tests, production build and desktop/mobile Playwright (foundation and storefront flows, image loading and no horizontal overflow).
