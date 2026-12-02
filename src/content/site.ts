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
    // OWNER CONFIRMATION: do not invent. Leave null until supplied.
    email: null,
    phone: null,
    address: null,
    hours: null,
  },
};
