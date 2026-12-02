import { enquirySchema } from "@/lib/enquiry-schema";
import {
  deliverEnquiry,
  EnquiryNotConfiguredError,
} from "@/lib/enquiry-delivery";

// Very small in-memory rate limit (per server instance). For multi-instance
// hosting, replace with a shared store or the host's built-in protection.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return Response.json(
      {
        ok: false,
        message: "Too many submissions. Please try again in a few minutes.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, message: "Invalid request." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    // Honeypot filled: pretend success so bots learn nothing.
    if (parsed.error.issues.some((i) => i.path[0] === "company_website")) {
      return Response.json({ ok: true });
    }
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return Response.json(
      {
        ok: false,
        message: "Please check the highlighted fields.",
        fieldErrors,
      },
      { status: 422 },
    );
  }

  try {
    await deliverEnquiry(parsed.data);
    return Response.json({ ok: true });
  } catch (err) {
    if (err instanceof EnquiryNotConfiguredError) {
      console.error(
        "[enquiry] Delivery is not configured. Set ENQUIRY_WEBHOOK_URL.",
      );
      return Response.json(
        {
          ok: false,
          message:
            "Our enquiry form is temporarily unavailable. Please try again later.",
        },
        { status: 503 },
      );
    }
    console.error("[enquiry] Delivery failed:", err);
    return Response.json(
      {
        ok: false,
        message: "Something went wrong sending your enquiry. Please try again.",
      },
      { status: 502 },
    );
  }
}
