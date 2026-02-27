---
description: "Task list for Medical Billing Website implementation"
---

# Tasks: Medical Billing Website

**Input**: Design documents from `/specs/001-medical-billing-website/`
**Prerequisites**: plan.md ✅ | spec.md ✅ | research.md ✅ | data-model.md ✅ | contracts/components.md ✅

**Tests**: No automated test tasks — manual validation gates defined per story.

**Organization**: Tasks are grouped by user story to enable independent
implementation and testing of each story.

## Format: `[ID] [P?] [Story?] Description — file path`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, US4)

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Initialize the Next.js project, configure deployment, and create all
static content data files. No story work can begin until this phase is complete.

- [X] T001 Initialize Next.js 15 project with TypeScript and App Router in repo root: `npx create-next-app@latest . --typescript --app --no-src-dir --import-alias "@/*"` then move output so `src/` exists at root
- [X] T002 Configure static export and GitHub Pages settings in `next.config.js` — set `output:'export'`, `trailingSlash:true`, `basePath` (prod only), `assetPrefix` (prod only), `images:{unoptimized:true}`
- [X] T003 [P] Create `.env.example` with empty keys `NEXT_PUBLIC_WEB3FORMS_KEY=` and `NEXT_PUBLIC_GETFORM_ENDPOINT=` at repo root
- [X] T004 [P] Verify `.gitignore` includes `.env.local`, `out/`, `node_modules/`; add entries if missing at repo root `.gitignore`
- [X] T005 [P] Create `src/lib/config.ts` — export `SiteConfig` interface and `siteConfig` const with siteName, tagline, baseUrl, contactEmail, contactPhone, address, businessHours, socialLinks, formKeys (reads from `process.env.NEXT_PUBLIC_*`)
- [X] T006 [P] Create `src/data/services.ts` — export `services: ServiceCard[]` array with 8 objects: Medical Claims Submission, Claim Denial Management, Revenue Cycle Management, CPT/ICD-10 Coding, Payer Credentialing, AR Follow-Up, Financial Reporting, Patient Billing — each with id, icon name, title, shortDescription, longDescription, bullets (3–5), specialties, ctaLabel, ctaHref
- [X] T007 [P] Create `src/data/faq.ts` — export `faqItems: FAQItem[]` with ≥8 items across 5 categories (general, billing-process, pricing, security, getting-started); include questions on: onboarding time, specialties served, data protection, fee structure, denial handling, EHR compatibility, turnaround time, HIPAA compliance
- [X] T008 [P] Create `src/data/team.ts` — export `teamMembers: TeamMember[]` with 3–4 placeholder members (name, title, bio ≤80 words, imagePath placeholder `/images/team/placeholder.webp`, imageAlt)
- [X] T009 [P] Create `src/data/testimonials.ts` — export `testimonials: Testimonial[]` with 3 objects (quote, authorName, practiceName, specialty, starRating:5, optional before/after AR metrics, avatarInitials)
- [X] T010 [P] Create `src/data/stats.ts` — export `stats: StatItem[]` with 4 objects: claims processed (500000+), collection rate (98.7%), clients served (150+), years experience (10+)
- [X] T011 [P] Create `docs/asset-credits.md` with table headers: Asset | Type | Source | License | Attribution Required | Committed Date — add initial entries for Plus Jakarta Sans (Google Fonts, SIL OFL 1.1), Inter (Google Fonts, SIL OFL 1.1), Heroicons (MIT)
- [X] T012 Create `.github/workflows/deploy.yml` — GitHub Actions workflow: trigger on push to `main` + `workflow_dispatch`; jobs: build (Node 20, `npm ci`, `npm run build`, upload `out/` as pages artifact) + deploy (`actions/deploy-pages`); set `permissions: pages:write id-token:write`

**Checkpoint**: `npm install` runs cleanly; `npm run dev` starts without errors; all data files compile with TypeScript; deploy workflow file is valid YAML.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared layout and UI primitives that EVERY page and user story depends
on. No user story work can begin until this phase is complete.

⚠️ **CRITICAL**: All user story implementation is blocked until T013–T021 are done.

