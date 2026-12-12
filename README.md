# jonathanlitardo.com

Personal cybersecurity engineering publication, AI/IAM lab case studies, technical write-ups, and dual-format resume built with **Astro**, **Tailwind CSS v4**, and **MDX**, deployed statically on **Cloudflare Pages**.

## Architecture & Security Documentation
- [`docs/ADR-001-stack.md`](docs/ADR-001-stack.md) — Architecture decisions, stack trade-offs, and public/private PII boundary
- [`docs/THREAT-MODEL.md`](docs/THREAT-MODEL.md) — Threat matrix, security controls, and build-time dependency triage
- [`docs/DESIGN-SPEC.md`](docs/DESIGN-SPEC.md) — Editorial design tokens, routes, responsive rules, and performance budget
- [`public/_headers`](public/_headers) — Cloudflare Pages HTTP security headers (strict CSP, HSTS, `X-Frame-Options: DENY`)
- [`public/.well-known/security.txt`](public/.well-known/security.txt) — RFC 9116 vulnerability disclosure contact

## Local Development

```bash
npm ci               # Clean install from lockfile
npm run dev          # Local dev server
npm run build        # TypeScript check (astro check) + static build
npm run build:resume # Compile resume/resume.typ -> public/resume.pdf
```

## Contact
Public inquiries: contact@jonathanlitardo.com