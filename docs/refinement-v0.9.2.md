# Dentora v0.9.2 — UI/UX refinement

## User flows
- Hero: manually switch between the interactive implant and the chair showroom introduction.
- Stories: five-second auto-advance, pause/resume, press-hold, RTL navigation, local seen history and reduced-motion opt-out.
- Live catalog search: localized text normalization, one-edit fuzzy matching, product/category/brand suggestions and keyboard shortcut.
- Shop: sidebar filters on desktop, mobile dialog, selected filter chips, price controls, multiple brands and comparison tray.
- Shared product cards, explicit basket action, favorite/compare feedback, review summary disclosure.
- Embedded text-first demo shopping assistant and full conversation route. No external model or API.
- Login: Iranian mobile number and demo code `123456`; session-only mock profile. This is not authentication.
- Footer trust/payment placeholders are labeled demo (not real credentials or integrated providers).

## Rendering
Replaced runtime RoomEnvironment/PMREM generation with direct studio lighting and Phong materials in both R3F scenes. This removes one likely shader warning path and preserves the 3D controls and static fallback. The change is not a guarantee of warning-free rendering on all GPU drivers. The original console warnings must be retested on the reporting machine. Next.js upgrade reminders are disabled by config; dependency updates must still be reviewed manually.

## Verification
Lint, typecheck, 24 unit tests and production build passed. The standard Playwright Chromium download was unavailable (HTTP 403); an alternate headless Chromium binary was used with software WebGL. Five selected storefront, assistant, story and OTP E2E scenarios passed in both desktop and mobile profiles. Favorite and comparison toast feedback passed in both profiles. The viewport regression test checked the home, shop, product detail, assistant and login routes at 390, 768, 1024 and 1440 pixels. Card CTA minimum sizing was corrected after overflow was discovered. Desktop and mobile spot screenshots were also captured. Real-device visual acceptance and verification of the original Windows GPU warnings remain required.