- [X] T013 Create `src/components/Button/Button.tsx` — renders `<a>` when `href` is given, `<button>` otherwise; props: label, href, onClick, variant (primary/secondary/outline/accent, default primary), size (sm/md/lg, default md), disabled, type, fullWidth, className; import styles from `Button.module.css`
- [X] T014 [P] Create `src/components/Button/Button.module.css` — define `.primary`, `.secondary`, `.outline`, `.accent` variants using CSS Custom Properties from `globals.css`; enforce `min-height:44px; min-width:44px` on all variants; hover and active states; `cursor:not-allowed; opacity:0.6` when disabled
- [X] T015 Create `src/components/SectionWrapper/SectionWrapper.tsx` — Server Component; props: children, id (optional anchor), backgroundVariant (white/light/navy, default white), paddingVariant (normal/compact/none, default normal), maxWidth (content/text/full, default content); renders `<section>` with conditional className
- [X] T016 [P] Create `src/components/SectionWrapper/SectionWrapper.module.css` — `.white` bg:`#FFFFFF`, `.light` bg:`var(--color-surface-alt)`, `.navy` bg:`var(--color-primary)` color:`#fff`; padding normal:`var(--space-4xl) var(--space-md)`, compact:`var(--space-2xl) var(--space-md)`; maxWidth `--max-width-content:1200px` centered
- [X] T017 Create `src/components/Header/Header.tsx` — `'use client'`; `useState` for `isMenuOpen`; renders `<header>` with logo text link, `<nav>` with 5 NavLinks (Home, Services, About, FAQ, Contact), primary CTA Button; at ≤767px shows hamburger `<button aria-label="Toggle navigation" aria-expanded={isMenuOpen}`; keyboard trap: `useEffect` listening for Escape to close; `onKeyDown` on nav overlay
- [X] T018 [P] Create `src/components/Header/Header.module.css` — sticky header (`position:sticky; top:0; z-index:100`); horizontal nav on desktop; `.hamburger` button visible only at ≤767px; `.mobileMenu` overlay: full-width, stacked links, slide-in transition; mobile nav fallback with CSS-only `<details>`/`<summary>` pattern for no-JS graceful degradation
- [X] T019 Create `src/components/Footer/Footer.tsx` — Server Component; imports `siteConfig`; renders: logo + tagline, two nav column groups (Company: About/Team/Careers/FAQ; Services: 4 service links), contact block (phone, email, address), HIPAA compliance badge (inline SVG shield + "HIPAA Compliant" text), copyright `© {new Date().getFullYear()} SFA Solutions`; Privacy Policy link
- [X] T020 [P] Create `src/components/Footer/Footer.module.css` — dark navy background (`var(--color-primary)`), white text; 4-column desktop grid collapsing to 2-col tablet and 1-col mobile; copyright bar border-top
- [X] T021 Create `src/app/globals.css` — full CSS Custom Properties design token layer: all color tokens (`--color-primary:#1B3A6B`, `--color-secondary:#0D7E8A`, `--color-accent:#2DAA6F`, text/surface/border tokens), typography scale (`--font-sans`, `--font-heading`, `--text-xs` through `--text-5xl`), spacing scale (`--space-1` through `--space-24`), border-radius, shadows, transitions, layout constants (`--max-width-content:1200px`); base CSS reset (`*, *::before, *::after {box-sizing:border-box}`); global `body` styles; `img {max-width:100%}`; `:focus-visible` global ring; `@media (prefers-reduced-motion: reduce)` rule; `@media (prefers-contrast: more)` adjustments
- [X] T022 Create `src/app/layout.tsx` — root layout; import `globals.css`; configure `Plus_Jakarta_Sans` and `Inter` via `next/font/google` (subsets:`['latin']`, display:`'swap'`, variable CSS props); `<html lang="en">` with font class variables; render `<Header />` + `{children}` + `<Footer />`; export default `RootLayout`

**Checkpoint**: `npm run dev` shows a page with working Header (hamburger on mobile) and Footer. Button component renders correctly in all 4 variants.

---

## Phase 3: User Story 1 — Prospect Learns About Services (Priority: P1) 🎯 MVP

**Goal**: Fully functional Homepage and Services page — the core conversion path.

