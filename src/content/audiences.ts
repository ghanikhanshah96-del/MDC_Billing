import type { IconName } from "@/lib/icons";

export type Audience = {
  id: string;
  title: string;
  icon: IconName;
  summary: string;
  challenges: string[];
  howWeHelp: string;
  /** Pre-selects this organization type on the contact form. */
  enquiryType: OrganizationType;
};

export const organizationTypes = [
  { value: "independent", label: "Independent physician or solo practice" },
  { value: "clinic-group", label: "Small or medium clinic / group practice" },
  {
    value: "multi-specialty",
    label: "Multi-provider or multi-specialty practice",
  },
  {
    value: "organization",
    label: "Larger healthcare organization or medical group",
  },
  { value: "other", label: "Other" },
] as const;

export type OrganizationType = (typeof organizationTypes)[number]["value"];

export const audiences: Audience[] = [
  {
    id: "independent-practices",
    title: "Independent practices",
    icon: "practitioner",
    summary:
      "For physicians and solo practices who want billing handled properly without building a billing department.",
    challenges: [
      "Billing competes with patient care for your time.",
      "One staff absence can stall claims and follow-up.",
      "Hard to keep up with payer rule changes on your own.",
    ],
    howWeHelp:
      "We take on the revenue-cycle tasks you choose, communicate directly with you and keep reporting simple, so you can focus on patients.",
    enquiryType: "independent",
  },
  {
    id: "clinics-and-groups",
    title: "Clinics & group practices",
    icon: "clinic",
    summary:
      "For small and medium-sized clinics that need consistent processes as they add providers and patients.",
    challenges: [
      "Processes that worked for one provider strain as you grow.",
      "Credentialing new providers delays their first claims.",
      "Front desk and billing staff are stretched thin.",
    ],
    howWeHelp:
      "We bring structure to billing, credentialing and follow-up, and scale our support as your group grows.",
    enquiryType: "clinic-group",
  },
  {
    id: "multi-specialty",
    title: "Multi-specialty practices",
    icon: "team",
    summary:
      "For multi-provider and multi-specialty practices with varied coding, payer and workflow needs.",
    challenges: [
      "Different specialties bring different coding and payer rules.",
      "Denials are harder to trace across many providers.",
      "Reporting needs to work at both practice and provider level.",
    ],
    howWeHelp:
      "We organize work by specialty and provider where it helps, and give leadership a clear view of revenue-cycle activity across the practice.",
    enquiryType: "multi-specialty",
  },
  {
    id: "healthcare-organizations",
    title: "Healthcare organizations",
    icon: "organization",
    summary:
      "For larger medical groups and organizations looking for dependable RCM capacity and defined processes.",
    challenges: [
      "Backlogs in A/R or denials need focused, extra capacity.",
      "Internal teams need support during transitions or peak periods.",
      "Clear accountability and documentation are essential.",
    ],
    howWeHelp:
      "We work alongside your internal teams on agreed workstreams, with clear scope, documented processes and regular reporting.",
    enquiryType: "organization",
  },
];
