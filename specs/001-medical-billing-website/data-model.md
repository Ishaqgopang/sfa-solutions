# Data Model: Medical Billing Website
**Branch**: `001-medical-billing-website` | **Date**: 2026-02-27

---

## Overview

This is a static marketing website with no server-side database. "Data model" here
means the TypeScript interfaces and content structures used across components,
pages, and configuration — not a relational schema.

---

## 1. Site Configuration

```typescript
// src/lib/config.ts  — single source of truth; no scattered constants

export interface SiteConfig {
  siteName: string;            // "SFA Solutions"
  tagline: string;             // "Maximize Revenue. Reduce Denials. Stay Compliant."
  baseUrl: string;             // "https://username.github.io/sfa-solutions"
  contactEmail: string;        // "info@sfasolutions.com"
  contactPhone: string;        // "+1 (800) 000-0000"
  address: string;             // "123 Main St, Suite 400, City, State 00000"
  businessHours: string;       // "Monday–Friday, 9 AM – 6 PM EST"
  socialLinks: {
    linkedin?: string;
    facebook?: string;
    twitter?: string;
  };
  formKeys: {
    web3formsKey: string;        // NEXT_PUBLIC_WEB3FORMS_KEY
    getformEndpoint: string;     // NEXT_PUBLIC_GETFORM_ENDPOINT
  };
}
```

---

## 2. Navigation

```typescript
// src/lib/nav.ts

export interface NavLink {
  label: string;        // "Services"
  href: string;         // "/services"
  isExternal?: boolean; // false (default)
  children?: NavLink[]; // dropdown items
}

// Concrete nav tree (used in Header and Footer components)
// Primary nav: Home | Services ▾ | About | Resources | Contact
// Services dropdown: 8 service page anchors or sub-routes
```

---

## 3. Page Metadata

```typescript
// Used in app/[page]/page.tsx — passed to next/head / Next.js metadata API

export interface PageMeta {
  slug: string;               // "services"
  title: string;              // "Medical Billing Services | SFA Solutions"
  description: string;        // ≤160 chars — unique per page
  ogImage: string;            // "/images/og/services.png"
  canonicalPath: string;      // "/services/"
  jsonLdSchema?: object;      // FAQPage, LocalBusiness, Service schemas
}
```

---

## 4. Service Card

```typescript
// src/data/services.ts

export interface ServiceCard {
  id: string;                  // "claims-submission"
  icon: string;                // Heroicon name or inline SVG path
  title: string;               // "Medical Claims Submission"
  shortDescription: string;    // ≤50 words — used on homepage preview card
  longDescription: string;     // Used on Services page expanded card
  bullets: string[];           // 3–5 "What's included" items
  specialties: string[];       // ["Primary Care", "Orthopedics", ...]
  ctaLabel: string;            // "Talk to a billing specialist"
  ctaHref: string;             // "/contact" (anchor or route)
}

// 8 instances required (see research.md R-05)
```

---

## 5. FAQ Item

```typescript
// src/data/faq.ts

export interface FAQItem {
  id: string;              // "faq-001"
  category: FAQCategory;   // "general" | "billing-process" | "pricing" | "security" | "getting-started"
  question: string;        // Full question text
  answer: string;          // HTML-safe answer (may include inline links)
  order: number;           // Sort order within category
}

export type FAQCategory =
  | 'general'
  | 'billing-process'
  | 'pricing'
  | 'security'
  | 'getting-started';

// Minimum 8 items required (FR-008)
// FAQ page renders accordion grouped by category
// JSON-LD FAQPage schema generated from this array
```

---

## 6. Team Member

```typescript
// src/data/team.ts — used on About page

export interface TeamMember {
  id: string;            // "member-001"
  name: string;          // "Jane Smith, CPC"
  title: string;         // "Director of Billing Operations"
  bio: string;           // ≤80 words
  imagePath: string;     // "/images/team/jane-smith.webp" or initials placeholder
  imageAlt: string;      // "Photo of Jane Smith, Director of Billing Operations"
  linkedin?: string;     // optional profile URL
}
```

---

## 7. Testimonial

```typescript
// src/data/testimonials.ts

export interface Testimonial {
  id: string;              // "testimonial-001"
  quote: string;           // 2–4 sentences
  authorName: string;      // "Dr. A. Johnson"
  practiceName: string;    // "Greenway Family Medicine"
  specialty: string;       // "Primary Care"
  starRating: 1 | 2 | 3 | 4 | 5;
  beforeMetric?: string;   // "Days AR: 62" (optional)
  afterMetric?: string;    // "Days AR: 28" (optional)
  avatarInitials?: string; // "AJ" — shown if no photo available
}
```

---

## 8. Stats (Counter Strip)

```typescript
// src/data/stats.ts

export interface StatItem {
  id: string;            // "stat-claims"
  value: number;         // 500000
  prefix?: string;       // "$" or ""
  suffix: string;        // "+" or "%" or "M+"
  label: string;         // "Claims Submitted Annually"
  icon: string;          // Heroicon name
}

// 4 items: Claims Processed, Collection Rate, Clients Served, Years Experience
```

---

## 9. Form Payloads

These are the shapes submitted to external form services; no local persistence.

```typescript
// Contact Form → Web3Forms
export interface ContactFormPayload {
  access_key: string;       // NEXT_PUBLIC_WEB3FORMS_KEY
  name: string;             // required
  email: string;            // required, email format
  phone?: string;           // optional
  practiceName?: string;    // optional
  specialty?: string;       // dropdown selection
  message: string;          // required, ≥10 chars
  subject: string;          // "New Contact Form Submission — SFA Solutions"
  botcheck?: boolean;       // honeypot — hidden field, must be false
}

// Career / CV Upload Form → Getform.io  (multipart/form-data)
export interface CareerFormPayload {
  name: string;             // required
  email: string;            // required, email format
  phone?: string;           // optional
  position: string;         // required — position of interest
  coverNote?: string;       // optional ≤500 chars
  cv: File;                 // required — .pdf, .doc, .docx; max 10 MB
  _gotcha?: '';             // Getform honeypot — hidden, must be empty string
}
```

---

## 10. Asset Credits Record

```typescript
// docs/asset-credits.md tracks all assets per Constitution Principle VI.
// This is the structure (not a TypeScript interface — a Markdown table):

// | Asset | Type | Source | License | Attribution Required | Committed Date |
// |-------|------|--------|---------|---------------------|----------------|
// | hero-bg.webp | Image | Unsplash (free) | Unsplash License | No | YYYY-MM-DD |
// | heroicons/*.svg | SVG icons | heroicons.com | MIT | No | YYYY-MM-DD |
// | Plus Jakarta Sans | Font | Google Fonts | SIL OFL 1.1 | No | YYYY-MM-DD |
// | Inter | Font | Google Fonts | SIL OFL 1.1 | No | YYYY-MM-DD |
```

---

## State Transitions

### Form Submission Flow

```
idle → [user fills form] → submitting → success | error
                                        ↓
                              form.reset() (on success)
                              fallback email displayed (on error)
```

### Accordion FAQ State

```
collapsed (default) → [click/Enter/Space] → expanded
expanded → [click/Enter/Space] → collapsed
```

### Mobile Navigation State

```
closed (default) → [hamburger click] → open
open → [nav link click | backdrop click | Escape] → closed
```