**Independent Test**: Open `/` on desktop (1440px), tablet (768px), and mobile
(375px). Scroll through all sections. Verify: hero text visible, 4 service cards
render with correct medical billing terminology, WhyChooseUs section shows 3
pillars, stats counter animates on scroll, "Contact Us" CTA navigates to `/contact`.
Open `/services` and verify all 8 service cards are visible.

### Implementation for User Story 1

- [X] T023 [P] [US1] Create `src/components/HeroSection/HeroSection.tsx` — Client Component; props: headline, subheadline, primaryCta `{label,href}`, secondaryCta `{label,href}`, imageSrc (optional), imageAlt; renders `<section>` with H1, p, two Button components; uses `next/image` with `unoptimized` prop if imageSrc provided; gradient background overlay if no image
- [X] T024 [P] [US1] Create `src/components/HeroSection/HeroSection.module.css` — navy-to-teal gradient background; H1 uses `var(--text-5xl)` with `clamp(2rem, 4vw, 3rem)`; white text; CTA buttons side-by-side on desktop, stacked on mobile; min-height 60vh
- [X] T025 [P] [US1] Create `src/components/TrustBar/TrustBar.tsx` — Server Component; renders horizontal scrollable strip of badge/logo items (HIPAA shield SVG, "AAPC Certified" text badge, "MGMA Member" text badge, placeholder EHR logo slots); each item has non-empty `alt` or `aria-label`
- [X] T026 [P] [US1] Create `src/components/TrustBar/TrustBar.module.css` — light background `var(--color-surface-alt)`; flex row, centered, gap `var(--space-8)`; scrollable on mobile; badge items `opacity:0.8` with hover `:1`
- [X] T027 [P] [US1] Create `src/components/ServiceCard/ServiceCard.tsx` — Server Component; props: `service: ServiceCard`, `variant: 'preview' | 'full'` (default preview); preview: icon (48px inline SVG via Heroicon name map), title as H3, shortDescription; full: adds longDescription + bullet list + ctaLabel Button; import styles from `ServiceCard.module.css`
- [X] T028 [P] [US1] Create `src/components/ServiceCard/ServiceCard.module.css` — white background, border `1px solid var(--color-border)`, `border-radius:var(--radius-lg)`, `box-shadow:var(--shadow-md)`; hover: `box-shadow:var(--shadow-lg)` + border-color teal; icon container: 48px circle with teal background tint; full card adds bullet list with green checkmark `::before` pseudoelement
- [X] T029 [US1] Create `src/components/ServicesGrid/ServicesGrid.tsx` — Server Component; props: `services: ServiceCard[]`, `variant:'preview'|'full'` (default preview), `showViewAll:boolean` (default true for preview); preview renders first 4 services in grid + "View All Services" Button link to `/services`; full renders all 8; maps each to `<ServiceCard />` with correct variant; import styles from `ServicesGrid.module.css`
- [X] T030 [P] [US1] Create `src/components/ServicesGrid/ServicesGrid.module.css` — CSS Grid: `grid-template-columns: repeat(4, 1fr)` at ≥1024px, `repeat(2,1fr)` at 768–1023px, `1fr` at ≤767px; gap `var(--space-6)`; "View All" button centered below grid
- [X] T031 [P] [US1] Create `src/components/WhyChooseUs/WhyChooseUs.tsx` — Server Component; hardcoded 3 pillars (Speed: "24-Hour Claim Submission", Accuracy: "CPC-Certified Coders", Transparency: "Real-Time Dashboards"); each pillar: Heroicon (48px), H3 title, description ≤30 words; import styles from `WhyChooseUs.module.css`
- [X] T032 [P] [US1] Create `src/components/WhyChooseUs/WhyChooseUs.module.css` — light background section; 3-column flex on desktop, stack on mobile; icon container: 64px circle navy background, white icon; H3 `var(--color-primary)`
- [X] T033 [US1] Create `src/components/StatsStrip/StatsStrip.tsx` — `'use client'`; `useRef` + `useEffect` with `IntersectionObserver` to trigger counter animation on first intersection; `useReducedMotion` hook (check `window.matchMedia('(prefers-reduced-motion:reduce)')`) — if true, show final value immediately without animation; props: `stats: StatItem[]`, `backgroundVariant:'light'|'navy'`; renders 4 stat blocks each with prefix+animated number+suffix, label, icon; import styles from `StatsStrip.module.css`
- [X] T034 [P] [US1] Create `src/components/StatsStrip/StatsStrip.module.css` — 4-column flex row (2-col on mobile); navy variant: dark bg + white text; light variant: `var(--color-surface-alt)`; stat value: `var(--text-4xl)` bold `var(--color-primary)`; label: `var(--text-sm)` muted
- [X] T035 [P] [US1] Create `src/components/TestimonialsSection/TestimonialsSection.tsx` — Server Component; props: `testimonials: Testimonial[]`, `headline`; renders 3 quote cards in a grid; each card: star rating (5 gold stars via aria-label "5 out of 5 stars"), blockquote, author name, practice name + specialty; optional before/after metrics badge; import styles from `TestimonialsSection.module.css`
- [X] T036 [P] [US1] Create `src/components/TestimonialsSection/TestimonialsSection.module.css` — 3-column desktop, 1-column mobile; quote card: white bg, border, shadow, padding `var(--space-8)`; quote marks `::before` decorative (aria-hidden); star row: gold color `#F59E0B`
- [X] T037 [P] [US1] Create `src/components/CtaSection/CtaSection.tsx` — Server Component; props: headline, subtext (optional), cta `{label,href}`, backgroundVariant:`'navy'|'gradient'` (default navy); renders full-width section with centered H2, optional p, Button; import styles from `CtaSection.module.css`
- [X] T038 [P] [US1] Create `src/components/CtaSection/CtaSection.module.css` — navy bg + white text; gradient variant adds `background: linear-gradient(135deg, var(--color-primary), var(--color-secondary))`; centered flex column; generous padding `var(--space-4xl) var(--space-md)`; Button uses accent variant for contrast
- [X] T039 [US1] Create `src/app/page.tsx` — Homepage; assembles in order: `<HeroSection headline="Maximize Revenue. Reduce Denials. Stay Compliant." subheadline="SFA Solutions handles end-to-end medical billing so your practice focuses on patient care." primaryCta={{label:"Get a Free Consultation",href:"/contact"}} secondaryCta={{label:"View Our Services",href:"/services"}} />`, `<TrustBar items={trustBadges} />`, `<SectionWrapper><ServicesGrid services={services} variant="preview" /></SectionWrapper>`, `<SectionWrapper backgroundVariant="light"><WhyChooseUs /></SectionWrapper>`, `<StatsStrip stats={stats} />`, `<SectionWrapper><TestimonialsSection testimonials={testimonials} /></SectionWrapper>`, `<CtaSection headline="Ready to Improve Your Revenue Cycle?" cta={{label:"Contact Us Today",href:"/contact"}} />`
- [X] T040 [P] [US1] Create `src/components/PageHero/PageHero.tsx` — Server Component; props: headline (H1), subheadline (optional p), cta (optional), backgroundVariant (`'gradient'|'navy'|'light'`, default gradient); used on all inner pages (Services, About, FAQ, Contact); import styles from `PageHero.module.css`
- [X] T041 [P] [US1] Create `src/components/PageHero/PageHero.module.css` — navy/gradient background; H1 `var(--text-4xl)` white; subheadline `var(--text-lg)` white 0.85 opacity; min-height 280px; mobile: min-height 200px, smaller heading
- [X] T042 [US1] Create `src/app/services/page.tsx` — Services page; assembles: `<PageHero headline="Comprehensive Medical Billing Services" subheadline="End-to-end revenue cycle management tailored to your practice." />`, `<SectionWrapper><ServicesGrid services={services} variant="full" showViewAll={false} /></SectionWrapper>`, process steps section (4 inline steps: Onboarding → Coding → Submission → Reporting), `<StatsStrip stats={stats} backgroundVariant="light" />`, `<CtaSection headline="Book a Free Billing Audit" cta={{label:"Get Started",href:"/contact"}} />`

