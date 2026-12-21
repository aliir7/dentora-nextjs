# Foundation checkpoint — v0.1.0

Implemented the Next.js App Router starter, local Dastkhat Variable v1.220 and licenses, Persian `lang` and `dir`, approved semantic tokens, responsive container, buttons, input, badges, accessible Radix dialog, empty state, section heading and the temporary interactive component preview. Phosphor icons are imported from `react-icons/pi`.

Verification in Node.js 24.24.0 and npm 11.21.3

- `npm ci`: passed, no forced peer resolution. npm reported deprecation warnings for ESLint 9.39.5 and transitive glob 10.5.0. ESLint 9 is retained for compatibility with the chosen stable Next.js lint ecosystem.
- ESLint, TypeScript, unit tests (4) and production build: passed.
- Playwright desktop and mobile (2): passed, including font loading, RTL, focus return, cart/UI feedback, search and no horizontal overflow or page errors. Test browser supplied temporarily through the `PLAYWRIGHT_CHROMIUM_EXECUTABLE` environment variable because the default browser download was unavailable.
- No complete storefront, 3D models, persistent cart, product data, API or AI implementation yet. The preview has temporary noindex metadata.

Next phase: storefront shell, header, stories, mock catalogue and static homepage content. The separate 3D implementation follows with R3F and Motion.
