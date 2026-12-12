# ADR-001: Static Portfolio, Publication & Advisory Architecture

- **Status:** Accepted
- **Date:** 2026-12-11
- **Owner:** Jonathan Litardo

## Context
The previous v1 portfolio (Next.js hosted on Vercel) accumulated critical dependency vulnerabilities while idle, carried generic AI-generated visual styling, introduced unnecessary React runtime complexity for content-first technical writing, and made it difficult to update the project cleanly over time.

We need a long-term personal engineering site at `jonathanlitardo.com` supporting:
- Security architecture case studies, post-mortems, Agentic AI/Cloud Security, and AI/IAM lab write-ups
- Showcasing and demonstrating competence on real-world projects across GitHub and other developer platforms
- Presenting resume, portfolio, and curated media aligned with industry security frameworks and standards in a simple, clean, and professional way
- A YAML + Typst dual-format resume with a one-click PDF download button
- A curated media shelf (podcasts, videos, books)
- Future expansion into advisory and consulting sprints without a site rewrite
- Minimal operational overhead ($0 hosting, near-zero runtime attack surface) with a fast, lightweight static build

## Decisions
1. **Static Site Generator: Astro (TypeScript strict) + MDX Content Collections**
   - *Why:* Compiles to pure HTML/CSS with zero client-side JavaScript by default; enforces typed frontmatter via `src/content.config.ts`.
   - *Trade-off:* No built-in backend runtime for interactive web apps or databases.
   - *Reversal trigger:* If interactive server-side labs are needed later, deploy them on isolated subdomains (`labs.jonathanlitardo.com`, `api.jonathanlitardo.com`) rather than bloating the main site.
2. **Styling & Fonts: Tailwind CSS v4 + `@fontsource` self-hosted fonts**
   - *Why:* Strict token consistency and zero third-party font CDN calls, enabling `font-src 'self'` in CSP.
   - *Trade-off:* Adds small build-time npm dependencies tracked via `npm audit` and Dependabot.
3. **Hosting & DNS: Cloudflare Pages (DNS on Cloudflare, Registrar on Spaceship)**
   - *Why:* Free global edge hosting, automatic Git deploys, native `_headers` security header support, and one-click custom domain SSL.
   - *Trade-off:* Coupled to Cloudflare's `_headers` format (easily portable to any static host if needed).
4. **Public/Private Data Boundary**
   - *Why:* Keep full PII (phone number, exact address, personal email) exclusively inside the private `jonathanlitardo/resume` repository. Only a sanitized public resume dataset and compiled PDF are committed to this repository.
5. **Email Separation**
   - *Why:* Public site pages display `contact@jonathanlitardo.com` to isolate scraper spam from `jonathan@jonathanlitardo.com` (reserved for direct resumes and 1-on-1 applications).
