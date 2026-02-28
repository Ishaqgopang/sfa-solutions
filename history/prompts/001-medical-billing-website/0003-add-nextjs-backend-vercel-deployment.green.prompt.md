---
id: 0003
title: Add Next.js Backend (Vercel Deployment)
stage: green
date: 2026-02-28
surface: agent
model: claude-sonnet-4-6
feature: 001-medical-billing-website
branch: 001-medical-billing-website
user: ishaq
command: Implement the following plan — Add Next.js Backend (Vercel Deployment)
labels: ["backend","api","prisma","auth","vercel","admin","resend","blob"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - next.config.js (modified — removed output:'export', basePath, assetPrefix, images.unoptimized)
  - .env.example (modified — added DATABASE_URL, RESEND_API_KEY, BLOB_READ_WRITE_TOKEN, AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD_HASH, NEXT_PUBLIC_BASE_URL)
  - .github/workflows/deploy.yml (modified — replaced GitHub Pages deploy with Vercel deploy action)
  - package.json (modified — added 7 dependencies, updated deploy script)
  - prisma/schema.prisma (created — ContactSubmission + JobApplication models)
  - auth.ts (created — NextAuth v5 credentials provider with bcryptjs)
  - auth.config.ts (created — edge-compatible auth config for middleware)
  - src/middleware.ts (created — protects /admin/* routes, redirects unauthenticated)
  - src/lib/prisma.ts (created — singleton Prisma client)
  - src/lib/resend.ts (created — lazy Resend client getter)
  - src/lib/validations.ts (created — Zod schemas: contactSchema, careersSchema)
  - src/app/api/contact/route.ts (created — POST validate→DB→email)
  - src/app/api/careers/route.ts (created — POST validate→Blob→DB→email)
  - src/app/api/admin/submissions/route.ts (created — GET protected contact list)
  - src/app/api/admin/applications/route.ts (created — GET protected applications list)
  - src/app/admin/layout.tsx (created — auth guard + nav)
  - src/app/admin/layout.module.css (created)
  - src/app/admin/page.tsx (created — redirect to /admin/submissions)
  - src/app/admin/login/page.tsx (created — login form with server action)
  - src/app/admin/login/login.module.css (created)
  - src/app/admin/submissions/page.tsx (created — table of contact inquiries)
  - src/app/admin/submissions/submissions.module.css (created)
  - src/app/admin/applications/page.tsx (created — table of job applications + CV download)
  - src/app/admin/applications/applications.module.css (created)
  - src/components/ContactForm/ContactForm.tsx (modified — POST to /api/contact)
  - src/components/CareersForm/CareersForm.tsx (modified — POST to /api/careers)
tests:
  - npm run build — PASS (22 routes, zero TypeScript/ESLint errors)
---

## Prompt

Implement the following plan:

# Plan: Add Next.js Backend (Vercel Deployment)

Remove the static-export constraint so Next.js runs as a full Node.js server on Vercel.
Add API Route Handlers for contact form and CV upload.
Add Prisma + Neon PostgreSQL for persisting submissions and applications.
Add Resend for email notifications.
Add Vercel Blob for CV file storage.
Add NextAuth.js v5 (Auth.js) with a credentials provider for the admin area.
Build /admin pages to view submissions and download CVs.

Tech stack additions: prisma, @prisma/client, @vercel/blob, resend, next-auth@beta, @auth/prisma-adapter, zod, bcryptjs, @types/bcryptjs

## Response snapshot

Implemented the full backend plan in execution order:

1. **Packages installed** — prisma@5, @prisma/client@5, @vercel/blob, resend, next-auth@beta, @auth/prisma-adapter, zod, bcryptjs, @types/bcryptjs. Downgraded Prisma to v5 from the auto-installed v7 because v7 removed the `url` property from schema.prisma datasource blocks (breaking change).

2. **next.config.js** — Removed `output:'export'`, `basePath`, `assetPrefix`, `images.unoptimized`. Site now runs as a full Next.js Node.js server.

3. **.env.example** — Added all new env var templates with generation instructions.

4. **prisma/schema.prisma** — Two models: `ContactSubmission` (id, createdAt, name, email, phone, practiceName, specialty, message, status) and `JobApplication` (id, createdAt, name, email, phone, position, coverNote, cvUrl, cvFilename, status).

5. **Auth split** — Created `auth.config.ts` (edge-compatible, no bcryptjs) + `auth.ts` (full Node.js credentials with bcryptjs). `src/middleware.ts` imports from `auth.config.ts` to avoid Edge Runtime bcryptjs warnings.

6. **Lib files** — `src/lib/prisma.ts` (singleton), `src/lib/resend.ts` (lazy getter — avoids "Missing API key" build-time throw), `src/lib/validations.ts` (Zod schemas).

7. **API routes** — `/api/contact` (JSON), `/api/careers` (FormData + Blob upload), `/api/admin/submissions` (auth-protected GET), `/api/admin/applications` (auth-protected GET).

8. **Forms updated** — ContactForm → `/api/contact`, CareersForm → `/api/careers`.

9. **Admin dashboard** — Login page (server action), Submissions table, Applications table with download links, shared layout with nav + sign-out.

10. **GitHub Actions** — Replaced GitHub Pages workflow with `amondnet/vercel-action@v25`.

11. **Build result** — `npm run build` PASS: 22 routes, 0 TypeScript errors. Admin routes are dynamic (ƒ), public pages remain static (○).

**Key fix**: Resend v6 throws in constructor if no API key — made it a lazy getter (`getResend()`) so it doesn't throw at module evaluation during build.

## Outcome

- ✅ Impact: Full-stack Next.js backend added; site now deployable to Vercel with DB, email, file upload, and admin auth
- 🧪 Tests: npm run build — PASS (22 routes, zero TypeScript/ESLint errors)
- 📁 Files: 26 files created/modified
- 🔁 Next prompts: Set RESEND_API_KEY + DATABASE_URL in .env.local → run npx prisma db push → test forms → navigate /admin/login → push to main for Vercel deploy
- 🧠 Reflection: Auth.js v5 middleware requires splitting config from providers to avoid shipping bcryptjs to Edge; Resend v6 constructor throws eagerly — lazy getter pattern solves both issues cleanly

## Evaluation notes (flywheel)

- Failure modes observed: (1) Prisma v7 broke url-in-schema — downgraded to v5; (2) Resend constructor throws at build time — lazy getter fix; (3) bcryptjs in middleware Edge Runtime — auth config split
- Graders run and results (PASS/FAIL): npm run build — PASS
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): Add npx prisma db push to CI workflow once DATABASE_URL is set
