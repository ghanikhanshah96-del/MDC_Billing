import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import type { Enquiry } from "@/lib/enquiry-schema";
import { organizationTypes } from "@/content/audiences";
import { site } from "@/content/site";
import { buildEnquiryEmail, type EnquiryPayload } from "@/lib/enquiry-email";

export class EnquiryNotConfiguredError extends Error {}

/**
 * Sends a validated enquiry to the team. Two channels, both configured with
 * server-side environment variables (never exposed to the browser):
 *
 * 1. EMAIL via SMTP (recommended): every enquiry is emailed to ENQUIRY_TO
 *    (default: the site's info@ address) with Reply-To set to the enquirer.
 *      SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS   required for email
 *      SMTP_SECURE        "true" for port 465 (auto-detected if unset)
 *      ENQUIRY_TO         recipient(s), comma-separated
 *      ENQUIRY_FROM       sender, defaults to "Medvanta Website <SMTP_USER>"
 *
 * 2. WEBHOOK (optional, e.g. CRM/Zapier): JSON POST to ENQUIRY_WEBHOOK_URL,
 *    with optional "Authorization: Bearer ENQUIRY_WEBHOOK_SECRET".
 *
 * If neither is configured: development prints the enquiry to the server log;
 * production returns a clear error (503) so no enquiry is silently lost.
 */
export async function deliverEnquiry(enquiry: Enquiry) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { company_website: _honeypot, ...data } = enquiry;
  const payload: EnquiryPayload = {
    source: "medvantabilling.com/contact",
    receivedAt: new Date().toISOString(),
    ...data,
    organizationTypeLabel:
      organizationTypes.find((o) => o.value === data.organizationType)?.label ??
      data.organizationType,
  };

  const smtpReady = Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS,
  );
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;

  if (!smtpReady && !webhookUrl) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        "[enquiry] (dev, no SMTP or webhook configured)\n",
        JSON.stringify(payload, null, 2),
      );
      return;
    }
    throw new EnquiryNotConfiguredError();
  }

  if (smtpReady) await sendEmail(payload);
  if (webhookUrl) await postWebhook(webhookUrl, payload);
}

let transporter: Transporter | undefined;

function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT ?? 587);
    const secure = process.env.SMTP_SECURE
      ? process.env.SMTP_SECURE === "true"
      : port === 465;
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
  }
  return transporter;
}

async function sendEmail(payload: EnquiryPayload) {
  const to = process.env.ENQUIRY_TO || site.contact.email;
  if (!to) throw new EnquiryNotConfiguredError();
  const from =
    process.env.ENQUIRY_FROM || `"Medvanta Website" <${process.env.SMTP_USER}>`;
  const { subject, text, html } = buildEnquiryEmail(payload);

  await getTransporter().sendMail({
    from,
    to,
    replyTo: { name: payload.name, address: payload.email },
    subject,
    text,
    html,
  });
}

async function postWebhook(url: string, payload: EnquiryPayload) {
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
  if (!res.ok) throw new Error(`Webhook responded with ${res.status}`);
}
