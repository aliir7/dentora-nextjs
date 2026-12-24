# Dentora project conventions

- This is a Persian RTL dental equipment storefront portfolio. Use Next.js App Router, TypeScript, npm and Tailwind CSS v4. Keep mock data local and do not add a commercial backend, real account or payment, database, or external LLM in the initial scope.
- The approved design references and architectural decisions are summarized in `docs/technical-plan.md`. Preserve the Dastkhat font, Plum & Champagne palette (v0.11.0 tokens in globals.css), circular stories, sculpted section edges, and responsive design.
- Use Phosphor icons through `react-icons/pi` only for general controls. Do not introduce Lucide. Keep accessible labels on icon buttons and check RTL direction.
- Recheck package updates and peer dependencies when changing package versions. Use stable compatible versions without forcing peer resolution. Keep the lockfile.
- Separate feature logic, fixture data, UI and 3D scenes. Prefer Server Components and client islands. Keep state small and UI accessible, including reduced motion and WebGL fallbacks.
- The home route is the storefront. The foundation component preview is available at /design-system. The temporary noindex metadata should be revisited for production.
- Run relevant lint, typecheck, unit and build checks after changes, and exercise affected interactions when browser testing is available.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
