import { z } from "zod";
import { organizationTypes } from "@/content/audiences";
import { usStates } from "@/content/us-states";

const orgValues = organizationTypes.map((o) => o.value) as [
  string,
  ...string[],
];

export const providerCountOptions = [
  "1 provider",
  "2–5 providers",
  "6–15 providers",
  "16–50 providers",
  "More than 50 providers",
] as const;

/** Shared by the client form and the API route, so validation never drifts. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.email("Please enter a valid work email address.").max(200),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine(
      (v) => v === "" || /^[+()\d\s.-]{7,}$/.test(v),
      "Please enter a valid phone number.",
    )
    .optional()
    .default(""),
  organization: z
    .string()
    .trim()
    .min(2, "Please enter your practice or organization name.")
    .max(160),
  organizationType: z.enum(orgValues, {
    error: "Please choose the option that best describes you.",
  }),
  providerCount: z.enum(providerCountOptions, {
    error: "Please choose a practice size.",
  }),
  state: z.enum(usStates.map((s) => s.code) as [string, ...string[]], {
    error: "Please choose your state.",
  }),
  specialty: z.string().trim().max(120).optional().default(""),
  services: z.array(z.string().max(80)).max(20).optional().default([]),
  message: z
    .string()
    .trim()
    .max(3000, "Please keep your message under 3,000 characters.")
    .optional()
    .default(""),
  consent: z.literal(true, {
    error: "Please confirm you agree to be contacted.",
  }),
  /** Honeypot: real users never see or fill this field. */
  company_website: z.string().max(0).optional().default(""),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
