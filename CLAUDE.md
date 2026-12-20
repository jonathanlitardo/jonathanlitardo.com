# jonathanlitardo.com — Engineering Rules

## Stack & Commands
- Framework: Astro 7 (static output, TypeScript strict) + Tailwind CSS v4 + MDX + self-hosted `@fontsource/inter` & `@fontsource/jetbrains-mono`.
- Tailwind v4 CSS-first config ONLY: load `@tailwindcss/typography` via `@plugin "@tailwindcss/typography";` inside `src/styles/global.css`. Do NOT create `tailwind.config.*`.
- Content Collections live in `src/content.config.ts` using Astro's Content Layer API (`glob` / `file` loaders) — NOT `src/content/config.ts`.
- The resume is a single sanitized PDF, `public/Jonathan_Litardo_Resume.pdf`, compiled in the separate private `resume` repo and copied here by hand. Never edit or regenerate it here, and never add resume data, templates, or an HTML copy of it to this repo.
- When publishing a project or write-up (`draft: false`), add a matching entry to `public/llms.txt`.
- Verification command after EVERY slice: `npm run build` (`astro check && astro build`). Fix all errors before finishing.
- Dev server (when verifying locally): use `astro dev --background` and manage with `astro dev status`, `astro dev logs`, and `astro dev stop`.

## Required Reading & Scope Control
- Always read `docs/DESIGN-SPEC.md`, `docs/THREAT-MODEL.md`, and `docs/ADR-001-stack.md` before modifying UI, routes, headers, or schemas.
- Implement ONLY the requested vertical slice. Do not add unrequested pages, libraries, or features.

## Anti-Slop, Mobile & Performance Rules (Strict)
- Editorial, high-whitespace, typography-first light mode default.
- NEVER add neon colors, glowing cards, mesh gradients, glassmorphism, floating particles, typing animations, scroll-reveal bounce effects, or skill-percentage bars.
- Zero client-side JavaScript unless explicitly approved. Approved exception (the only one): `public/theme.js`, a same-origin script under 1 KB used solely for the light/dark theme toggle. Load it with `<script is:inline src="/theme.js"></script>` (`is:inline` only tells Astro not to bundle it; the output is an external script).
- Never add inline `<script>` blocks, inline `on*=` attributes, or `'unsafe-inline'` in `script-src`. `script-src 'self'` in `public/_headers` stays as is.
- Non-executable `<script type="application/ld+json">` structured data is explicitly allowed alongside `public/theme.js`; always render it through `serializeJsonLd` in `src/lib/seo.ts`, which escapes `<`, `>`, and `&`. Do not remove it.
- Colors come only from the "Sweet Spot" palette in `docs/DESIGN-SPEC.md` (light: warm off-white, midnight navy, cobalt; dark: warm ink-charcoal, paper off-white, slate-blue), through the semantic tokens in `src/styles/global.css`. Every UI change must work in both light and dark themes at WCAG AA (≥ 4.5:1).
- Mobile-first fidelity from `360px` to `1440px+`: zero horizontal overflow, zero-JS mobile nav, and `overflow-x-auto` around all tables and code blocks.
- Import ONLY needed font weights (`inter` 400/500/600 and `jetbrains-mono` 400/500).
- Reserve monospace strictly for audit logs, event IDs, `ALLOW`/`DENY` badges, dates/tags, and code blocks.

## Security & Privacy Rules
- Public contact email across the site is `contact@jonathanlitardo.com`. Never place personal Gmail, `jonathan@`, phone numbers, or street addresses in website templates or public content.
- Never load external Google Fonts, CDN scripts, or third-party trackers that weaken `public/_headers` CSP (`default-src 'self'`).
- All HTML routes stay `X-Frame-Options: DENY` and `frame-ancestors 'none'`. The only exception in `public/_headers` is `/Jonathan_Litardo_Resume.pdf` (`SAMEORIGIN` / `'self'`), so `/resume` can embed it. Never widen it; see `docs/THREAT-MODEL.md`.
