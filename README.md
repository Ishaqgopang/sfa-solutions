# SFA Solutions — Medical Billing Website

A modern, responsive, multi-page website for **SFA Solutions**, a medical billing company. Built with Next.js 15 App Router and deployed to GitHub Pages via GitHub Actions.

## Tech Stack

- **Framework**: Next.js 15 (App Router, static export)
- **Language**: TypeScript 5.x
- **Styling**: CSS Modules + CSS Custom Properties
- **Fonts**: Plus Jakarta Sans + Inter (self-hosted via `next/font/google`)
- **Icons**: Heroicons (MIT, inline SVG)
- **Forms**: Web3Forms (contact) · Getform.io (CV upload)
- **Deploy**: GitHub Actions → GitHub Pages

## Prerequisites

- Node.js 20 LTS or later
- npm 10+

## Installation

```bash
npm install
```

## Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Web3Forms access key for contact form |
| `NEXT_PUBLIC_GETFORM_ENDPOINT` | Getform.io endpoint ID for CV upload |
| `NEXT_PUBLIC_BASE_URL` | Base URL of deployed site (for OG metadata) |

Forms will not work without real keys in `.env.local`. Get yours at:
- [web3forms.com](https://web3forms.com) — free, 250 submissions/month
- [getform.io](https://getform.io) — free tier for file upload

## Build

```bash
npm run build
```

Outputs a static export to `out/`.

## Preview Build Locally

```bash
npx serve out
```

Or preview with `basePath` simulation:

```bash
NODE_ENV=production npx serve out -p 3000
```

## Deployment

Pushes to the `main` branch automatically trigger the GitHub Actions workflow at `.github/workflows/deploy.yml`, which:

1. Runs `npm ci`
2. Runs `npm run build` (generates `out/`)
3. Uploads `out/` as a GitHub Pages artifact
4. Deploys to GitHub Pages

**Manual trigger**: Go to Actions tab → Deploy to GitHub Pages → Run workflow.

**GitHub Pages setup** (one-time):
1. Go to Settings → Pages
2. Set Source: **GitHub Actions**

## Pages

| Page | Route | Description |
|---|---|---|
| Homepage | `/` | Hero, services preview, testimonials, careers |
| Services | `/services` | All 8 billing services + process steps |
| About | `/about` | Mission, team, stats, certifications |
| FAQ | `/faq` | Accordion FAQ grouped by category |
| Contact | `/contact` | Contact form + contact details |
| Privacy Policy | `/privacy-policy` | GDPR-compliant privacy policy |

## Validation Checklist

Before going live, verify:

- [ ] `npm run build` completes with zero TypeScript/ESLint errors
- [ ] All 5 pages load at 375px, 768px, and 1440px
- [ ] No horizontal overflow at any breakpoint
- [ ] Contact form submits successfully (requires `.env.local` key)
- [ ] CV upload form accepts PDF and blocks JPG
- [ ] FAQ accordion opens/closes on click and keyboard
- [ ] All navigation links work correctly
- [ ] Footer privacy policy link goes to `/privacy-policy`
- [ ] [W3C HTML Validator](https://validator.w3.org) — zero errors on all pages
- [ ] Lighthouse scores: Performance ≥80, Accessibility ≥90, Best Practices ≥90, SEO ≥80
- [ ] Keyboard navigation works on all pages (Tab, Enter, Escape)
- [ ] `aria-expanded` toggles correctly on FAQ accordion

## Project Structure

```
src/
  app/                  # Next.js App Router pages
    page.tsx            # Homepage
    services/page.tsx   # Services page
    about/page.tsx      # About Us page
    faq/page.tsx        # FAQ page
    contact/page.tsx    # Contact page
    privacy-policy/     # Privacy Policy page
    globals.css         # Design tokens + base reset
    layout.tsx          # Root layout (Header + Footer)
  components/           # Reusable UI components
  data/                 # Static content (services, FAQ, team, etc.)
  lib/                  # Site configuration
specs/                  # Specification documents (SDD)
.github/workflows/      # CI/CD pipeline
docs/                   # Asset credits and documentation
```

See `specs/001-medical-billing-website/quickstart.md` for detailed onboarding and integration notes.

## License

Proprietary — © 2026 SFA Solutions. All rights reserved.
