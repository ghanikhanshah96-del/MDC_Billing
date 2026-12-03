# Medvanta Healthcare Solutions website

Marketing website for **Medvanta Healthcare Solutions** (medvantabilling.com), a US-focused revenue cycle management (RCM) company. It is built from *Website Requirements and Development Brief v0.1*.

> **Status: draft build.** Several business facts are still open (Brief §10). See [docs/OWNER_CONFIRMATION.md](docs/OWNER_CONFIRMATION.md) before launch.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components), React 19, TypeScript |
| Styling | Tailwind CSS v4. Design tokens are in `src/app/globals.css` |
| Fonts | Manrope (headings) and Inter (body), both SIL Open Font License, self-hosted via `next/font` |
| Icons | Lucide (ISC licence) |
| Validation | Zod. One schema is shared by the form and the API |
| Logo | Original SVG symbol and wordmark in `src/components/brand/Logo.tsx` |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
```

Copy `.env.example` to `.env.local` and fill in the values for your environment.

## Folder structure

```
src/
  app/                    Routes (one folder per page)
    page.tsx              Home
    services/             Services overview + [slug] detail pages
    who-we-serve/         Audience segments
    how-we-work/          Engagement process
    about/  faq/  contact/  privacy/  terms/
    api/enquiry/route.ts  Contact-form endpoint
    sitemap.ts robots.ts icon.svg not-found.tsx
  components/
    brand/                Logo (symbol + wordmark)
    layout/               Header (desktop + mobile nav), Footer
    sections/             Page-level blocks (PageHero, CtaBand, ServiceCard, diagram)
    forms/                EnquiryForm
    ui/                   Primitives (Button, Section, Accordion, Breadcrumbs, OwnerNote)
  content/                ALL editable site copy and facts (see below)
  lib/                    Helpers (icons, SEO, enquiry schema and delivery)
docs/                     Research log, owner-confirmation list
```

## Editing content (no layout code needed)

Content lives in typed files under `src/content/`. Edit the text, save, and redeploy.

| File | What it controls |
| --- | --- |
| `site.ts` | Company name, legal name, contact details (email/phone/address/hours). **Empty (`null`) values are hidden.** |
| `services.ts` | Every service: title, summary, inclusions, FAQs. Set `published: false` to hide a service everywhere: menus, cards, sitemap and form. |
| `audiences.ts` | "Who we serve" segments and contact-form organization types |
| `process.ts` | Engagement steps, revenue-cycle stages, working principles |
| `faqs.ts` | General FAQ groups |
| `navigation.ts` | Header and footer menus |

To add a service, copy an existing entry in `services.ts`, give it a new `slug`, and choose an icon name from `src/lib/icons.ts`. Its page at `/services/<slug>` is generated automatically.

If the owner later wants browser-based editing, these files map directly onto a headless CMS such as Sanity, Contentful or Payload. That choice is still open (Brief §10).

## Owner-confirmation notes

`<OwnerNote>` blocks mark places that need owner input, such as testimonials, company story and contact details. They appear **only** when `NEXT_PUBLIC_SHOW_OWNER_NOTES=true`. `.env.development` sets this, so they show in `npm run dev` and never on the production site.

## Enquiries (contact form)

1. The form validates input in the browser, then posts JSON to `/api/enquiry`.
2. The API checks it again with the same schema, plus a honeypot and a per-IP rate limit.
3. Valid enquiries are **emailed to info@medvantabilling.com via SMTP** (`src/lib/enquiry-delivery.ts`, email layout in `src/lib/enquiry-email.ts`). Reply-To is set to the enquirer. Setup steps: **[docs/EMAIL_SETUP.md](docs/EMAIL_SETUP.md)**.
4. Optionally, they are also posted to `ENQUIRY_WEBHOOK_URL` (CRM, Zapier, etc.).
5. In development with nothing configured, enquiries are printed to the server log. In production with nothing configured, the form shows "temporarily unavailable" instead of silently discarding enquiries.

All credentials are server-side environment variables. They are never exposed to the browser or committed.

## Deployment

Any Node.js host that supports Next.js 16 will work, for example Vercel, Netlify, AWS Amplify or a Node server running `npm start`. Set the following environment variables in the host:

- `NEXT_PUBLIC_SITE_URL=https://medvantabilling.com`
- SMTP variables for the contact form (see `docs/EMAIL_SETUP.md`)
- Optional: `ENQUIRY_WEBHOOK_URL` (and `ENQUIRY_WEBHOOK_SECRET`)
- Leave `NEXT_PUBLIC_SHOW_OWNER_NOTES` unset

**Backups:** the whole site, including content, is in this Git repository. Push it to a private remote such as GitHub and that remote is the backup. Enquiries are stored wherever the webhook sends them.

## Quality checklist (before handover)

- [ ] `npm run lint` and `npm run build` pass
- [ ] Every page checked at 375px, 768px and 1280px+
- [ ] Keyboard-only navigation works: skip link, menus, accordions, form
- [ ] Test enquiry received at the production destination
- [ ] Lighthouse: performance, accessibility, best practices, SEO
- [ ] All items in `docs/OWNER_CONFIRMATION.md` resolved
