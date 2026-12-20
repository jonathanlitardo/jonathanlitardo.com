# Design Specification — jonathanlitardo.com

## Identity & Positioning
- **Name:** Jonathan Litardo
- **Public title:** Cybersecurity student (matches the resume)
- **Focus:** Cloud Security Architecture, AI & Agentic Security, IAM Permission Testing, Detection Engineering
- **Public Contact Email:** `contact@jonathanlitardo.com` (never hardcode personal Gmail or `jonathan@` on public pages)
- **Links:**
  - GitHub: `https://github.com/jonathanlitardo`
  - LinkedIn: `https://www.linkedin.com/in/jonathan-litardo`
  - Hugging Face: `https://huggingface.co/jonathanlitardo`
  - YouTube: `https://www.youtube.com/@jonathan-litardo`
  - X: `https://x.com/jslitardo`

## Visual Tokens ("Sweet Spot" Palette: Light Default + Dark Toggle)

Light mode is warm off-white, midnight navy, and cobalt. Dark mode is warm ink-charcoal with paper off-white text and a muted slate-blue accent, tuned for long reads. The homepage keeps its high-whitespace editorial layout in both themes; light mode never gets a dark hero banner.

| Token | Use | Light | Dark (`html[data-theme="dark"]`) |
|---|---|---|---|
| `page` | Page background | `#FAFAF7` | `#141413` |
| `surface` | Cards, menus | `#FFFFFF` | `#1C1B1A` |
| `tint` | Subtle callouts | `#F1F4F8` | `#242321` |
| `line` | `1px` hairline borders (no heavy drop shadows) | `#DCE3EC` | `#2E2D2A` |
| `ink` | Primary text | `#0B1730` | `#ECEAE4` |
| `ink-secondary` | Secondary text | `#334155` | `#B7B4AC` |
| `muted` | Metadata | `#526075` | `#98958D` |
| `accent` | Active indicators, focus ring, primary button, links (light), link hover (dark) | `#2457C5` | `#8FB3E8` |
| `accent-hover` | Primary button hover, link hover (light) | `#1B439E` | `#B4CEF2` |
| `link` | Link text | `#2457C5` (`accent`) | `#ECEAE4` (`ink`) |
| `link-line` | Link underline | `#2457C5` (`accent`) | `#706E66` |
| `link-hover` | Link text and underline on hover | `#1B439E` (`accent-hover`) | `#8FB3E8` (`accent`) |
| `evidence` | Audit log panel | `#FFFFFF` | `#0E0E0D` |
| `evidence-header` | Audit panel caption bar | `#F1F4F8` | `#171615` |
| `evidence-line` | Audit panel borders | `#DCE3EC` | `#2E2D2A` |

- **Evidence panels follow the theme:** a white panel with a tinted caption bar in light mode, near-black warm ink in dark mode. Text and focus ring use the standard `ink`, `ink-secondary`, `muted`, and `accent` tokens.
- **Monospace Status Pills** (use only on `evidence` surfaces):

| Pill | Part | Light | Dark |
|---|---|---|---|
| `ALLOW` | Text | `#065F46` | `#6EE7B7` |
| | Background | `#ECFDF5` | `#6EE7B7` at 10% |
| | Border | `#A7F3D0` | `#6EE7B7` at 28% |
| `DENY` | Text | `#991B1B` | `#FCA5A5` |
| | Background | `#FEF2F2` | `#FCA5A5` at 10% |
| | Border | `#FECACA` | `#FCA5A5` at 28% |

- **Links** (`.text-link` and links in article text): `link` text with a `1px` `link-line` underline, `4px` offset. In dark mode they read as normal text until hover, so the underline is the main cue and must stay at or above 3:1 on every surface.
- **Contrast:** every text, accent, and pill pairing above meets WCAG AA (≥ 4.5:1) in both themes. The lowest is 5.25:1 (dark `muted` on `tint`). The lowest dark `link-line` pairing is 3.07:1 (on `tint`). Recheck the ratios whenever a value changes.
- **Font smoothing:** dark mode sets `-webkit-font-smoothing: antialiased`, so light text does not bloom on macOS. Light mode keeps the system default.
- **Primary button** (`.btn-primary`: `Download PDF` on `/resume`, the email address on `/contact`): `page` text on `accent`, `accent-hover` on hover. The lowest pairing is 6.19:1 (light).
- **Secondary button** (`.btn-secondary`: `Open in new tab` on `/resume`, LinkedIn and GitHub on `/contact`): `ink` text with a `1px` `line` border and no fill; text turns `accent` on hover. The lowest pairing is 6.19:1 (light, hover).
- **Print:** always the light values, even when the visitor is in dark mode, with two changes: `page` is `#FFFFFF` and `line` is `#94A3B8`, so hairlines stay crisp on paper. The lowest text pairing is 6.39:1 (`muted`). The header and footer are hidden.
- **Theme selection:**
  - Light is the default. A visitor whose OS prefers dark gets dark until they choose a theme with the header toggle; that choice is stored in `localStorage` (`theme`: `light` or `dark`) and wins from then on.
  - `public/theme.js` sets `data-theme` in `<head>` before first paint, so the wrong theme never flashes.
  - With JavaScript off, `prefers-color-scheme` still selects the theme and the toggle is hidden.