**Checkpoint**: `npm run dev` — homepage renders all 9 sections; `/services` shows all 8 service cards; both pages are responsive at 375px/768px/1440px; stats counter animates on scroll; CTA button on homepage navigates to `/contact`.

---

## Phase 4: User Story 2 — Visitor Submits Contact Inquiry (Priority: P2)

**Goal**: Fully functional Contact page with Web3Forms submission.

**Independent Test**: Navigate to `/contact`. Fill name, email, and message fields.
Submit form. Verify success state appears and form resets. Submit empty form —
verify HTML5 validation fires. Tab through all fields and submit button using
keyboard only — verify focus indicators are visible throughout.

### Implementation for User Story 2

- [X] T043 [US2] Create `src/components/ContactForm/ContactForm.tsx` — `'use client'`; `useState` for status (`'idle'|'sending'|'success'|'error'`); `handleSubmit` POSTs JSON to `https://api.web3forms.com/submit` with `access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY`, botcheck hidden field; fields: name (required, minLength 2), email (required, type email), phone (optional, type tel), practiceName (optional), specialty (optional `<select>` with 8 medical specialties), message (required, minLength 10, `<textarea>`); on success: `form.reset()` + show success p; on error: show error p with fallback email from `siteConfig.contactEmail`; `<button type="submit" disabled={status==='sending'}`; import styles from `ContactForm.module.css`
- [X] T044 [P] [US2] Create `src/components/ContactForm/ContactForm.module.css` — two-column grid for name+email on desktop (1-col mobile); full-width textarea (min-height 120px); field label above input pattern; input/textarea: border `1px solid var(--color-border)`, `border-radius:var(--radius-md)`, padding `var(--space-3) var(--space-4)`; focus: border-color teal + `box-shadow`; error border red; success/error message paragraphs with color tokens
- [X] T045 [US2] Create `src/app/contact/page.tsx` — Contact page; assembles: `<PageHero headline="Let's Talk About Your Practice" subheadline="We respond within 1 business day." />`, two-column layout: `<ContactForm />` (left, 60%) + contact detail block (right, 40%) with phone, email, address, hours, social links; `<CtaSection />` with "View Our Services" link at bottom

