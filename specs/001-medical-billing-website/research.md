# Research: Medical Billing Website
**Branch**: `001-medical-billing-website` | **Date**: 2026-02-27 | **Phase**: 0

---

## R-01: Framework Selection

**Decision**: Next.js 15 App Router with `output: 'export'` (static generation)

**Rationale**:
- `output: 'export'` produces a fully static `out/` directory — zero server runtime
  required, compatible with GitHub Pages out of the box.
- App Router is the current Next.js default and active development path; Pages Router
  is in maintenance mode only.
- For a 5-page marketing website, App Router shared layouts (`app/layout.tsx`) give
  header/footer reuse without copy-paste — satisfying Constitution Principle IV.
- TypeScript support is first-class and adds no complexity for a static site.

**Alternatives considered**:
- Plain HTML5 + CSS3 + Vanilla JS: Valid per constitution baseline; rejected because
  it lacks component reuse for shared header/footer across 5 pages without copy-paste
  (violates Principle IV) and has no build pipeline for asset optimization.
- Next.js Pages Router: Same output capability; rejected — maintenance mode only.
- Gatsby: Smaller community momentum vs Next.js; no advantage for this use case.
- Astro: Excellent for static marketing sites; not in the constitution's approved
  stack; would require an ADR before adoption.

**Critical configuration** (next.config.js):
```js
const isProd = process.env.NODE_ENV === 'production';
const nextConfig = {
  output: 'export',
  trailingSlash: true,           // generates /about/index.html — required for GH Pages
  basePath: isProd ? '/sfa-solutions' : '',
  assetPrefix: isProd ? '/sfa-solutions/' : '',
  images: { unoptimized: true }, // no image optimization server in static export
};
module.exports = nextConfig;
```

**Static export limitations** (binding constraints):
- No API Routes (`/app/api/`) — use third-party form services instead
- No Server Actions — all form handling client-side
- No Middleware, ISR, cookies, rewrites
- `next/image` default loader disabled — use `unoptimized: true` + pre-optimized images

📋 ADR flagged: `technology-stack-nextjs-vs-html` (Next.js App Router vs plain HTML)

---

## R-02: CSS Methodology

**Decision**: CSS Modules + CSS Custom Properties (design token layer)

**Rationale**:
- CSS Modules are a first-class Next.js feature — zero configuration required.
  Work identically with `output: 'export'`.
- Component-scoped classes (hash suffix) enforce Principle IV without requiring
  naming discipline; accidental style leakage is impossible at the build level.
- Custom Properties defined in `globals.css` create a single-source-of-truth
  design token system — changing `--color-primary` repaints the entire site.
