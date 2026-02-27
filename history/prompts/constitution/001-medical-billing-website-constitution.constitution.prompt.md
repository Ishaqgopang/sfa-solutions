---
id: "001"
title: Medical Billing Website Constitution
stage: constitution
date: 2026-02-27
surface: agent
model: claude-sonnet-4-6
feature: none
branch: master
user: ishaq
command: /sp.constitution
labels: ["constitution","medical-billing","responsive-design","github-pages","sdd"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
  - history/prompts/constitution/001-medical-billing-website-constitution.constitution.prompt.md
tests:
  - W3C HTML/CSS validator (zero errors gate)
  - Lighthouse ≥80 Performance / ≥90 Accessibility / ≥90 Best Practices / ≥80 SEO
  - Manual keyboard navigation across all interactive elements
---

## Prompt

/sp.constitution

Project: Unified Responsive Multi-Page Website (Medical Billing)

Objective:
Design, build, and deploy a modern, attractive, and fully responsive multi-page website for a **medical billing business** using Spec-Kit Plus and Claude Code, and host it on GitHub Pages.

Core Principles:
- Accuracy through verified design and coding standards
- Clarity for business and end-user audiences, specifically medical billing
- Reproducibility (all implementation steps and assets traceable)
- Rigor in coding practices (maintainable, modular, and scalable code)
- Domain-specific relevance: medical billing workflows, services, and information must be clearly represented

Key Standards:
- Website must be responsive across desktop, tablet, and mobile
- Multi-page navigation must be intuitive and consistent
- Design must follow modern UI/UX principles (color, typography, layout)
- Content must reflect medical billing services accurately and professionally
- Code structure modular and clearly documented
- Deployment must work reliably on GitHub Pages
- All assets (images, icons, fonts) must be properly licensed

Documentation & Development Standards:
- Code and design decisions must be documented for reproducibility
- Use Spec-Kit Plus to structure development, planning, and validation
- Claude Code best practices applied for multi-file reasoning and edits
- Ensure accessibility standards (basic WCAG compliance)

Technical Constraints:
- Use HTML5, CSS3, JavaScript (or React/Next.js if preferred)
- Environment variables or config files for settings
- No hard-coded secrets or credentials
- Avoid third-party libraries without documentation or CDN fallback

Success Criteria:
- Website is visually appealing, responsive, and multi-page
- All pages functional with correct navigation
- Content accurately represents medical billing business
- Deployment on GitHub Pages succeeds
- Code is modular, clean, and reproducible
- Spec-Kit Plus structure fully drives implementation

## Response snapshot

Constitution v1.0.0 authored and written to `.specify/memory/constitution.md`.

Seven principles established:
  I.   Domain Accuracy — medical billing content MUST be verified and industry-standard
  II.  Responsive-First Design — mobile-first CSS, three breakpoints, no horizontal scroll
  III. Accessibility Compliance — WCAG 2.1 AA baseline, semantic HTML5, keyboard nav
  IV.  Modular Code Architecture — BEM/component CSS, single-responsibility JS, no HTML duplication
  V.   Reproducible Deployment — scripted GitHub Pages workflow, .env for secrets, documented README
  VI.  Asset Integrity — all assets logged in docs/asset-credits.md with license provenance
  VII. Spec-Driven Development — all features start in spec/plan/tasks artifacts; ADRs required

Technology stack locked to HTML5 + CSS3 + Vanilla JS (React/Next.js permitted via ADR).
Deployment target: GitHub Pages (static, no server runtime).
Pre-merge quality gates defined: W3C validation, Lighthouse scores, keyboard nav test.
Amendment procedure and versioning policy documented in Governance section.

Directories created: `history/prompts/constitution/`, `history/adr/`.

## Outcome

- ✅ Impact: Project constitution established from scratch; all 7 principles are declarative,
  testable, and free of vague language. Governance and amendment procedure in place.
- 🧪 Tests: Quality gates defined (W3C validator, Lighthouse ≥80/90/90/80, keyboard nav);
  no automated tests run at this stage.
- 📁 Files: .specify/memory/constitution.md (written, v1.0.0),
  history/prompts/constitution/001-medical-billing-website-constitution.constitution.prompt.md (this file)
- 🔁 Next prompts: /sp.specify <feature-name> to define the first feature spec;
  /sp.adr github-pages-static-hosting to document deployment decision;
  /sp.adr technology-stack-html-vs-react to document stack decision
- 🧠 Reflection: Constitution is comprehensive for a static medical billing website.
  Technology stack decision (HTML5+CSS3+JS vs React/Next.js) is the most significant
  remaining architectural ambiguity — surface for ADR during /sp.plan.

## Evaluation notes (flywheel)

- Failure modes observed: None — template placeholders fully resolved; no bracketed tokens remain.
- Graders run and results (PASS/FAIL): Placeholder check PASS; ISO date check PASS;
  Version format check PASS; Principle declarative language check PASS.
- Prompt variant (if applicable): Initial constitution prompt — no prior variant.
- Next experiment (smallest change to try): Add a "Performance Budget" principle if
  Lighthouse scores prove difficult to meet consistently during implementation.