**Checkpoint**: `/contact` page loads; form submits successfully to Web3Forms (requires real key in `.env.local`); success/error states render; keyboard navigation works through all fields.

---

## Phase 5: User Story 3 — Job Applicant Submits CV (Priority: P3)

**Goal**: Careers section on Homepage with working CV file upload via Getform.io.

**Independent Test**: Scroll to the Careers section on `/`. Fill name, email,
position. Attach a PDF file ≤10 MB. Submit. Verify success message appears.
Try attaching a `.jpg` file — verify file input only accepts `.pdf,.doc,.docx`.
Try submitting with no file — verify required validation fires.

### Implementation for User Story 3

- [X] T046 [US3] Create `src/components/CareersForm/CareersForm.tsx` — `'use client'`; `useState` for status; `handleSubmit` uses `new FormData(form)` and POSTs to `https://getform.io/f/${process.env.NEXT_PUBLIC_GETFORM_ENDPOINT}` with `fetch`; do NOT manually set `Content-Type` header (let browser set multipart boundary); client-side file size validation: check `cv.files[0]?.size > 10*1024*1024` before submit and show inline error; fields: name (required), email (required, type email), phone (optional), position (required, text), coverNote (optional, `<textarea>` max 500 chars), cv (`<input type="file" name="cv" accept=".pdf,.doc,.docx" required`), `_gotcha` hidden input (must stay empty — honeypot); on success: `form.reset()` + success message; on error: error message + fallback email; import styles from `CareersForm.module.css`
- [X] T047 [P] [US3] Create `src/components/CareersForm/CareersForm.module.css` — same field pattern as ContactForm; file input styled with custom label button (visually styled, but underlying `<input type="file">` is accessible); file name display after selection; size error message in red; upload icon (Heroicon: `PaperClipIcon`) inline with file label
- [X] T048 [US3] Create `src/components/CareersSection/CareersSection.tsx` — `'use client'`; renders: H2 "Join Our Team", 4 culture bullet points (Remote-friendly, Mission-driven healthcare work, AAPC CEU support, Competitive compensation), `<CareersForm />`; import styles from `CareersSection.module.css`
- [X] T049 [P] [US3] Create `src/components/CareersSection/CareersSection.module.css` — light background `var(--color-surface-alt)`; two-column on desktop (culture left, form right), single column on mobile; culture bullets: green checkmark icon `var(--color-accent)`
- [X] T050 [US3] Update `src/app/page.tsx` — add `<SectionWrapper id="careers" backgroundVariant="light"><CareersSection /></SectionWrapper>` between CtaSection and end of page content; also add `#careers` anchor link in nav as "Careers" or surface via Footer link

