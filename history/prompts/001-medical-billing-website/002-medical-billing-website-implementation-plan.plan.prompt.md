---
id: "002"
title: Medical Billing Website Implementation Plan
stage: plan
date: 2026-02-27
surface: agent
model: claude-sonnet-4-6
feature: 001-medical-billing-website
branch: 001-medical-billing-website
user: ishaq
command: /sp.plan
labels: ["plan","medical-billing","nextjs","github-pages","css-modules","responsive","accessibility"]
links:
  spec: specs/001-medical-billing-website/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-medical-billing-website/spec.md
  - specs/001-medical-billing-website/plan.md
  - specs/001-medical-billing-website/research.md
  - specs/001-medical-billing-website/data-model.md
  - specs/001-medical-billing-website/quickstart.md
  - specs/001-medical-billing-website/contracts/components.md
tests:
  - W3C HTML validator (zero errors — all 5 pages)
  - W3C CSS validator (zero errors)
  - Lighthouse mobile: Performance ≥80, Accessibility ≥90, Best Practices ≥90, SEO ≥80
  - Manual keyboard navigation on all interactive elements
  - Manual responsive testing at 375px/768px/1440px
---

## Prompt

/sp.plan

## Goal
Build and deploy a modern, responsive, multi-page medical billing website using Spec-Kit Plus
and Claude Code, hosted on GitHub Pages.

## Phase 0: Tooling & Setup
- Install Node.js (LTS)
- Verify installation with `node -v` and `npm -v`
- Initialize project using React, Next.js, or preferred frontend framework
- Navigate into project directory
- Start local dev server to confirm site renders correctly

## Phase 1: Architecture Sketch
- Modular folder structure: `pages`, `components`, `assets`
- Multi-page navigation with header/menu
- GitHub Pages deployment configuration
- Future integration with backend (for forms or HR data submission)

## Phase 2: Content Structure
- **Homepage**: Company overview, services, contact info, **Career section with HR form and CV upload button**
- Services: Detailed medical billing offerings
- About Us: Team, mission, and values
- FAQ / Resources: Billing guides, common questions
- Contact: Form and business contact information
- Modular components: Header, Footer, Cards, Forms, Buttons

## Phase 3: Design & UX
- Responsive design for desktop, tablet, and mobile
- Modern color palette and typography suitable for healthcare
- Intuitive navigation and clear CTAs
- Accessible layouts (basic WCAG compliance)
- Attractive imagery/icons for medical billing context
- Career section form: clearly labeled fields, file upload for CV, and submit button

## Phase 4: Development Approach
- Use Spec-Kit Plus to structure each page/component as tasks
- Claude Code to generate content, components, and page layouts
- Concurrent research for medical billing terminology and best practices
- Minimal hard-coded content; assets properly licensed

## Phase 5: Decisions Requiring Documentation
- Choice of frontend framework (React vs Next.js)
- CSS framework or custom styling (Tailwind, Bootstrap, or custom)
- Page hierarchy and navigation structure
- Asset management (images, fonts, icons)
- Form handling approach for CV upload (direct upload, email, or backend API)

## Phase 6: Quality Validation
- Local preview works correctly on multiple screen sizes
- All pages functional and navigation flows correctly
- Content reflects medical billing business accurately
- Career section form works and accepts CV uploads
- Code modular, clean, and reusable
- Spec-Kit Plus task structure followed completely

## Phase 7: Testing Strategy
- Manual responsiveness testing across devices
- Check all links and forms
- Test Career CV upload functionality
- Accessibility audit (color contrast, labels, ARIA)
- Code linting and syntax checks
- Preview GitHub Pages deployment locally

## Phase 8: Deployment Readiness
- GitHub repository initialized and linked
- GitHub Pages configured for deployment
- Build tested using `npm run build` or framework-specific build command
- Final site ready for live launch

## Response snapshot

Created feature branch `001-medical-billing-website`. Ran 4 parallel Phase 0 research
agents (Next.js/GH Pages deployment, CSS framework, form handling, UI/UX design).
Wrote 6 planning artifacts:

**Decisions made**:
- **Framework**: Next.js 15 App Router with `output: 'export'` (static export for GH Pages)
- **CSS**: CSS Modules + CSS Custom Properties (design token layer; zero tooling overhead)
- **Deployment**: GitHub Actions → `actions/deploy-pages` (scripted, reproducible)
- **Contact form**: Web3Forms (free, 250/mo, no data storage, AJAX-friendly)
- **CV upload form**: Getform.io (file upload support, Starter ~$10/mo)
- **Colors**: Navy `#1B3A6B` / Teal `#0D7E8A` / Accent Green `#2DAA6F` (all WCAG AA)
- **Fonts**: Plus Jakarta Sans (headings) + Inter (body) via `next/font/google`
- **Icons**: Heroicons (MIT, inline SVG)
- **Pages**: Home, Services, About Us, FAQ, Contact + Careers embedded on Homepage
- **Services**: 8 standard medical billing lines (Claims, Denial Mgmt, RCM, Coding,
  Credentialing, AR Follow-Up, Reporting, Patient Billing)

**Artifacts created**:
- `specs/001-medical-billing-website/spec.md` — 4 user stories, 13 FRs, 8 SCs
- `specs/001-medical-billing-website/plan.md` — full implementation plan
- `specs/001-medical-billing-website/research.md` — 6 research decisions
- `specs/001-medical-billing-website/data-model.md` — 10 TypeScript interfaces
- `specs/001-medical-billing-website/quickstart.md` — local dev + deploy guide
- `specs/001-medical-billing-website/contracts/components.md` — 16 component contracts
- Agent context updated via `update-agent-context.sh claude`

## Outcome

- ✅ Impact: Complete implementation plan produced. All NEEDS CLARIFICATION items
  resolved. All 7 constitution principles checked — zero violations. Branch created,
  all 6 Phase 0/1 artifacts written. Ready for /sp.tasks.
- 🧪 Tests: Quality gates defined (W3C, Lighthouse, manual keyboard/responsive);
  no code written yet — tests will be defined in tasks.md.
- 📁 Files: spec.md, plan.md, research.md, data-model.md, quickstart.md,
  contracts/components.md (6 new files), CLAUDE.md (updated by agent context script)
- 🔁 Next prompts: /sp.tasks (generate tasks.md from plan); /sp.adr for 4 pending
  decisions; /sp.implement once tasks.md is approved
- 🧠 Reflection: The biggest risk is Getform.io's free tier (5 MB file storage) being
  exhausted quickly if CV upload gets real traffic. Plan for Starter tier upgrade as
  first go-live action. Privacy Policy page is mandatory before launch due to Getform
  data retention obligations.

## Evaluation notes (flywheel)

- Failure modes observed: None — all research agents completed successfully; all
  NEEDS CLARIFICATION items resolved; constitution check passed all 7 gates.
- Graders run and results (PASS/FAIL): Constitution gate check PASS (all 7 principles);
  placeholder resolution PASS (no bracketed tokens in plan.md); date format PASS.
- Prompt variant (if applicable): Initial /sp.plan prompt with detailed phase structure.
- Next experiment (smallest change to try): Add a Privacy Policy page requirement to
  the spec.md as FR-014 before tasks.md generation — it was surfaced in research but
  not formally captured in the spec yet.