- **Typography (Self-Hosted via `@fontsource`):**
  - Sans: `Inter` for headings and body prose
  - Mono: `JetBrains Mono` strictly for audit tables, event IDs, `ALLOW`/`DENY` pills, dates, tags, and code blocks
- **Layout Widths:** `max-w-3xl` (`768px`) for reading/article pages, the `/writing` index, and `/contact`; `max-w-4xl` (`896px`) for the home page, the `/projects` index, `/shelf`, `/resume`, and `/about` (body text there stays within `max-w-2xl`).
- **Boxes:** index pages use flat rows with `line` hairlines. Bordered boxes are only for real technical artifacts, such as `AuditExcerpt`, never for text.

## Navigation & Footer
- **Header** (clean single row on desktop, `1px` bottom border):
  - Left: `Jonathan Litardo` → `/`
  - Right: `Projects` · `Writing` · `Resume` · `About` · `Contact` · theme toggle (sun/moon icon, ≥44px tap target, `aria-label` names the action: `Switch to dark mode` / `Switch to light mode`; no `aria-pressed`)
  - Mobile: name on the left; theme toggle, then `Menu`, on the right
- **Footer** (`1px` top border, compact row that wraps cleanly on mobile):
  - `Home` · `Shelf` · `GitHub` · `LinkedIn` · `YouTube` · `RSS` · `contact@jonathanlitardo.com`

## Routes & Page Structure
1. **`/` (Home):**
   - Crisp positioning statement and intro, then a three-item list: `Security labs` → `/projects`, `Technical writing` → `/writing`, `Shelf` → `/shelf`. Until something is published, the writing line says the first write-ups are in progress
   - Featured Project section (the newest `featured` project), with a compact monospace `AuditExcerpt` table (`Event`, `Operation`, `Decision: ALLOW/DENY`) only when the project has real log rows
   - Latest 3 entries from `/writing` as `WritingList` rows (date, title, `WRITE-UP` / `BLOG` tag). Hidden while nothing is published
2. **`/projects` & `/projects/[slug]`:**
   - Index, first part: the `featured` projects with `Project at a glance` metadata (`Environment`, `Built with`, `Evidence`, and optional `Role` and `Status`). Team projects must set `role`
   - Index, second part: the `Labs & builds index` table (`Project`, `Focus / What it tests`, `Stack`) with every published project, newest first. The focus column shows the optional `focus` field, or `summary` without it
   - Case study layout: `Executive brief` (context, decisions, and tradeoffs), then `Technical deep dive` (`The setup`, `The test`, `Observed result`, `What the evidence doesn’t show`), plus repository link
   - Publish only work that was built and has evidence. Anything else stays `draft: true`
3. **`/writing` & `/writing/[slug]`:**
   - Unified collection tagged `WRITE-UP` or `BLOG`. Article pages show date and reading time
   - Index: `WritingList` rows (date, title, tag), newest first. With two or more published entries, up to two marked `featured: true` also appear above the list with summary and reading time. While nothing is published, the index shows a short note that links to `/projects`
   - When frontmatter includes `relatedProject`, render a `FROM THE LAB` cross-link card pointing to `/projects/[relatedProject]`
4. **`/resume`:**
   - Shows one sanitized PDF, `public/Jonathan_Litardo_Resume.pdf`, compiled in the private `resume` repository and copied here by hand (see ADR-001, decision 6)
   - Desktop (`md:`): heading, one-line subtitle, `Download PDF` and `Open in new tab` buttons, then the PDF in a bordered `<iframe>` with US Letter proportions (`aspect-[8.5/11]`), so the single page fills the frame. `#toolbar=0&navpanes=0&view=FitH` hides the viewer’s toolbar and sidebar in Chromium; other browsers may ignore it
   - Mobile: no iframe, because phones crop or block embedded PDFs. `Download PDF` and `Open full-screen PDF` buttons, then `public/resume-preview.webp`, an image of the page in a white bordered frame. It fits the screen width, and visitors can pinch to zoom
   - If the preview is missing at build time, a `surface` card with the same two buttons replaces it
   - If the PDF is missing at build time, a short note replaces the buttons and iframe