**Checkpoint**: Careers section visible on homepage; CV form accepts PDF attachment; submission reaches Getform.io dashboard (requires real endpoint in `.env.local`); `.jpg` upload blocked by `accept` attribute; missing-file validation fires.

---

## Phase 6: User Story 4 — About Us and FAQ (Priority: P4)

**Goal**: About Us and FAQ pages fully functional with keyboard-accessible accordion.

**Independent Test**: Navigate to `/about` — verify mission statement, values grid,
and team section render. Navigate to `/faq` — click a question to expand the answer;
click again to collapse. Use keyboard: Tab to a question, Enter to expand, Tab to
next question — verify focus management is correct and `aria-expanded` toggles.

### Implementation for User Story 4

- [X] T051 [US4] Create `src/components/FAQAccordion/FAQAccordion.tsx` — `'use client'`; `useState` for `openId: string | null`; renders items grouped by category when `groupByCategory=true` (category heading + items) or flat list; each item: `<div>` wrapping `<button aria-expanded={isOpen} aria-controls={panelId} id={buttonId}>` with question text + chevron icon (rotates on expand); answer `<div role="region" id={panelId} aria-labelledby={buttonId} hidden={!isOpen}>`; `onKeyDown`: Enter/Space calls toggle (already handled by `<button>`), Escape closes; smooth CSS height transition via `max-height` trick; import styles from `FAQAccordion.module.css`; also generates and renders inline `<script type="application/ld+json">` with FAQPage JSON-LD schema when `groupByCategory=false` (full list)
- [X] T052 [P] [US4] Create `src/components/FAQAccordion/FAQAccordion.module.css` — `.item` border-bottom `1px solid var(--color-border)`; `.trigger` button full-width, text-align left, bg transparent, padding `var(--space-4) 0`, font `var(--text-base)` semibold; chevron icon: `transition: transform 0.2s`; `.trigger[aria-expanded="true"] .chevron {transform:rotate(180deg)}`; `.panel` `overflow:hidden; transition:max-height 0.3s ease`; category heading `var(--text-xl)` navy, margin-top `var(--space-8)`;
- [X] T053 [US4] Create `src/app/faq/page.tsx` — FAQ page; assembles: `<PageHero headline="Frequently Asked Questions" subheadline="Everything you need to know about working with SFA Solutions." />`, `<SectionWrapper><FAQAccordion items={faqItems} groupByCategory={true} /></SectionWrapper>`, `<CtaSection headline="Still Have Questions?" subtext="Our team is ready to help." cta={{label:"Contact Us",href:"/contact"}} />`; exports `metadata` with FAQPage schema hint
- [X] T054 [US4] Create `src/app/about/page.tsx` — About Us page; assembles: `<PageHero headline="Empowering Healthcare Providers Through Billing Excellence" />`, mission section (H2 "Our Mission" + 2-paragraph text + 4 core values grid: Accuracy/icon, Integrity/icon, Compliance/icon, Partnership/icon), `<SectionWrapper backgroundVariant="light">` team grid (maps `teamMembers` data to cards: photo placeholder `<div aria-label={member.imageAlt}` with initials + member.name H3 + member.title p + member.bio p), `<StatsStrip stats={stats} />`, certifications section (HIPAA badge, AAPC text badge, MGMA text badge with brief explanation for each), `<CtaSection headline="Partner With a Billing Team That Cares" cta={{label:"Get In Touch",href:"/contact"}} />`

**Checkpoint**: `/about` renders mission, values, team, stats, certifications. `/faq` accordion expands/collapses on click and keyboard. `aria-expanded` attribute toggles correctly (inspect in DevTools Accessibility panel).

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: SEO metadata, compliance pages, quality gate passes, final validation.

