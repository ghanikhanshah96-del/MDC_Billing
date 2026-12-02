import "server-only";
import type { Enquiry } from "@/lib/enquiry-schema";
import { organizationTypes } from "@/content/audiences";

export class EnquiryNotConfiguredError extends Error {}

/**
 * Sends a validated enquiry to the owner-approved destination.
 *
 * The destination is NOT decided yet (Brief v0.1, section 10 "Technology"),
 * so delivery is a single, server-side webhook configured by environment
 * variable. Any service that accepts a JSON POST works, e.g. a CRM inbound
 * webhook, Zapier/Make, a form backend, or a small email-sending function.
 *
 *   ENQUIRY_WEBHOOK_URL     required in production
 *   ENQUIRY_WEBHOOK_SECRET  optional, sent as "Authorization: Bearer <secret>"
 *
 * In development without a webhook, enquiries are printed to the server log.
 * In production without a webhook, submission fails loudly (503) so no
 * enquiry is ever silently lost.
 */
export async function deliverEnquiry(enquiry: Enquiry) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { company_website: _honeypot, ...data } = enquiry;
  const payload = {
    source: "medvantabilling.com/contact",
    receivedAt: new Date().toISOString(),
    ...data,
    organizationTypeLabel:
      organizationTypes.find((o) => o.value === data.organizationType)?.label ??
      data.organizationType,
  };

  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        "[enquiry] (dev, no webhook configured)\n",
        JSON.stringify(payload, null, 2),
      );
      return;
    }
    throw new EnquiryNotConfiguredError();
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (process.env.ENQUIRY_WEBHOOK_SECRET) {
    headers.Authorization = `Bearer ${process.env.ENQUIRY_WEBHOOK_SECRET}`;
  }

  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    throw new Error(`Webhook responded with ${res.status}`);
  }
}
