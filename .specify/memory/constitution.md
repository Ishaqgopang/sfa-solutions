<!--
SYNC IMPACT REPORT
==================
Version change: [TEMPLATE] → 1.0.0
Bump type: MINOR (initial constitution — all principles and sections added from scratch)

Modified principles:
  - [PRINCIPLE_1_NAME] → I. Domain Accuracy
  - [PRINCIPLE_2_NAME] → II. Responsive-First Design
  - [PRINCIPLE_3_NAME] → III. Accessibility Compliance
  - [PRINCIPLE_4_NAME] → IV. Modular Code Architecture
  - [PRINCIPLE_5_NAME] → V. Reproducible Deployment
  - [PRINCIPLE_6_NAME] → VI. Asset Integrity
  Added: VII. Spec-Driven Development

Added sections:
  - Technology Stack & Constraints
  - Development Workflow & Quality Gates
  - Governance

Removed sections:
  - None (template placeholders replaced)

Templates requiring updates:
  - ✅ .specify/templates/plan-template.md — Constitution Check section references
    these 7 principles by name; no structural changes required
  - ✅ .specify/templates/spec-template.md — Scope/requirements alignment confirmed;
    FR and SC patterns align with principle-driven acceptance criteria
  - ✅ .specify/templates/tasks-template.md — Task types (accessibility, deployment,
    asset audits) map to new principles; no template edits required
  - ✅ .specify/templates/phr-template.prompt.md — No agent-specific references
    to update; template is generic and compatible

Deferred items:
  - None — all placeholders resolved

Follow-up TODOs:
  - Run /sp.adr for "GitHub Pages static hosting" decision once plan.md is drafted
  - Run /sp.adr for "HTML5+CSS3+JS vs React/Next.js technology choice" once
    preferred stack is confirmed with user
-->

# SFA Solutions Constitution
<!-- Unified Responsive Multi-Page Website — Medical Billing Business -->

## Core Principles

### I. Domain Accuracy

All content, copy, service descriptions, and workflows presented on the website MUST
accurately reflect real-world medical billing practices and terminology. Content MUST NOT
be invented, approximated, or reused from unrelated industries.

- Every page section describing a service (e.g., claims submission, denial management,
  revenue cycle management) MUST be reviewed against the project's domain brief before
  shipping.
- Placeholder or lorem ipsum content MUST NOT appear in any deployed build.
- Medical billing terminology MUST follow industry-standard definitions (ICD, CPT, HCPCS,
  ERA/EOB, prior authorization, etc.).

**Rationale**: Inaccurate medical billing content erodes client trust and may carry
compliance risk. Accuracy is the primary non-negotiable for this domain.

### II. Responsive-First Design

Every page and component MUST render correctly and usably across three breakpoints:
desktop (≥1024 px), tablet (768–1023 px), and mobile (≤767 px).

- Layouts MUST be built mobile-first using CSS Flexbox or CSS Grid; fixed-width
  pixel layouts are prohibited.
- Navigation MUST adapt to each breakpoint (e.g., hamburger menu on mobile).
- Touch targets MUST be ≥44×44 px on mobile.
- No horizontal scroll MUST appear on any breakpoint.
- All images MUST use `max-width: 100%` and appropriate `srcset`/`sizes` where
  performance matters.

**Rationale**: Medical billing prospects and clients access websites on all device
types; a broken mobile experience directly costs conversions.

### III. Accessibility Compliance

The website MUST meet WCAG 2.1 Level AA as a baseline.

- All images MUST have descriptive `alt` text (decorative images use `alt=""`).
- Color contrast ratios MUST be ≥4.5:1 for normal text and ≥3:1 for large text.
- All interactive elements (links, buttons, forms) MUST be keyboard-navigable and
  have visible focus indicators.
- Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`,
  `<article>`) MUST be used correctly throughout.
- ARIA roles MUST only be used where native HTML semantics are insufficient.

**Rationale**: Accessibility is both a legal obligation and a quality signal for
professional healthcare-adjacent businesses.

### IV. Modular Code Architecture

HTML, CSS, and JavaScript MUST be organized into clearly separated, reusable modules.
No logic, presentation, or content concern MUST be mixed in the same file without
explicit justification.

- CSS MUST be structured using a consistent methodology (e.g., BEM or component-scoped
  classes); global utility classes are permitted for spacing and typography only.
- JavaScript MUST be written in small, single-responsibility functions; no script block
  MAY exceed 200 lines without being split into a module.
- Shared components (header, footer, nav) MUST be authored once and reused across pages;
  copy-paste duplication of structural HTML is prohibited.
- File naming MUST be consistent and descriptive (kebab-case for files, PascalCase for
  React components if applicable).

**Rationale**: Modular code reduces maintenance cost, enables parallel development, and
makes the codebase inspectable and auditable via Spec-Kit Plus traceability.

### V. Reproducible Deployment

Every build and deployment step MUST be scripted, documented, and reproducible by any
team member following the quickstart guide.

- GitHub Pages deployment MUST be driven by a documented workflow (manual `gh-pages`
  branch or GitHub Actions); ad-hoc manual FTP or drag-and-drop uploads are prohibited.
- All environment-specific configuration (base URL, analytics IDs, API keys) MUST be
  managed via environment variables or a config file; hard-coded values are prohibited.
- The `README.md` MUST include: local dev setup, build command, and deploy command —
  updated on every deployment method change.
- Secrets and tokens MUST NEVER be committed to the repository; use `.env` with a
  `.env.example` template.

**Rationale**: Reproducibility ensures the deployment can be handed off, audited, or
recovered without tribal knowledge.

### VI. Asset Integrity

All visual and typographic assets (images, icons, SVGs, fonts) included in the project
MUST be properly licensed for commercial use.

- Each asset source MUST be recorded in `docs/asset-credits.md` (license type, source
  URL, attribution if required).
- Copyrighted or watermarked stock images MUST NOT be used in any committed or deployed
  build.
- Fonts MUST be loaded from Google Fonts (no license concerns), self-hosted open-licensed
  fonts, or CDN-backed font services with documented ToS compliance.
- SVG icons MUST originate from an open-licensed library (e.g., Heroicons, Feather,
  Bootstrap Icons) or be custom-created.

**Rationale**: Using unlicensed assets in a commercial-context website exposes the
business to copyright claims; traceability prevents accidental violations.

### VII. Spec-Driven Development

All features, pages, and design decisions MUST originate from a Spec-Kit Plus artifact
(spec.md, plan.md, or tasks.md) before implementation begins.

- No page or component MAY be built without a corresponding feature spec entry or
  constitution-level mandate.
- Every significant architectural or technology decision MUST be captured in an ADR
  under `history/adr/` with user consent before the decision is finalized.
- PHRs MUST be created for every user prompt session; they are the audit trail for
  the project.
- The Red-Green-Refactor discipline applies: acceptance criteria MUST be defined and
  agreed before markup or code is written.

**Rationale**: Spec-Driven Development ensures traceability, prevents scope creep, and
makes the delivered product verifiable against stated intent.

## Technology Stack & Constraints

**Approved Stack**:
- **Markup**: HTML5 (semantic elements required; see Principle III)
- **Styling**: CSS3 (Flexbox + Grid; preprocessors such as Sass are permitted if
  documented in plan.md)
- **Scripting**: Vanilla JavaScript (ES2020+) as default; React/Next.js is permitted
  if explicitly selected during `/sp.plan` and documented in an ADR
- **Deployment target**: GitHub Pages (static hosting; no server-side runtime)
- **Version control**: Git on GitHub; feature branches per Spec-Kit Plus conventions

**Prohibited**:
- Hard-coded secrets or API tokens in any tracked file
- Third-party libraries without a documented CDN fallback or package lock entry
- CSS `!important` declarations except as last resort with inline comment justification
- `<table>` elements for layout (data tables only)

**Configuration**:
- Environment variables via `.env` (never committed); template in `.env.example`
- Site-wide settings (site name, base URL, contact info) MUST live in a single
  `config.js` or equivalent config file, not scattered across HTML files

## Development Workflow & Quality Gates

**Pre-merge checklist** (every PR or commit batch to `main`/`gh-pages`):

- [ ] All pages validate against W3C HTML validator (zero errors)
- [ ] CSS passes W3C CSS validator (zero errors)
- [ ] Lighthouse score: Performance ≥80, Accessibility ≥90, Best Practices ≥90,
      SEO ≥80 on mobile simulation
- [ ] Manual keyboard navigation test passes on all interactive elements
- [ ] No placeholder content (lorem ipsum, `TODO`, `[FILL]`) present in deployed files
- [ ] All new assets recorded in `docs/asset-credits.md`
- [ ] `README.md` reflects any changed build/deploy steps
- [ ] PHR created for the session producing these changes

**Branch strategy**:
- `main` — stable, deployable at all times
- `gh-pages` — built output (auto-generated; do not edit manually)
- Feature branches: `feature/<feature-name>` per Spec-Kit Plus spec slugs

**Review**: All changes to `main` MUST pass the pre-merge checklist before merge.
Solo contributors MUST self-review against the checklist; pair review is recommended
for structural HTML/CSS changes.

## Governance

This constitution is the authoritative source of project standards for the SFA Solutions
medical billing website. It supersedes any conflicting guidance in README, inline
comments, or verbal agreements.

**Amendment procedure**:
1. Propose change in a new branch with a draft edit to this file.
2. Document the rationale and version bump type (MAJOR/MINOR/PATCH) in the PR.
3. MAJOR changes (principle removals or redefinitions) require explicit user approval
   before merge.
4. MINOR and PATCH changes may be self-merged after checklist compliance.
5. `LAST_AMENDED_DATE` and `CONSTITUTION_VERSION` MUST be updated on every merge.

**Versioning policy**:
- MAJOR: Backward-incompatible governance changes (principle removed, scope redefined)
- MINOR: New principle or section added, material guidance expansion
- PATCH: Wording clarifications, typo fixes, non-semantic refinements

**Compliance review**:
- Constitution compliance MUST be verified at the start of each `/sp.plan` session
  (Constitution Check gate in plan-template.md).
- Any deviation from a principle MUST be logged in the Complexity Tracking table in
  the relevant plan.md with explicit justification.

**Version**: 1.0.0 | **Ratified**: 2026-02-27 | **Last Amended**: 2026-02-27
