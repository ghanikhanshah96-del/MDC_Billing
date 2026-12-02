/**
 * General FAQs, grouped by topic.
 * Answers avoid unverified facts (pricing, timelines, certifications).
 */
export type FaqGroup = {
  id: string;
  title: string;
  items: { q: string; a: string }[];
};

export const faqGroups: FaqGroup[] = [
  {
    id: "getting-started",
    title: "Getting started",
    items: [
      {
        q: "What is revenue cycle management (RCM)?",
        a: "Revenue cycle management covers the administrative and financial steps between scheduling a patient and collecting full payment for their care. It includes eligibility verification, coding, charge entry, claim submission, payment posting, denial management and accounts receivable follow-up.",
      },
      {
        q: "Who does Medvanta work with?",
        a: "We work with US healthcare providers of different sizes, from independent physicians and small clinics to multi-specialty practices and larger medical groups.",
      },
      {
        q: "Do we have to outsource our entire revenue cycle?",
        a: "No. You can engage us for a single service, such as credentialing or A/R follow-up, or for a complete revenue-cycle engagement. We agree on scope together.",
      },
      {
        q: "What happens after I submit an enquiry?",
        a: "We review your enquiry and reach out to arrange an introductory conversation about your practice, your current process and what you are looking for.",
      },
    ],
  },
  {
    id: "working-together",
    title: "Working together",
    items: [
      {
        q: "Will we need to switch our EHR or practice management software?",
        a: "We aim to work within the systems you already use. We confirm the details of access and workflow during the initial review.",
      },
      {
        q: "How will we know what is happening with our claims?",
        a: "Every engagement includes agreed reporting and a clear point of contact, so you can see what has been submitted, paid, denied and followed up.",
      },
      {
        q: "Can you take over work that is already in progress?",
        a: "Yes. During onboarding we plan the handover of open claims, denials and A/R so nothing is lost in the transition.",
      },
    ],
  },
  {
    id: "pricing-and-data",
    title: "Pricing and data",
    items: [
      {
        q: "How much do your services cost?",
        a: "Pricing depends on the services you need, your volume and your specialty. We discuss pricing after understanding your requirements, so the proposal reflects your actual scope.",
      },
      {
        q: "How do you handle patient information?",
        a: "Patient information is handled only within the systems and access you authorize for the agreed work. We discuss data handling and any required agreements with you during onboarding. Please do not send patient information through this website's enquiry form.",
      },
    ],
  },
];
