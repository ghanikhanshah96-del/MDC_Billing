import type { IconName } from "@/lib/icons";

/**
 * Service catalogue.
 *
 * Brief v0.1, section 4: these are PROPOSED service categories. Before launch
 * the owner must confirm which are delivered today. Set `published: false` to
 * hide a service everywhere (menus, grids, sitemap, contact form) without
 * deleting its content.
 */
export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: IconName;
  published: boolean;
  /** One line for cards and menus. */
  summary: string;
  /** Opening paragraph on the service page. */
  intro: string;
  /** What is included in the service. */
  includes: { title: string; detail: string }[];
  /** Who this tends to help most. */
  goodFitWhen: string[];
  /** How the work typically runs. */
  howItWorks: string[];
  /** Short FAQ answers specific to this service. */
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "medical-billing",
    title: "Medical Billing",
    shortTitle: "Medical billing",
    icon: "billing",
    published: true,
    summary:
      "Charge entry, claim submission, payment posting and follow-up handled as one connected workflow.",
    intro:
      "Billing is where clinical work turns into revenue. We manage the day-to-day steps that move a claim from the encounter to the deposit, and we keep you informed about what is paid, what is pending and what needs attention.",
    includes: [
      {
        title: "Charge entry",
        detail:
          "Recording services, diagnosis and procedure codes, and patient and payer details accurately from your documentation.",
      },
      {
        title: "Claim review and submission",
        detail:
          "Checking claims for common errors before they go out, then submitting them electronically to payers through your clearinghouse.",
      },
      {
        title: "Payment posting",
        detail:
          "Posting insurance and patient payments, including electronic remittance advice (ERA), so balances stay current.",
      },
      {
        title: "Claim follow-up",
        detail:
          "Tracking claims that have not been paid and contacting payers to move them forward.",
      },
      {
        title: "Patient statements",
        detail:
          "Preparing patient balance statements according to your practice policies.",
      },
      {
        title: "Reporting",
        detail:
          "Regular summaries of submissions, payments and open items so you can see where revenue stands.",
      },
    ],
    goodFitWhen: [
      "Billing is being handled by front-desk or clinical staff alongside other duties.",
      "Claims are going out late, or nobody owns follow-up on unpaid claims.",
      "You are growing and need billing capacity without hiring in-house.",
    ],
    howItWorks: [
      "We review your current billing workflow, systems and payer mix.",
      "We agree on responsibilities, access and reporting with your team.",
      "We take over the agreed billing tasks and report on progress regularly.",
    ],
    faqs: [
      {
        q: "Do we need to change our practice management or EHR system?",
        a: "We aim to work within the systems you already use. During the initial review we confirm how access will work for your specific setup.",
      },
      {
        q: "Will we still be able to see our claims and payments?",
        a: "Yes. Your data stays in your systems, and we provide regular reporting so you have a clear view of billing activity.",
      },
    ],
  },
  {
    slug: "medical-coding",
    title: "Medical Coding",
    shortTitle: "Medical coding",
    icon: "coding",
    published: true,
    summary:
      "Coding support focused on accuracy and documentation alignment, so claims reflect the care delivered.",
    intro:
      "Accurate codes are the foundation of a clean claim. Our coding support helps translate documentation into the CPT, ICD-10-CM and HCPCS codes payers expect, and flags documentation gaps before they turn into denials.",
    includes: [
      {
        title: "Code assignment",
        detail:
          "Assigning procedure and diagnosis codes based on provider documentation.",
      },
      {
        title: "Modifier review",
        detail:
          "Checking that modifiers are applied appropriately to reduce avoidable rejections.",
      },
      {
        title: "Documentation feedback",
        detail:
          "Identifying where documentation may not fully support the codes billed, and sharing that feedback with your team.",
      },
      {
        title: "Coding review",
        detail:
          "Reviewing samples of coded encounters to spot recurring issues.",
      },
    ],
    goodFitWhen: [
      "Providers are coding their own encounters and want a second set of eyes.",
      "Denials frequently cite coding or medical-necessity reasons.",
      "You are adding services or providers and want coding to keep pace.",
    ],
    howItWorks: [
      "We learn your specialty, common encounter types and documentation style.",
      "We agree on turnaround expectations and how queries reach providers.",
      "We code or review encounters and share recurring findings with you.",
    ],
    faqs: [
      {
        q: "Which specialties do you code for?",
        a: "Specialty coverage depends on your encounter types. Tell us about your practice and we will confirm whether we are the right fit before any commitment.",
      },
    ],
  },
  {
    slug: "provider-credentialing",
    title: "Provider Credentialing & Enrollment",
    shortTitle: "Credentialing",
    icon: "credentialing",
    published: true,
    summary:
      "Payer enrollment, applications, re-credentialing and follow-up, so providers can bill without delay.",
    intro:
      "A provider who is not enrolled with a payer cannot be paid by that payer. We prepare and track enrollment applications, keep provider information current and follow up with payers until applications are resolved.",
    includes: [
      {
        title: "Payer enrollment",
        detail:
          "Preparing and submitting enrollment applications to commercial and government payers.",
      },
      {
        title: "Provider profile maintenance",
        detail:
          "Keeping provider information and supporting documents organized and up to date.",
      },
      {
        title: "Re-credentialing",
        detail:
          "Tracking re-credentialing and revalidation dates so they are not missed.",
      },
      {
        title: "Application follow-up",
        detail:
          "Contacting payers on submitted applications and responding to requests for information.",
      },
    ],
    goodFitWhen: [
      "You are opening a practice or adding a new provider.",
      "You are moving to a new location or changing tax ID or ownership.",
      "Credentialing paperwork is spread across inboxes and spreadsheets.",
    ],
    howItWorks: [
      "We collect provider details and identify which payers you need.",
      "We prepare applications and submit them on your behalf with your approval.",
      "We track each application and keep you updated until it is complete.",
    ],
    faqs: [
      {
        q: "How long does credentialing take?",
        a: "Timelines are set by each payer and vary widely. We give you a realistic view for your payers at the start and keep you updated as applications progress.",
      },
    ],
  },
  {
    slug: "denial-management",
    title: "Denial Management",
    shortTitle: "Denial management",
    icon: "denials",
    published: true,
    summary:
      "Denial analysis, corrections, appeals and payer follow-up, plus the patterns behind them.",
    intro:
      "Every denial is revenue that has already been earned but not yet collected. We work denials to resolution and look for the root causes, so the same issues come up less often.",
    includes: [
      {
        title: "Denial review",
        detail:
          "Reading remittance codes and payer notes to understand why each claim was denied.",
      },
      {
        title: "Corrections and resubmission",
        detail:
          "Fixing correctable errors and resubmitting claims promptly.",
      },
      {
        title: "Appeals",
        detail:
          "Preparing written appeals with supporting documentation when a denial should be contested.",
      },
      {
        title: "Root-cause feedback",
        detail:
          "Grouping denials by reason so front-desk, coding or documentation issues can be addressed upstream.",
      },
    ],
    goodFitWhen: [
      "Denied claims are piling up without anyone working them.",
      "The same denial reasons keep coming back.",
      "Appeal deadlines are being missed.",
    ],
    howItWorks: [
      "We review your open denials and sort them by reason, value and deadline.",
      "We work the highest-priority items first and track every action.",
      "We share recurring causes with you and suggest process changes.",
    ],
    faqs: [
      {
        q: "Can you work on older denials we already have?",
        a: "Yes, as long as payer filing and appeal deadlines still allow it. We will review your backlog and tell you what can realistically be pursued.",
      },
    ],
  },
  {
    slug: "accounts-receivable",
    title: "Accounts Receivable Follow-Up",
    shortTitle: "A/R follow-up",
    icon: "receivables",
    published: true,
    summary:
      "Structured A/R follow-up, aging review and resolution of outstanding claims.",
    intro:
      "Unpaid claims get harder to collect the longer they sit. We review your accounts receivable by age and payer, then work outstanding balances in a planned, documented way.",
    includes: [
      {
        title: "Aging review",
        detail:
          "Reviewing A/R by age bucket, payer and status to decide where to focus first.",
      },
      {
        title: "Payer follow-up",
        detail:
          "Contacting payers by portal or phone to check claim status and resolve holds.",
      },
      {
        title: "Underpayment checks",
        detail:
          "Comparing payments with expected amounts and following up where they do not match.",
      },
      {
        title: "Backlog clean-up",
        detail:
          "Working down older balances that built up during staff changes or system transitions.",
      },
    ],
    goodFitWhen: [
      "A large share of your A/R is older than you are comfortable with.",
      "You recently changed billing staff, vendors or systems.",
      "Nobody has had time to look at claims that are past their expected payment date.",
    ],
    howItWorks: [
      "We pull an aging report and agree on priorities with you.",
      "We work accounts in order of value and time sensitivity.",
      "We report on resolved, in-progress and uncollectable items.",
    ],
    faqs: [
      {
        q: "Can we engage you only for an A/R backlog?",
        a: "Engagement scope is agreed with each practice. Tell us what you need and we will discuss whether a focused A/R project makes sense.",
      },
    ],
  },
  {
    slug: "eligibility-verification",
    title: "Eligibility & Benefits Verification",
    shortTitle: "Eligibility verification",
    icon: "eligibility",
    published: true,
    summary:
      "Checking patient coverage and benefits before the visit, so fewer claims are denied for avoidable reasons.",
    intro:
      "Many denials start before the patient arrives. Verifying insurance eligibility and benefits ahead of scheduled visits helps your team collect the right information and set clear expectations with patients.",
    includes: [
      {
        title: "Coverage checks",
        detail:
          "Confirming active coverage for scheduled patients with their payers.",
      },
      {
        title: "Benefits details",
        detail:
          "Noting copays, deductibles and coverage details relevant to the planned visit.",
      },
      {
        title: "Flagging issues",
        detail:
          "Alerting your front desk to inactive coverage or missing information before the appointment.",
      },
    ],
    goodFitWhen: [
      "Denials often cite eligibility or coverage issues.",
      "Your front desk does not have time to verify every scheduled patient.",
      "Patients are frequently surprised by their balances.",
    ],
    howItWorks: [
      "We agree on how we will receive your schedule and how far ahead to verify.",
      "We check coverage and benefits for scheduled patients.",
      "We return results to your team in the format that suits your workflow.",
    ],
    faqs: [],
  },
  {
    slug: "practice-support",
    title: "Practice & Revenue Cycle Support",
    shortTitle: "Practice support",
    icon: "support",
    published: true,
    summary:
      "Administrative and revenue-cycle support that extends your team where you need extra hands.",
    intro:
      "Not every practice needs to outsource everything. Our practice support gives you dependable help with specific administrative and revenue-cycle tasks, alongside the team you already have.",
    includes: [
      {
        title: "Workflow review",
        detail:
          "Looking at how revenue-cycle tasks move through your practice and where they stall.",
      },
      {
        title: "Administrative support",
        detail:
          "Help with defined back-office tasks that support billing and collections.",
      },
      {
        title: "Team extension",
        detail:
          "Adding capacity during busy periods, staff absences or transitions.",
      },
    ],
    goodFitWhen: [
      "You want to keep billing in-house but need extra support.",
      "You are going through a system or staffing transition.",
      "You are not sure yet which services you need and want to start small.",
    ],
    howItWorks: [
      "We talk through the tasks you need help with.",
      "We agree on scope, access and communication.",
      "We start with a defined set of tasks and adjust as needed.",
    ],
    faqs: [],
  },
];

export const publishedServices = services.filter((s) => s.published);

export function getService(slug: string) {
  return publishedServices.find((s) => s.slug === slug);
}
