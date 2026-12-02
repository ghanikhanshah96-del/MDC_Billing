export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export const primaryNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Who We Serve", href: "/who-we-serve" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

export const primaryCta: NavItem = {
  label: "Request a consultation",
  href: "/contact",
};

export const footerNav: { heading: string; links: NavItem[] }[] = [
  {
    heading: "Company",
    links: [
      { label: "About Medvanta", href: "/about" },
      { label: "How we work", href: "/how-we-work" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Who we serve",
    links: [
      {
        label: "Independent practices",
        href: "/who-we-serve#independent-practices",
      },
      {
        label: "Clinics & group practices",
        href: "/who-we-serve#clinics-and-groups",
      },
      {
        label: "Multi-specialty practices",
        href: "/who-we-serve#multi-specialty",
      },
      {
        label: "Healthcare organizations",
        href: "/who-we-serve#healthcare-organizations",
      },
    ],
  },
];

export const legalNav: NavItem[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms of use", href: "/terms" },
];
