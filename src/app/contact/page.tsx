import { Suspense } from "react";
import { Clock, MessagesSquare, ListChecks } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Section";
import { OwnerNote } from "@/components/ui/OwnerNote";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { organizationTypes, type OrganizationType } from "@/content/audiences";
import { publishedServices } from "@/content/services";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Request a Consultation",
  description:
    "Tell Medvanta about your practice or organization and request a no-obligation conversation about your revenue cycle.",
  path: "/contact",
});

/** Reads ?type= and ?service= to pre-fill the form (request-time data, so it streams in). */
async function PrefilledForm({
  searchParams,
}: {
  searchParams: PageProps<"/contact">["searchParams"];
}) {
  const sp = await searchParams;
  const typeParam = typeof sp.type === "string" ? sp.type : undefined;
  const serviceParam = typeof sp.service === "string" ? sp.service : undefined;

  const defaultType = organizationTypes.some((o) => o.value === typeParam)
    ? (typeParam as OrganizationType)
    : undefined;
  const defaultService = publishedServices.some((s) => s.slug === serviceParam)
    ? serviceParam
    : undefined;

  return (
    <EnquiryForm
      key={`${defaultType ?? ""}-${defaultService ?? ""}`}
      defaultType={defaultType}
      defaultService={defaultService}
      services={publishedServices.map((s) => ({
        slug: s.slug,
        title: s.title,
      }))}
    />
  );
}

function FormSkeleton() {
  return (
    <div className="space-y-5" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-12 animate-pulse rounded-xl bg-mist" />
      ))}
    </div>
  );
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { email, phone, address, hours } = site.contact;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Request a consultation"
        intro="Tell us a little about your practice or organization. We will review your enquiry and get in touch to arrange a conversation."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-white py-14 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-line p-5 shadow-soft sm:p-10">
              <Suspense fallback={<FormSkeleton />}>
                <PrefilledForm searchParams={searchParams} />
              </Suspense>
            </div>
          </div>

          <aside
            className="space-y-6 lg:col-span-4"
            aria-label="What to expect"
          >
            <div className="rounded-3xl bg-aqua p-6 sm:p-8">
              <h2 className="text-xl font-bold">What happens next</h2>
              <ol className="mt-5 space-y-5">
                {[
                  {
                    icon: ListChecks,
                    text: "We review the details you share about your practice.",
                  },
                  {
                    icon: MessagesSquare,
                    text: "We contact you to arrange an introductory conversation.",
                  },
                  {
                    icon: Clock,
                    text: "If there is a fit, we propose a scope that matches your needs.",
                  },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex gap-3">
                    <Icon
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
                      aria-hidden="true"
                    />
                    <span className="text-[0.9375rem]">{text}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-3xl border border-line p-6 sm:p-8">
              <h2 className="text-lg font-bold">
                Please don’t send patient information
              </h2>
              <p className="mt-2 text-[0.9375rem]">
                This form is for business enquiries only. Do not include patient
                names, records or any other protected health information.
              </p>
            </div>

            {(email || phone || address || hours) && (
              <div className="rounded-3xl border border-line p-6 sm:p-8">
                <h2 className="text-lg font-bold">Other ways to reach us</h2>
                <ul className="mt-3 space-y-1.5 text-[0.9375rem]">
                  {phone && (
                    <li>
                      <a
                        className="text-brand-600 hover:text-deep"
                        href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                      >
                        {phone}
                      </a>
                    </li>
                  )}
                  {email && (
                    <li>
                      <a
                        className="text-brand-600 hover:text-deep"
                        href={`mailto:${email}`}
                      >
                        {email}
                      </a>
                    </li>
                  )}
                  {address && <li>{address}</li>}
                  {hours && <li>{hours}</li>}
                </ul>
              </div>
            )}
            <OwnerNote>
              Phone, email, address and hours are not shown until confirmed in{" "}
              <code>src/content/site.ts</code>. The form destination is set with{" "}
              <code>ENQUIRY_WEBHOOK_URL</code>.
            </OwnerNote>
          </aside>
        </Container>
      </section>
    </>
  );
}