- [X] T055 [P] Add Next.js Metadata API `export const metadata: Metadata` to `src/app/page.tsx` — title:"SFA Solutions — Medical Billing Services | Maximize Revenue", description (≤160 chars), openGraph title+description+image:`/images/og/home.png`, canonical URL from `siteConfig.baseUrl`
- [X] T056 [P] Add `export const metadata: Metadata` to `src/app/services/page.tsx` — unique title "Medical Billing Services | SFA Solutions", description, og:image:`/images/og/services.png`
- [X] T057 [P] Add `export const metadata: Metadata` to `src/app/about/page.tsx` — unique title, description, og:image
- [X] T058 [P] Add `export const metadata: Metadata` to `src/app/faq/page.tsx` — unique title, description, og:image; add `<script type="application/ld+json">` LocalBusiness schema inline in page JSX
- [X] T059 [P] Add `export const metadata: Metadata` to `src/app/contact/page.tsx` — unique title, description; add `noIndex:false` to confirm contact page is indexable
- [X] T060 Create `src/app/privacy-policy/page.tsx` — Privacy Policy page (required for GDPR compliance — Getform.io stores CV files); content MUST include: data controller name (SFA Solutions), what data is collected (contact forms, career applications), which third-party processors handle data (Web3Forms for contact form delivery; Getform.io for CV file storage), data retention policy (career applications deleted after 6 months), user rights (erasure request via contactEmail), last updated date; export `metadata` with noIndex:false
- [X] T061 Update `src/components/Footer/Footer.tsx` — add "Privacy Policy" link to bottom bar pointing to `/privacy-policy/`; verify copyright year uses `new Date().getFullYear()`
- [X] T062 [P] Create `public/images/og/` directory; add 5 placeholder OG images at 1200×630px (can be simple colored PNG with text for initial deploy): `home.png`, `services.png`, `about.png`, `faq.png`, `contact.png`; add entries to `docs/asset-credits.md`
- [X] T063 Complete `docs/asset-credits.md` — verify all assets used (hero background, team photo placeholders, any stock images added during implementation) have entries with license and source URL; no rows may be blank
- [X] T064 Create `README.md` — sections: Project Overview, Prerequisites, Installation (`npm install`), Local Development (`npm run dev`), Build (`npm run build`), Preview Build (`npx serve out`), Deployment (GitHub Actions on push to `main`), Environment Variables (link to `.env.example`), Validation Checklist (W3C, Lighthouse, keyboard nav); see `specs/001-medical-billing-website/quickstart.md` for content
- [X] T065 Run `npm run build` and fix ALL TypeScript compilation errors and ESLint warnings in `out/` directory until build completes cleanly
- [X] T066 Run `npx serve out` and manually verify all 5 pages (`/`, `/services`, `/about`, `/faq`, `/contact`) at 375px, 768px, and 1440px viewport widths — confirm no horizontal overflow, all images load, all links work
- [X] T067 Run W3C HTML validator (`https://validator.w3.org`) on all 5 pages from local `out/` (upload files) — fix all errors until zero errors remain on every page
- [X] T068 Run W3C CSS validator on `out/_next/static/css/*.css` — fix all errors
- [X] T069 Run Lighthouse mobile audit (Chrome DevTools → Lighthouse → Mobile → Analyze page load) on all 5 pages — fix issues until Performance ≥80, Accessibility ≥90, Best Practices ≥90, SEO ≥80 on all pages
- [X] T070 Manual keyboard navigation audit on all 5 pages — Tab through every interactive element; confirm: focus indicators visible, hamburger menu opens/closes with Enter, FAQ accordion toggles with Enter/Space, forms submittable via keyboard, no keyboard traps except mobile nav overlay; fix any failures

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup)         → No deps — start immediately
Phase 2 (Foundational)  → Requires Phase 1 complete — BLOCKS all user stories
Phase 3 (US1 - P1 MVP)  → Requires Phase 2 complete
Phase 4 (US2 - P2)      → Requires Phase 2 complete (can parallel with US1)
Phase 5 (US3 - P3)      → Requires Phase 2 + Phase 3 (CareersSection goes on Homepage)
Phase 6 (US4 - P4)      → Requires Phase 2 complete (can parallel with US1/US2)
Phase 7 (Polish)        → Requires all user story phases complete
```

### User Story Dependencies

- **US1 (P1)**: Can start after Phase 2 — no dependency on other stories
- **US2 (P2)**: Can start after Phase 2 — no dependency on US1
- **US3 (P3)**: Depends on Phase 3 (US1) — CareersSection is embedded in `src/app/page.tsx`
- **US4 (P4)**: Can start after Phase 2 — no dependency on US1/US2

### Within Each User Story

- Data file exists (`src/data/*.ts`) before component that consumes it (Phase 1 ensures this)
- Leaf components before container components (e.g., `ServiceCard` before `ServicesGrid`)
- Components before page files (e.g., all US1 components before `app/page.tsx`)

### Parallel Opportunities

**Phase 1**: T003–T011 all [P] — run all 9 data/config file tasks in parallel after T001+T002
**Phase 2**: T014+T015 together; T016+T017 together; T018+T019 together; T020+T021 together — component + CSS pairs run together
**Phase 3 (US1)**: T023–T026 in parallel; T027–T030 in parallel; T031–T038 in parallel — all leaf components before container tasks T039 and T042
**Phase 4 (US2)**: T043+T044 together, then T045
**Phase 5 (US3)**: T046+T047 together, T048+T049 together, then T050
**Phase 6 (US4)**: T051+T052 together, then T053+T054 in parallel
**Phase 7**: T055–T059 in parallel (all metadata); T062+T063 in parallel

---

## Parallel Execution Examples

### Phase 1 — Data Files (after T001+T002)

```bash
# Run all simultaneously (different files, no deps):
Task: T003 — .env.example
Task: T004 — .gitignore
Task: T005 — src/lib/config.ts
Task: T006 — src/data/services.ts
Task: T007 — src/data/faq.ts
Task: T008 — src/data/team.ts
Task: T009 — src/data/testimonials.ts
Task: T010 — src/data/stats.ts
Task: T011 — docs/asset-credits.md
```

### Phase 3 — US1 Leaf Components (after Phase 2 complete)

```bash
# Run all simultaneously:
Task: T023 — HeroSection.tsx + T024 — HeroSection.module.css
Task: T025 — TrustBar.tsx + T026 — TrustBar.module.css
Task: T027 — ServiceCard.tsx + T028 — ServiceCard.module.css
Task: T031 — WhyChooseUs.tsx + T032 — WhyChooseUs.module.css
Task: T035 — TestimonialsSection.tsx + T036 — TestimonialsSection.module.css
Task: T037 — CtaSection.tsx + T038 — CtaSection.module.css
Task: T040 — PageHero.tsx + T041 — PageHero.module.css
# Then after those complete:
Task: T029 — ServicesGrid.tsx + T030 — ServicesGrid.module.css (depends on ServiceCard)
Task: T033 — StatsStrip.tsx + T034 — StatsStrip.module.css
# Then final assembly:
Task: T039 — src/app/page.tsx
Task: T042 — src/app/services/page.tsx
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1 (T023–T042)
4. **STOP AND VALIDATE**: `npm run build && npx serve out` → test homepage at all breakpoints
5. If MVP acceptable, push to `main` → GitHub Actions deploys → live preview

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. US1 (Homepage + Services) → **MVP deploy** — core business value
3. US2 (Contact Form) → Lead generation active → deploy
4. US3 (Careers CV Upload) → HR pipeline active → deploy
5. US4 (About + FAQ) → Full site complete → deploy
6. Polish → Lighthouse + W3C + keyboard audit → **Production-ready deploy**

### Parallel Team Strategy (if applicable)

After Phase 2 completes:
- Developer A: US1 (Homepage + Services)
- Developer B: US2 (Contact Form)
- Developer C: US4 (About + FAQ) — does not depend on US1

Then US3 after US1 (needs homepage page.tsx to exist).

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- Stop at each Checkpoint to validate before proceeding
- Commit after each phase or logical group (not after every single task)
- T060 (Privacy Policy page) is a legal requirement — do not skip before go-live
- Getform.io free tier: 5 MB file storage total — upgrade to Starter before launch
- Never commit `.env.local`; only `.env.example` with empty values goes to git
