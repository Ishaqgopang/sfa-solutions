# Component Contracts: Medical Billing Website
**Branch**: `001-medical-billing-website` | **Date**: 2026-02-27

This document defines the public interface (props) for every shared component.
All components are React Client or Server Components in `src/components/`.

---

## Shared / Layout Components

### `Header`
**File**: `src/components/Header/Header.tsx`
**Type**: Client Component (`'use client'` — hamburger state)

```typescript
// No props — reads from site config and nav data internally.
// Manages mobile menu open/close state.
// Renders: logo, nav links, mobile hamburger, primary CTA button.
```

**Behaviour**:
- Sticky (`position: sticky; top: 0`) with shadow on scroll
- Hamburger menu visible at ≤767px; full nav visible at ≥768px
- Keyboard: Escape closes mobile menu; focus trap when open

---

### `Footer`
**File**: `src/components/Footer/Footer.tsx`
**Type**: Server Component

```typescript
// No props — reads from site config and nav data.
// Renders: logo, two-column nav, contact details, HIPAA badge, copyright.
```

---

### `PageHero`
**File**: `src/components/PageHero/PageHero.tsx`
**Type**: Server Component

```typescript
interface PageHeroProps {
  headline: string;          // Required — H1 text
  subheadline?: string;      // Optional — supporting paragraph
  cta?: {
    label: string;
    href: string;
    variant?: 'primary' | 'outline'; // default: 'primary'
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  backgroundVariant?: 'gradient' | 'navy' | 'light'; // default: 'gradient'
}
```

---

## Homepage-Specific Components

### `HeroSection`
**File**: `src/components/HeroSection/HeroSection.tsx`
**Type**: Client Component (scroll animation)

```typescript
interface HeroSectionProps {
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string; };
  secondaryCta: { label: string; href: string; };
  imageSrc?: string;         // Optional hero image (next/image, unoptimized)
  imageAlt?: string;
}
```

---

### `TrustBar`
**File**: `src/components/TrustBar/TrustBar.tsx`
**Type**: Server Component

```typescript
interface TrustBarProps {
  items: Array<{
    src: string;             // Image/SVG path
    alt: string;             // Non-empty alt for certification badges
    href?: string;           // Optional external link
  }>;
}
```

---

### `ServicesGrid`
**File**: `src/components/ServicesGrid/ServicesGrid.tsx`
**Type**: Server Component

```typescript
interface ServicesGridProps {
  services: ServiceCard[];   // From src/data/services.ts
  variant?: 'preview' | 'full'; // preview: 4 cards; full: all 8
  showViewAll?: boolean;     // default: true in preview variant
}
```

---

### `WhyChooseUs`
**File**: `src/components/WhyChooseUs/WhyChooseUs.tsx`
**Type**: Server Component

```typescript
interface Pillar {
  icon: string;              // Heroicon name
  title: string;
  description: string;       // ≤30 words
}

interface WhyChooseUsProps {
  headline: string;
  pillars: Pillar[];         // 3 items
}
```

---

### `StatsStrip`
**File**: `src/components/StatsStrip/StatsStrip.tsx`
**Type**: Client Component (Intersection Observer for counter animation)

```typescript
interface StatsStripProps {
  stats: StatItem[];         // From src/data/stats.ts — 4 items
  backgroundVariant?: 'light' | 'navy'; // default: 'light'
}
```

**Accessibility**: Animated counters MUST respect `prefers-reduced-motion`
(show final value immediately if `reduce` is set).

---

### `TestimonialsSection`
**File**: `src/components/TestimonialsSection/TestimonialsSection.tsx`
**Type**: Server Component (static cards, no carousel JS needed for initial build)

```typescript
interface TestimonialsSectionProps {
  testimonials: Testimonial[];  // 2–3 items
  headline?: string;
}
```

---

### `CtaSection`
**File**: `src/components/CtaSection/CtaSection.tsx`
**Type**: Server Component

```typescript
interface CtaSectionProps {
  headline: string;
  subtext?: string;
  cta: { label: string; href: string; };
  backgroundVariant?: 'navy' | 'gradient'; // default: 'navy'
}
```

---

### `CareersSection`
**File**: `src/components/CareersSection/CareersSection.tsx`
**Type**: Client Component (contains CareersForm)

```typescript
// No props — renders section headline, culture bullets, and CareersForm.
```

---

## Form Components