5. **`/shelf`:**
   - Minimal curated list of `Podcasts`, `Videos`, and `Books` loaded from `src/content/shelf.yaml` (title, creator/host, link, concise takeaway). A category with no entries is hidden
6. **`/about`:**
   - Heading, then the bio with `/headshot.webp`: centered above the text on phones (`224px`), vertically centered to its right from `sm:` (`288px`, then `340px` from `md:`). The image is left out if the file is missing at build time
   - One question for each focus area
   - Links to `/projects`, `/shelf`, and `/contact`, then the five profile links listed above
7. **`/contact`:**
   - One line on Summer 2027 internships and similar work, links to `/resume` and `/projects`, then buttons for `contact@jonathanlitardo.com`, LinkedIn, and GitHub
   - `What to write about` (hairline rows) and `What to include` (three details to put in the email)
   - No form: the site has no backend
8. **`/404.html`:**
   - Short message with links to `/`, `/projects`, and `/writing`. Cloudflare Pages serves it with a real HTTP 404 for unknown URLs

## Page Metadata
- `BaseLayout` writes the title, description, canonical URL, Open Graph tags (`og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image` with its size and alt text), `twitter:card` (`summary_large_image`), and the RSS `alternate` link for every page.
- `/projects/[slug]` and `/writing/[slug]` use `og:type` `article` and add `article:published_time` from the frontmatter `date`.
- `noindex` pages (the 404) get `robots: noindex, follow` and no canonical URL or `og:url`, because they are served at many addresses.
- **Social card:** `public/og-default.png`, a static `1200×630` PNG in the dark palette (`page`, `ink`, `muted`, `line`) with the name, focus line, and domain in Inter. If its text changes, update `og:image:alt` in `BaseLayout` too.
- **Structured data (JSON-LD):** `Person` and `WebSite` on `/`, `TechArticle` on projects and write-ups, `BlogPosting` on blog posts. It sits in `<script type="application/ld+json">`, which browsers never execute, so `script-src 'self'` stays intact. Always pass it through `serializeJsonLd` in `src/lib/seo.ts`, which escapes `<`, `>`, `&`, `U+2028`, and `U+2029` so no frontmatter text can close the tag.

## Discovery Files
Drafts never appear in any of these.

| File | Source | Content |
|---|---|---|
| `/sitemap-index.xml` | `@astrojs/sitemap` | Every indexable page; the 404 is filtered out |
| `/rss.xml` | `src/pages/rss.xml.ts` | Published projects and writing, newest first, as plain text |
| `/robots.txt` | `public/robots.txt` | Allows all crawlers and points to the sitemap |
| `/llms.txt` | `public/llms.txt` | Plain summary of the site and its published work. Written by hand, so update it when something is published or unpublished |

## Responsive & Mobile Fidelity (Desktop + Mobile First)
- **Mobile-first layout:** Every page, card, and grid must render cleanly from `360px` (compact smartphones) up to `1440px+` desktop with zero horizontal page overflow.
- **Zero-JS Mobile Navigation:** Single-row horizontal bar on desktop (`md:`); clean zero-JS collapsible `<details>` menu (or clean wrapped links with ≥44px tap targets) on mobile—never require a heavy JavaScript drawer.
- **Audit Tables & Code Blocks:** Wrap `AuditExcerpt` tables and `<pre>` code blocks in `overflow-x-auto` containers so narrow phone screens scroll only the table or code horizontally without breaking page width. The visible `AuditExcerpt` caption bar sits above the scroll container, so it stays in place while the columns scroll.
- **Typography Scale:** Readable base size (`16px` body, line-height `1.65`) on mobile and desktop; never shrink body prose below `14px`.

## Performance Budget (Instant Load)
- **Zero client JavaScript** except one approved file: `public/theme.js` (<1 KB, same-origin, no dependencies), used only for the theme toggle. No inline scripts or `on*=` attributes, so the CSP stays at `script-src 'self'`.
- **Minimal Font Subsets:** Import only `@fontsource/inter/400.css`, `500.css`, `600.css` and `@fontsource/jetbrains-mono/400.css`, `500.css` (do not bundle unused font weights).
- **Lightweight Media:** Headshot compressed to WebP (`<150 KB`) with explicit `width` and `height` attributes (zero layout shift). The resume preview (`1236×1600` WebP, `<300 KB`) also sets both and loads lazily, so desktops never download it. Favicon is a crisp `<2 KB` SVG (`public/favicon.svg`).