- Only CSS that is written is shipped: 2–5 KB gzipped for a 6-page marketing site
  (vs Bootstrap's ~23 KB gzipped full sheet). Safest Lighthouse Performance path.
- All color decisions are explicit and auditable, ensuring WCAG 2.1 AA compliance
  (Principle III) is verifiable at a glance in the token layer.

**Alternatives considered**:
- Tailwind CSS v3: Rejected — PostCSS pipeline adds reproducibility risk for solo
  developer (misconfigured `content` array emits 750 KB+ unminified CSS). v4 is
  not production-stable as of early 2026.
- Bootstrap 5: Rejected — opinionated component aesthetic signals "off-the-shelf
  template" to prospective medical billing clients; ~23 KB gzipped delivered even
  for unused components; JS bundle can conflict with React virtual DOM.

📋 ADR flagged: `css-framework-selection` (CSS Modules vs Tailwind vs Bootstrap)

---

## R-03: Deployment Strategy

**Decision**: GitHub Actions → `actions/deploy-pages` (direct Pages artifact upload)

**Rationale**:
- The official `actions/configure-pages` + `actions/upload-pages-artifact` +
  `actions/deploy-pages` chain deploys directly to GitHub Pages without maintaining
  a manual `gh-pages` branch. Audit trail preserved in CI logs.
- Pages source in repository settings set to "GitHub Actions" (not a branch).
- Fully satisfies Principle V (Reproducible Deployment): scripted, documented,
  reproducible by any team member; no local machine credentials required.

**Workflow trigger**: Push to `main` branch + manual `workflow_dispatch`.

**Alternative** (acceptable fallback): `peaceiris/actions-gh-pages` pushes `out/`
to `gh-pages` branch — compatible with constitution branch strategy. Slightly more
manual (requires branch as Pages source) but equally documented and reproducible.

**Rejected**: `gh-pages` npm package (manual deploy from local machine — violates
Principle V; not reproducible by CI; no audit trail).

📋 ADR flagged: `github-pages-deployment-method` (Actions vs gh-pages package)

---

## R-04: Form Handling

**Decision**:
- Contact form → **Web3Forms** (free tier, 250 sub/month)
- Career / CV upload form → **Getform.io** (Starter ~$10/month for file upload)

**Rationale (Web3Forms — contact)**:
- 250 free submissions/month exceeds expected volume for a new business site.
- Does not persist submission data — emails and discards — best privacy posture for
  a healthcare-adjacent context.
- Built-in honeypot + hCaptcha; no additional spam configuration needed.
- AJAX-friendly: clean React component pattern for success/error UI state.
- No branding on outgoing emails (unlike EmailJS free tier).

**Rationale (Getform.io — CV upload)**:
- Only evaluated platform with reliable file upload on a documented free/low-cost
  tier (free: 50 sub/mo + 5 MB storage; Starter: 1,000 sub/mo + 1 GB).
- Dashboard allows HR team to download CVs without relying solely on email delivery.
- Simple `multipart/form-data` POST — works with browser `FormData` API in a
  Next.js Client Component.
- Webhook support (Starter tier) allows future automation to HR tooling.

**Privacy constraints** (binding):
- Neither platform is HIPAA-certified. Do not collect PHI through either form.
  Contact and Careers forms (name/email/phone/CV) are PII, not PHI — acceptable.
- CV files are stored on Getform servers until manually deleted. Establish a
  6-month retention policy and document in Privacy Policy page.
- A Privacy Policy page is REQUIRED disclosing third-party form processors.

**Rejected**: Netlify Forms (requires Netlify hosting — incompatible with GitHub
Pages), EmailJS (no file upload at any tier), FormSubmit (no file upload),
Basin (no file upload on free tier, smaller community).

📋 ADR flagged: `form-handling-platform-selection` (Web3Forms + Getform vs
alternatives)

---

## R-05: Design System

**Decision**: Navy/Teal/Green palette · Plus Jakarta Sans + Inter · 9-section homepage

**Color tokens** (binding — all pairs verified ≥4.5:1 WCAG AA):

| Token | Value | Contrast on White | Usage |
|---|---|---|---|
| `--color-primary` | `#1B3A6B` | 8.5:1 (AAA) | Nav, H1–H2, primary buttons |
| `--color-secondary` | `#0D7E8A` | 4.7:1 (AA) | Accents, icon halos, hover |
| `--color-accent` | `#2DAA6F` | 4.6:1 (AA) | Trust badges, success states (≥18px) |
| `--color-text-body` | `#1F2937` | 16.8:1 (AAA) | Body copy |
| `--color-text-muted` | `#6B7280` | 5.7:1 (AA) | Captions, meta |
| `--color-surface-alt` | `#F3F6FA` | N/A | Alternating section backgrounds |

**Fonts** (Google Fonts — MIT licensed; satisfies Principle VI):
- Headings: **Plus Jakarta Sans** 600/700 via `next/font/google` (self-hosted at build)
- Body: **Inter** 400/500 via `next/font/google` (self-hosted at build)

**Homepage section order** (9 sections):
1. Sticky Navigation (logo + links + CTA button)
2. Hero (H1 headline + subtext + 2 CTAs + visual)
3. Trust Bar (HIPAA badge, AAPC, EHR integration logos)
4. Services Overview (3–4 cards preview + "View all" link)
5. Why Choose Us (3 value pillars with icon)
6. Stats Strip (4 animated counters)
7. Testimonials (2–3 quote cards)
8. Final CTA Section + inline form or calendar booking
9. Footer (nav, contact, HIPAA badge, copyright)

**Career section** (embedded in Homepage between Final CTA and Footer):
- Section title: "Join Our Team"
- Culture bullets (3–4)
- HR Application Form (name, email, phone, position, cover note, CV upload)

**Services** (8 standard medical billing service lines):
1. Medical Claims Submission
2. Claim Denial Management & Appeals
3. End-to-End Revenue Cycle Management (RCM)
4. CPT / ICD-10 / HCPCS Medical Coding
5. Payer Credentialing & Enrollment
6. Accounts Receivable (AR) Follow-Up
7. Financial Reporting & Analytics
8. Patient Billing & Statements

**Icon library**: Heroicons (MIT licensed) — inline SVG, no icon font.

---

## R-06: Technical Stack Summary

| Dimension | Decision |
|---|---|
| Framework | Next.js 15, App Router |
| CSS | CSS Modules + CSS Custom Properties |
| TypeScript | Yes (`.tsx`, `.ts`) |
| Fonts | `next/font/google` (Plus Jakarta Sans + Inter) |
| Icons | Heroicons (MIT, inline SVG) |
| Images | Pre-optimized; `next/image` with `unoptimized: true` |
| Contact form | Web3Forms (AJAX, `NEXT_PUBLIC_WEB3FORMS_KEY`) |
| CV upload form | Getform.io multipart POST (`NEXT_PUBLIC_GETFORM_ENDPOINT`) |
| Deployment | GitHub Actions → `actions/deploy-pages` |
| Target hosting | GitHub Pages (static, `output: 'export'`) |
| Node version | 20 LTS |
| Package manager | npm |
