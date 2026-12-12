# Threat Model — jonathanlitardo.com

## Scope & Assets
- **Public assets:** Static HTML/CSS/MDX site on Cloudflare Pages, domain `jonathanlitardo.com`, GitHub repository (private during rebuild, public at launch).
- **Sensitive assets to protect:** Personal PII (phone number, street address, personal Gmail), GitHub/Cloudflare credentials, local MacBook filesystem outside this repo, any future API keys or account numbers, and brand reputation.

## Threat Matrix & Controls

| # | Threat | Impact | Mitigation / Control | Verification |
|---|---|---|---|---|
| 1 | **NPM & CI/CD supply-chain compromise** | Malicious code injected into build output or developer machine | Minimal dependency tree; lockfile enforced via `npm ci`; GitHub Actions runs `npm audit --audit-level=high`; Dependabot alerts enabled; local npm install-script blocking active. | CI workflow pass on every push/PR |
| 2 | **Client-side injection / XSS / Clickjacking** | Arbitrary JS execution or UI redressing on `jonathanlitardo.com` | Zero unnecessary client-side JS; Astro auto-escaping; strict `public/_headers` (`CSP default-src 'self'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, HSTS). | `curl -I https://jonathanlitardo.com` + DevTools console zero CSP violations |
| 3 | **Accidental PII or secret leak in public Git history** | Permanent exposure of phone number, personal Gmail, or tokens | Private/public repo split (`jonathanlitardo/resume` stays private); `.gitignore` blocks `.env*` & local Claude files; GitHub Secret Scanning & Push Protection enabled; only the compiled, sanitized resume PDF is copied here, never its source. | Before committing a new resume PDF, read its text, links, and metadata: `contact@` is the only email, with no phone number or street address. Pre-launch audit of `dist/` and `git log` before flipping repo Public |
| 4 | **AI coding agent overreach (Claude Code)** | Unintended file reads outside repo, destructive shell commands, or unreviewed code drift | `.claude/settings.json` sandboxes shell commands at the OS level (`denyRead: ["~/"]`, `allowRead: ["."]`), and its deny rules block Claude's Read tool for `.env*`, `*secret*`, `*.pem`, and `*.key` paths, plus a few destructive commands. **Limit:** the sandbox covers shell commands only. Claude's Read tool can still open other files outside this repo, so `denyRead` does not contain every file read. Human `git diff` review required before every commit. | Run `/sandbox` at session start; check the paths of any Read calls outside this repo; inspect `/diff` before every commit |
| 5 | **Subdomain takeover / dangling DNS / email spoofing** | Attacker hijacks old endpoints or spoofs `@jonathanlitardo.com` | Decommissioned old Vercel project (`404`) and unpublished `jonathanlitardo.github.io`; Cloudflare Always Use HTTPS + DNSSEC; Cloudflare Email Routing Catch-All disabled. | DNS audit in Cloudflare dashboard; verify `404` on retired hosts |

## Intentional Header Exception: Resume PDF

`/resume` shows `/Jonathan_Litardo_Resume.pdf` in an `<iframe>`. The site-wide headers forbid all framing, including by the site itself, so `public/_headers` relaxes two headers for that one path:

| Path | `X-Frame-Options` | `frame-ancestors` |
|---|---|---|
| `/Jonathan_Litardo_Resume.pdf` | `SAMEORIGIN` | `'self'` |
| Everything else, including all HTML | `DENY` | `'none'` |

- **Why it is safe:** other sites still cannot frame the PDF. It is a static public file with no forms, session, or actions to clickjack.
- **How it works:** Cloudflare Pages joins repeated headers with a comma, so the rule first removes both headers with `!` and then sets the new values. It must stay below the `/*` block. HSTS, `nosniff`, `Referrer-Policy`, and `Permissions-Policy` still apply to the PDF.
- **Limit:** never widen this rule to a wildcard or an HTML route.
- **Verification:** `astro preview` ignores `_headers`, so check a Cloudflare deployment with `curl -I` on both the PDF and `/resume/`.

## Accepted Build-Time Risks (Dependency Triage)

- **Reviewed:** 2026-12-11
- **Advisories:**
  - `css-what` (`2.0.0 - 8.0.0`, Moderate — `GHSA-4x64-245j-54h4`, `GHSA-2xp8-p559-r942`, `GHSA-9j36-46c5-8qff`), transitive build dependency via `astro` → `svgo` → `css-select`.
  - `postcss-selector-parser` (`<6.1.5`, Moderate — `GHSA-rj75-hqrm-r3gf`), transitive build dependency via `@tailwindcss/typography`.
- **Risk Determination (Non-Exploitable in Current Architecture):**
  Both advisories involve CSS/SVG selector parsing (stack exhaustion, quadratic CPU complexity, or selector scope-escape) triggered only when processing untrusted external CSS or SVG inputs. Because `jonathanlitardo.com` compiles to 100% static assets at build time, neither package runs in visitors' browsers or on a live server, and all CSS/SVG inputs are author-controlled in Git. Running `npm audit fix --force` would downgrade `astro` to `5.15.9` and `@tailwindcss/typography` to `0.5.4`, introducing breaking regressions with zero reduction in runtime risk.
- **Mitigation & Re-evaluation Trigger:**
  CI enforces `npm audit --audit-level=high` while Dependabot tracks upstream releases. Update cleanly via standard `npm update` once upstream maintainers publish non-breaking patched dependencies, or immediately re-evaluate if the build pipeline ever ingests untrusted third-party CSS/SVG.
