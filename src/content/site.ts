/**
 * Global site facts.
 *
 * CONTENT INTEGRITY (Brief v0.1, section 7):
 * Only owner-approved facts go here. Fields left `null` are NOT shown on the
 * site. Fill them in once the owner confirms them and they will appear in the
 * footer, contact page and structured data automatically.
 */
export type SiteConfig = {
  name: string;
  descriptor: string;
  legalName: string | null;
  domain: string;
  url: string;
  tagline: string;
  description: string;
  market: string;
  contact: {
    email: string | null;
    phone: string | null;
    address: string | null;
    hours: string | null;
  };
};

/** "tel:" href from a display phone number, e.g. "+1 (929) 340-7944" -> "tel:+19293407944". */
export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export const site: SiteConfig = {
  name: "MEDVANTA",
  descriptor: "HEALTHCARE SOLUTIONS",
  // OWNER CONFIRMATION: legal entity name (e.g. "Medvanta Healthcare Solutions LLC")
  legalName: null,
  domain: "medvantabilling.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://medvantabilling.com",
  tagline: "Revenue cycle management for US healthcare providers",
  description:
    "Medvanta Healthcare Solutions provides revenue cycle management for US healthcare providers, from medical billing and coding to credentialing, denial management and accounts receivable follow-up.",
  market: "United States",
  contact: {
    // Supplied by the owner. Address and hours: leave null until supplied.
    email: "info@medvantabilling.com",
    phone: "+1 (929) 340-7944",
    address: null,
    hours: null,
  },
};
