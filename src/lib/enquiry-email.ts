import type { Enquiry } from "@/lib/enquiry-schema";
import { usStates } from "@/content/us-states";

export type EnquiryPayload = Omit<Enquiry, "company_website"> & {
  source: string;
  receivedAt: string;
  organizationTypeLabel: string;
};

const escapeHtml = (v: string) =>
  v.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );

/** Builds the notification email the team receives for each enquiry. */
export function buildEnquiryEmail(p: EnquiryPayload) {
  const stateName = usStates.find((s) => s.code === p.state)?.name ?? p.state;
  const received = new Date(p.receivedAt).toLocaleString("en-US", {
    timeZone: "America/New_York",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const rows: [string, string][] = [
    ["Name", p.name],
    ["Email", p.email],
    ["Phone", p.phone || "Not provided"],
    ["Organization", p.organization],
    ["Type", p.organizationTypeLabel],
    ["Providers", p.providerCount],
    ["State", stateName],
    ["Specialty", p.specialty || "Not provided"],
    ["Services", p.services.length ? p.services.join(", ") : "Not specified"],
    ["Received", `${received} (ET)`],
  ];

  const subject = `New enquiry: ${p.organization} (${p.name})`;

  const text = [
    "New enquiry from the Medvanta website",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Message:",
    p.message || "(none)",
    "",
    "Reply to this email to respond directly to the enquirer.",
  ].join("\n");

  const html = `<!doctype html>
<html><body style="margin:0;background:#f4f8fc;font-family:Arial,Helvetica,sans-serif;color:#10283f">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f8fc;padding:24px 12px">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #dbe5ec;border-radius:12px;overflow:hidden">
        <tr><td style="background:#174a78;padding:20px 24px;color:#ffffff">
          <div style="font-size:18px;font-weight:800;letter-spacing:2px">MEDVANTA</div>
          <div style="font-size:10px;letter-spacing:2px;opacity:.8">HEALTHCARE SOLUTIONS</div>
        </td></tr>
        <tr><td style="padding:24px">
          <h1 style="margin:0 0 4px;font-size:20px;color:#174a78">New website enquiry</h1>
          <p style="margin:0 0 20px;color:#526779;font-size:14px">Reply to this email to respond directly to ${escapeHtml(p.name)}.</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;border-collapse:collapse">
            ${rows
              .map(
                ([k, v]) =>
                  `<tr><td style="padding:8px 12px 8px 0;border-bottom:1px solid #eef2f6;color:#526779;width:130px;vertical-align:top">${k}</td><td style="padding:8px 0;border-bottom:1px solid #eef2f6;font-weight:600">${escapeHtml(v)}</td></tr>`,
              )
              .join("")}
          </table>
          <h2 style="margin:24px 0 8px;font-size:15px;color:#174a78">Message</h2>
          <div style="white-space:pre-wrap;background:#f4f8fc;border-radius:8px;padding:12px 14px;font-size:14px;line-height:1.5">${escapeHtml(p.message || "(none)")}</div>
        </td></tr>
        <tr><td style="padding:14px 24px;background:#f4f8fc;color:#526779;font-size:12px">Sent from the contact form on ${escapeHtml(p.source)}</td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

  return { subject, text, html };
}
