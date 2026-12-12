# Design Specification — jonathanlitardo.com

## Identity & Positioning
- **Name:** Jonathan Litardo
- **Focus:** Cloud Security Architecture, AI & Agentic Security, IAM Permission Testing, Detection Engineering
- **Public Contact Email:** `contact@jonathanlitardo.com` (never hardcode personal Gmail or `jonathan@` on public pages)
- **Links:**
  - GitHub: `https://github.com/jonathanlitardo`
  - LinkedIn: `https://www.linkedin.com/in/jonathan-litardo`
  - Hugging Face: `https://huggingface.co/jonathanlitardo`
  - YouTube: `https://www.youtube.com/@jonathan-litardo`
  - X: `https://x.com/jslitardo`

## Visual Tokens (Editorial Light Mode Default)
- **Surfaces:** `#FAFAFA` (page background), `#FFFFFF` (cards/tables), `#F3F4F6` (subtle callout tint)
- **Borders:** `1px solid #E5E7EB` (crisp hairlines; no heavy drop shadows)
- **Text:** `#111827` (primary), `#4B5563` (secondary), `#6B7280` (muted metadata)
- **Accent:** `#0F766E` (restrained deep teal for links & active indicators; hover `#115E59`)
- **Monospace Status Pills:**
  - `ALLOW`: text `#065F46`, bg `#ECFDF5`, border `#A7F3D0`
  - `DENY`: text `#991B1B`, bg `#FEF2F2`, border `#FECACA`
- **Typography (Self-Hosted via `@fontsource`):**
  - Sans: `Inter` for headings and body prose
  - Mono: `JetBrains Mono` strictly for audit tables, event IDs, `ALLOW`/`DENY` pills, dates, tags, and code blocks
- **Layout Widths:** `max-w-3xl` (`768px`) for reading/article pages; `max-w-4xl` (`896px`) for index & home grids.

## Navigation & Footer
- **Header** (clean single row on desktop, `1px` bottom border):
  - Left: `Jonathan Litardo` → `/`
  - Right: `Projects` · `Writing` · `Resume` · `About` · `Work with me`
- **Footer** (`1px` top border, compact row that wraps cleanly on mobile):
  - `Home` · `Shelf` · `GitHub` · `LinkedIn` · `YouTube` · `contact@jonathanlitardo.com`

## Routes & Page Structure
1. **`/` (Home):**
   - Crisp positioning statement + text link `Explore my projects →`
   - Featured Project section (e.g., Acme Agent Identity Lab) paired with compact monospace `AuditExcerpt` table (`Event`, `Operation`, `Decision: ALLOW/DENY`)
   - Latest 3 entries from `/writing` (`WRITE-UP` / `BLOG` tag + date)
2. **`/projects` & `/projects/[slug]`:**
   - Index with `Project at a glance` metadata (`Environment`, `Built with`, `Evidence`)
   - Case study layout: `The setup`, `The test`, `Observed result`, plus repository link
3. **`/writing` & `/writing/[slug]`:**
   - Unified collection tagged `WRITE-UP` or `BLOG`, showing date and reading time
   - When frontmatter includes `relatedProject`, render a `FROM THE LAB` cross-link card pointing to `/projects/[relatedProject]`
4. **`/resume`:**
   - Rendered directly from sanitized `resume/resume.yaml`
   - Prominent `Download PDF` link pointing to `/resume.pdf` + `@media print` styling
5. **`/shelf`:**
   - Minimal curated list of `Podcasts`, `Videos`, and `Books` loaded from `src/content/shelf.yaml` (title, creator/host, link, concise takeaway)
6. **`/about`:**
   - `/headshot.webp`, concise bio, core engineering questions/focus areas, link to `/shelf` and `/work-with-me`
7. **`/work-with-me`:**
   - Two scoped collaboration briefs (IAM access mapping; AI agent permission boundary testing & cloud hardening)
   - Direct outreach links (`contact@jonathanlitardo.com` and LinkedIn); structured cleanly to add productized sprints later

## Responsive & Mobile Fidelity (Desktop + Mobile First)
- **Mobile-first layout:** Every page, card, and grid must render cleanly from `360px` (compact smartphones) up to `1440px+` desktop with zero horizontal page overflow.
- **Zero-JS Mobile Navigation:** Single-row horizontal bar on desktop (`md:`); clean zero-JS collapsible `<details>` menu (or clean wrapped links with ≥44px tap targets) on mobile—never require a heavy JavaScript drawer.
- **Audit Tables & Code Blocks:** Wrap `AuditExcerpt` tables and `<pre>` code blocks in `overflow-x-auto` containers so narrow phone screens scroll only the table or code horizontally without breaking page width.
- **Typography Scale:** Readable base size (`16px` body, line-height `1.65`) on mobile and desktop; never shrink body prose below `14px`.

## Performance Budget (Instant Load)
- **Zero client JavaScript** shipped on initial page load.
- **Minimal Font Subsets:** Import only `@fontsource/inter/400.css`, `500.css`, `600.css` and `@fontsource/jetbrains-mono/400.css`, `500.css` (do not bundle unused font weights).
- **Lightweight Media:** Headshot compressed to WebP (`<150 KB`) with explicit `width` and `height` attributes (zero layout shift). Favicon is a crisp `<2 KB` SVG (`public/favicon.svg`).
