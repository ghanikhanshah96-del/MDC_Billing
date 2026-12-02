# Reference website research log

**Date reviewed:** 2 December 2026
**Method:** Automated fetch of each homepage, plus the FAQ page where one was linked. These sites were used for benchmarking only. No wording, layouts, graphics or branding were copied (Brief §8, originality rule). Statistics shown on these sites are their own marketing claims and have not been verified.

## Access record

| Site | Accessible | Pages actually reviewed | Notes |
| --- | --- | --- | --- |
| carecloud.com | Yes | `/`, `/faq/` | Large platform vendor. RCM is one product among EHR/PM. |
| millenniummedicalbilling.com | Yes | `/`, `/resources/faqs/` | Niche focus: out-of-network, MVA, workers' comp |
| hawkrevenue.com | Yes | `/` | No FAQ page linked |
| pmtac.com | Yes | `/` | IT/BPO/training company, **not RCM**. Low relevance. |
| globalmedtranscriptions.com | Yes | `/`, `/faq` | Mix of billing services and coding-course training |
| prombs.com | Yes (partial) | `/`, `/faqs/` | Fetch output was truncated |
| rmb.com.pk | Yes | `/` | **Not a medical billing company** (industrial/trading). Excluded. |
| zmedsolutions.net | Yes | `/` | No FAQ page |
| ver-techs.net | **No** | none | HTTP 403 Forbidden |
| primatac2020.business.site | **No** | none | HTTP 404 Not Found |

## Synthesis (what informed the Medvanta build)

- **Sitemap pattern:** Most sites have a services menu, an audience or specialty section, an about page, FAQ and resources, and a contact page. Medvanta uses Services (overview + 7 detail pages), Who We Serve, How We Work, About, FAQ and Contact.
- **Service groupings:** Billing, coding, credentialing/enrollment, denials, A/R, eligibility/prior auth and payment posting are common. These match the 7 categories in Brief §4.
- **Audience:** Competitors split audiences by organization size or by specialty. The brief asks Medvanta to serve both small and large clients, so the build segments by size (4 segments) and gives two clear enquiry pathways: independent practice and larger organization.
- **Common CTAs:** Free audit, free consultation, demo, phone, chat, and short forms that ask for specialty and state. Medvanta uses "Request a consultation" and a form with organization type, size, state, specialty and services. It does **not** offer a "free audit", because that offer has not been confirmed.
- **Pricing:** Most sites show no figures. Where models are named, they are percentage of collections, per-claim or flat monthly fee. Medvanta shows no pricing (owner item #2).
- **FAQ themes:** HIPAA/security, switching systems, credentialing timelines, pricing, contracts, scope. Medvanta's FAQ covers these without unverified claims.
- **Patterns deliberately avoided:** Big stat counters ("98% clean claims"), unverifiable revenue-increase claims, exit-intent pop-ups, and "free trial" framing. All of these conflict with Brief §7.
- **US RCM terminology used:** CPT, ICD-10-CM, HCPCS, ERA, eligibility verification, payer enrollment, re-credentialing, A/R aging, denial appeals, remittance codes.
