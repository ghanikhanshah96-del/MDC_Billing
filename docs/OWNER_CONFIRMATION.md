# Owner confirmation items

Brief v0.1 §7 and §10 say these items must be confirmed by the owner. They must not be guessed. Until they are confirmed, the site **leaves them out**. None of them appears as invented copy.

| # | Item | Current state in the build | Where to change it |
| --- | --- | --- | --- |
| 1 | **Launch service scope:** which of the 7 proposed services are delivered now | All 7 are published as draft | `src/content/services.ts` → `published` |
| 2 | **Pricing approach** | No prices shown. The FAQ says pricing is scoped after a conversation. | `src/content/faqs.ts` |
| 3 | **Legal entity name** | Footer shows "Medvanta Healthcare Solutions" | `src/content/site.ts` → `legalName` |
| 4 | **Address, hours** | Phone (+1 (929) 340-7944) and email (info@medvantabilling.com) supplied and live; address and hours hidden |  `src/content/site.ts` → `contact` |
| 5 | **Enquiry destination** | Email to info@medvantabilling.com via SMTP is built in; SMTP credentials still to be added in Vercel | Vercel env vars (see `docs/EMAIL_SETUP.md`) |
| 6 | **Follow-up process / response time** | Says "we will get in touch" with no time promise | `src/app/contact/page.tsx`, `EnquiryForm.tsx` |
| 7 | **Company story, leadership, team** | Generic "Our focus" text plus an owner note | `src/app/about/page.tsx` |
| 8 | **Testimonials, case studies, credentials** | None shown. Space is marked with an owner note on Home. | `src/app/page.tsx` |
| 9 | **HIPAA / privacy / security statements** | No compliance claims. FAQ says data handling is discussed at onboarding. | `src/content/faqs.ts` |
| 10 | **Privacy notice and terms**: legal review | Plain-language drafts describing this site's real behaviour | `src/app/privacy`, `src/app/terms` |
| 11 | **Specialties served** | Not listed. Coding FAQ says fit is confirmed per enquiry. | `src/content/services.ts` |
| 12 | **Hosting, CMS, analytics** | Typed content files and no analytics. Privacy notice says no advertising cookies. | README |
| 13 | **Colour palette**: "proposed, not locked" | Brief palette applied as tokens | `src/app/globals.css` |
| 14 | **Logo**: original symbol created for this build | Draft symbol: "V" rising to a teal point | `src/components/brand/Logo.tsx`, `src/app/icon.svg` |
| 15 | **Open Graph / social share image** | Not yet created | add `src/app/opengraph-image.png` |

## Copy statements to sanity-check

These lines describe *how Medvanta works*. They are not measurable claims, but the owner should confirm that each one is true:

- "We aim to work within the systems you already use."
- "Every engagement includes agreed reporting and a clear point of contact."
- "During onboarding we plan the handover of open claims, denials and A/R."
- "You can engage us for a single service or a complete revenue-cycle engagement."
