"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { organizationTypes, type OrganizationType } from "@/content/audiences";
import { usStates } from "@/content/us-states";
import { enquirySchema, providerCountOptions } from "@/lib/enquiry-schema";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";
type FieldErrors = Partial<Record<string, string>>;

const inputBase =
  "block w-full rounded-xl border bg-white px-4 py-3 text-base text-ink sm:text-[0.9375rem] placeholder:text-slate/60 transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15";

function Field({
  id,
  label,
  optional,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-deep"
      >
        {label}
        {optional ? (
          <span className="ml-1 font-normal text-slate">(optional)</span>
        ) : (
          <span className="ml-0.5 text-brand-600" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-slate">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-700"
        >
          <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm({
  defaultType,
  defaultService,
  services,
}: {
  defaultType?: OrganizationType;
  defaultService?: string;
  services: { slug: string; title: string }[];
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  // Submit stays disabled until hydrated, so a pre-hydration click can never
  // fall back to a native submit that would put form data in the URL.
  const [ready, setReady] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setReady(true), []);

  const describedBy = (id: string, hint?: boolean) =>
    errors[id] ? `${id}-error` : hint ? `${id}-hint` : undefined;

  const focusFirstError = (errs: FieldErrors) => {
    const first = Object.keys(errs)[0];
    if (!first) return;
    const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
    el?.focus();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone") ?? "",
      organization: fd.get("organization"),
      organizationType: fd.get("organizationType"),
      providerCount: fd.get("providerCount"),
      state: fd.get("state"),
      specialty: fd.get("specialty") ?? "",
      services: fd.getAll("services"),
      message: fd.get("message") ?? "",
      consent: fd.get("consent") === "on",
      company_website: fd.get("company_website") ?? "",
    };

    const parsed = enquirySchema.safeParse(data);
    if (!parsed.success) {
      const errs: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        errs[key] ??= issue.message;
      }
      setErrors(errs);
      setStatus("error");
      setMessage("Please check the highlighted fields.");
      focusFirstError(errs);
      return;
    }

    setErrors({});
    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: FieldErrors;
      };
      if (res.ok && json.ok) {
        setStatus("success");
        formRef.current?.reset();
        return;
      }
      setStatus("error");
      setMessage(json.message ?? "Something went wrong. Please try again.");
      if (json.fieldErrors) {
        setErrors(json.fieldErrors);
        focusFirstError(json.fieldErrors);
      }
    } catch {
      setStatus("error");
      setMessage(
        "We could not reach the server. Please check your connection and try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-teal/40 bg-aqua p-8 text-center sm:p-10"
      >
        <CircleCheck
          className="mx-auto h-12 w-12 text-teal-700"
          aria-hidden="true"
        />
        <h2 className="mt-4 text-2xl font-bold">
          Thank you, your enquiry has been sent
        </h2>
        <p className="mx-auto mt-3 max-w-md">
          We will review the details you shared and get in touch to arrange an
          introductory conversation.
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  const cls = (id: string) =>
    cn(inputBase, errors[id] ? "border-red-600" : "border-line");

  return (
    <form
      ref={formRef}
      method="post"
      action="/api/enquiry"
      onSubmit={onSubmit}
      noValidate
      className="space-y-6"
      aria-describedby="form-note"
    >
      {status === "error" && message && (
        <div
          role="alert"
          className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {message}
        </div>
      )}

      <fieldset className="space-y-5">
        <legend className="font-display text-lg font-bold text-deep">
          About you
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Full name" error={errors.name}>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              className={cls("name")}
              aria-invalid={!!errors.name}
              aria-describedby={describedBy("name")}
              required
            />
          </Field>
          <Field id="email" label="Work email" error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              className={cls("email")}
              aria-invalid={!!errors.email}
              aria-describedby={describedBy("email")}
              required
            />
          </Field>
          <Field id="phone" label="Phone" optional error={errors.phone}>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className={cls("phone")}
              aria-invalid={!!errors.phone}
              aria-describedby={describedBy("phone")}
            />
          </Field>
          <Field id="state" label="State" error={errors.state}>
            <select
              id="state"
              name="state"
              defaultValue=""
              className={cls("state")}
              aria-invalid={!!errors.state}
              aria-describedby={describedBy("state")}
              required
            >
              <option value="" disabled>
                Select your state
              </option>
              {usStates.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-5 border-t border-line pt-6">
        <legend className="float-left mb-5 w-full font-display text-lg font-bold text-deep">
          Your practice or organization
        </legend>
        <div className="clear-both grid gap-5 sm:grid-cols-2">
          <Field
            id="organization"
            label="Practice / organization name"
            error={errors.organization}
          >
            <input
              id="organization"
              name="organization"
              type="text"
              autoComplete="organization"
              className={cls("organization")}
              aria-invalid={!!errors.organization}
              aria-describedby={describedBy("organization")}
              required
            />
          </Field>
          <Field
            id="specialty"
            label="Specialty"
            optional
            hint="e.g. Family medicine, Cardiology"
            error={errors.specialty}
          >
            <input
              id="specialty"
              name="specialty"
              type="text"
              className={cls("specialty")}
              aria-describedby={describedBy("specialty", true)}
            />
          </Field>
          <Field
            id="organizationType"
            label="Which best describes you?"
            error={errors.organizationType}
          >
            <select
              id="organizationType"
              name="organizationType"
              defaultValue={defaultType ?? ""}
              className={cls("organizationType")}
              aria-invalid={!!errors.organizationType}
              aria-describedby={describedBy("organizationType")}
              required
            >
              <option value="" disabled>
                Select one
              </option>
              {organizationTypes.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </Field>
          <Field
            id="providerCount"
            label="Number of providers"
            error={errors.providerCount}
          >
            <select
              id="providerCount"
              name="providerCount"
              defaultValue=""
              className={cls("providerCount")}
              aria-invalid={!!errors.providerCount}
              aria-describedby={describedBy("providerCount")}
              required
            >
              <option value="" disabled>
                Select a range
              </option>
              {providerCountOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </fieldset>

      <fieldset className="border-t border-line pt-6">
        <legend className="float-left w-full font-display text-lg font-bold text-deep">
          Services you are interested in{" "}
          <span className="font-sans text-sm font-normal text-slate">
            (optional)
          </span>
        </legend>
        <div className="clear-both grid gap-2.5 pt-4 sm:grid-cols-2">
          {services.map((s) => (
            <label
              key={s.slug}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-3 text-[0.9375rem] transition-colors hover:bg-mist has-[:checked]:border-brand has-[:checked]:bg-aqua"
            >
              <input
                type="checkbox"
                name="services"
                value={s.title}
                defaultChecked={s.slug === defaultService}
                className="h-4 w-4 rounded accent-brand-600"
              />
              <span className="text-ink">{s.title}</span>
            </label>
          ))}
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-3 text-[0.9375rem] transition-colors hover:bg-mist has-[:checked]:border-brand has-[:checked]:bg-aqua">
            <input
              type="checkbox"
              name="services"
              value="Not sure yet"
              className="h-4 w-4 rounded accent-brand-600"
            />
            <span className="text-ink">Not sure yet</span>
          </label>
        </div>
      </fieldset>

      <div className="border-t border-line pt-6">
        <Field
          id="message"
          label="How can we help?"
          optional
          error={errors.message}
          hint="Briefly describe your current situation or goals. Please do not include any patient information."
        >
          <textarea
            id="message"
            name="message"
            rows={5}
            className={cls("message")}
            aria-invalid={!!errors.message}
            aria-describedby={describedBy("message", true)}
          />
        </Field>
      </div>

      {/* Honeypot (hidden from people and assistive tech) */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="company_website">Leave this field empty</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-[0.9375rem]">
          <input
            type="checkbox"
            name="consent"
            className="mt-1 h-4 w-4 shrink-0 rounded accent-brand-600"
            aria-invalid={!!errors.consent}
            aria-describedby={describedBy("consent")}
          />
          <span>
            I agree that Medvanta may contact me about this enquiry. See our{" "}
            <a
              href="/privacy"
              className="font-medium text-brand-600 underline underline-offset-2 hover:text-deep"
            >
              privacy notice
            </a>
            .
            <span className="ml-0.5 text-brand-600" aria-hidden="true">
              *
            </span>
          </span>
        </label>
        {errors.consent && (
          <p
            id="consent-error"
            className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-700"
          >
            <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            {errors.consent}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-sm text-slate">
          Fields marked <span className="text-brand-600">*</span> are required.
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={!ready || status === "submitting"}
          className="sm:min-w-48"
        >
          {status === "submitting" ? (
            <>
              <LoaderCircle
                className="h-4 w-4 animate-spin"
                aria-hidden="true"
              />
              Sending…
            </>
          ) : (
            "Send enquiry"
          )}
        </Button>
      </div>
    </form>
  );
}
