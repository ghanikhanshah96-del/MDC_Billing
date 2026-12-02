/** Engagement process shown on Home and How We Work. */
export const engagementSteps = [
  {
    title: "Introductory conversation",
    detail:
      "Tell us about your practice or organization, your systems and what is not working today. There is no obligation.",
  },
  {
    title: "Workflow review",
    detail:
      "We look at your current revenue-cycle process, payer mix and open items to understand where we can help most.",
  },
  {
    title: "Proposal and scope",
    detail:
      "We recommend the services that fit, define responsibilities on both sides and agree on how we will report.",
  },
  {
    title: "Onboarding",
    detail:
      "We set up system access, confirm workflows with your team and plan the handover of any work in progress.",
  },
  {
    title: "Ongoing management",
    detail:
      "We carry out the agreed work, share regular updates and review priorities with you as your needs change.",
  },
];

/** The stages of the revenue cycle, used in the hero diagram and How We Work. */
export const revenueCycleStages = [
  { label: "Eligibility", short: "Verify coverage before the visit" },
  { label: "Coding", short: "Translate care into accurate codes" },
  { label: "Claims", short: "Review and submit clean claims" },
  { label: "Posting", short: "Post payments and remittances" },
  { label: "Denials", short: "Correct, appeal and resolve" },
  { label: "A/R", short: "Follow up until balances close" },
];

/** Working principles. Approach statements only, no performance claims. */
export const principles = [
  {
    icon: "clarity",
    title: "Clear communication",
    detail:
      "You always know who is working on your account, what has been done and what needs your input.",
  },
  {
    icon: "process",
    title: "Defined processes",
    detail:
      "Each engagement starts with agreed responsibilities, workflows and reporting, written down and shared.",
  },
  {
    icon: "partnership",
    title: "Work in your systems",
    detail:
      "We aim to work within your existing practice management and EHR systems rather than asking you to switch.",
  },
  {
    icon: "flexible",
    title: "Scope that fits",
    detail:
      "Choose a single service or a complete revenue-cycle engagement. The scope follows your needs, not a fixed package.",
  },
] as const;