### `ContactForm`
**File**: `src/components/ContactForm/ContactForm.tsx`
**Type**: Client Component (`'use client'`)

```typescript
// No props — reads NEXT_PUBLIC_WEB3FORMS_KEY from env at build time.
// Internal state: status ('idle' | 'sending' | 'success' | 'error')
// Renders: name, email, phone (opt), practiceName (opt), specialty (dropdown, opt),
//          message, honeypot (hidden), submit button, status message
// On success: form.reset(); show success confirmation
// On error: show fallback email address
```

**Validation rules**:
- `name`: required, ≥2 chars
- `email`: required, valid email format
- `message`: required, ≥10 chars
- All other fields: optional

---

### `CareersForm`
**File**: `src/components/CareersForm/CareersForm.tsx`
**Type**: Client Component (`'use client'`)

```typescript
// No props — reads NEXT_PUBLIC_GETFORM_ENDPOINT from env at build time.
// Uses FormData (multipart/form-data) for file upload via fetch.
// Internal state: status ('idle' | 'sending' | 'success' | 'error')
// Renders: name, email, phone (opt), position (text), coverNote (opt textarea),
//          cv file input (accept=".pdf,.doc,.docx", required, ≤10 MB),
//          gotcha honeypot (hidden), submit button, status message
```

**Validation rules**:
- `name`: required
- `email`: required, valid email format
- `position`: required
- `cv`: required, `.pdf|.doc|.docx` only, max 10 MB (client-side check)

---

## Reusable UI Components

### `Button`
**File**: `src/components/Button/Button.tsx`

```typescript
interface ButtonProps {
  label: string;
  href?: string;              // If present, renders <a>; otherwise <button>
  onClick?: () => void;       // Only if rendered as <button>
  variant?: 'primary' | 'secondary' | 'outline' | 'accent'; // default: 'primary'
  size?: 'sm' | 'md' | 'lg'; // default: 'md'
  disabled?: boolean;         // default: false
  type?: 'button' | 'submit' | 'reset'; // default: 'button'
  fullWidth?: boolean;        // default: false
  className?: string;         // BEM modifier or additional module class
}
```

**Accessibility**: Min 44×44px touch target enforced in CSS.
Focus indicator via global `:focus-visible` in `globals.css`.

---

### `ServiceCard`
**File**: `src/components/ServiceCard/ServiceCard.tsx`

```typescript
interface ServiceCardProps {
  service: ServiceCard;        // From data-model.md
  variant?: 'preview' | 'full'; // preview: short description; full: long + bullets
}
```

---

### `FAQAccordion`
**File**: `src/components/FAQAccordion/FAQAccordion.tsx`
**Type**: Client Component (open/close state)

```typescript
interface FAQAccordionProps {
  items: FAQItem[];
  groupByCategory?: boolean;  // default: true on FAQ page
}
```

**Accessibility**:
- `<button>` element with `aria-expanded` and `aria-controls`
- `<div role="region" id="..." aria-labelledby="...">` for answer panel
- Enter/Space toggles; Tab navigates between questions

---

### `SectionWrapper`
**File**: `src/components/SectionWrapper/SectionWrapper.tsx`
**Type**: Server Component

```typescript
interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;                 // Anchor ID for in-page navigation
  className?: string;          // Additional CSS Module class
  backgroundVariant?: 'white' | 'light' | 'navy'; // default: 'white'
  paddingVariant?: 'normal' | 'compact' | 'none'; // default: 'normal'
  maxWidth?: 'content' | 'text' | 'full';  // default: 'content'
}
```

---

## Page-Level Contracts

| Page | Route | File | Key Components Used |
|------|-------|------|---------------------|
| Homepage | `/` | `app/page.tsx` | HeroSection, TrustBar, ServicesGrid (preview), WhyChooseUs, StatsStrip, TestimonialsSection, CtaSection, CareersSection |
| Services | `/services` | `app/services/page.tsx` | PageHero, ServicesGrid (full), StatsStrip |
| About Us | `/about` | `app/about/page.tsx` | PageHero, TeamSection, StatsStrip |
| FAQ | `/faq` | `app/faq/page.tsx` | PageHero, FAQAccordion |
| Contact | `/contact` | `app/contact/page.tsx` | PageHero, ContactForm |

> Note: Careers is a section on the Homepage, not a standalone page.
> A standalone `/careers` page can be added in a future feature if needed.
