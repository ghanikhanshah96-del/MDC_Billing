import { ButtonLink } from "@/components/ui/Button";
import { site, telHref } from "@/content/site";
import { Container } from "@/components/ui/Section";

/**
 * Closing call to action with two enquiry pathways, one for smaller
 * practices and one for larger organizations (Brief v0.1, section 6).
 */
export function CtaBand({
  title = "Let's talk about your revenue cycle",
  intro = "Tell us about your practice or organization. We will review your situation and suggest where Medvanta can help, with no obligation.",
}: {
  title?: string;
  intro?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="bg-white py-16 sm:py-20">
      <Container>
        <div
          data-reveal="scale"
          className="surface surface-deep relative overflow-hidden rounded-3xl px-6 py-12 sm:px-12 sm:py-14 lg:px-16"
        >
          <svg
            className="spin-slow pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 text-white/10"
            viewBox="0 0 400 400"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="200"
              cy="200"
              r="160"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx="200"
              cy="200"
              r="110"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="6 10"
            />
          </svg>
          <div className="relative grid gap-10 lg:grid-cols-5 lg:items-center">
            <div className="lg:col-span-3">
              <h2
                id="cta-title"
                className="text-3xl font-bold text-white! sm:text-4xl"
              >
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-lg text-white/75">{intro}</p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-2">
              <ButtonLink
                href="/contact?type=independent"
                variant="inverse"
                size="lg"
                arrow
              >
                I run an independent practice
              </ButtonLink>
              <ButtonLink
                href="/contact?type=organization"
                size="lg"
                arrow
                className="border border-white/30 bg-transparent! hover:bg-white/10!"
              >
                I represent a larger organization
              </ButtonLink>
              {site.contact.phone && (
                <p className="mt-2 text-center text-sm text-white/70">
                  Or call us at{" "}
                  <a
                    href={telHref(site.contact.phone)}
                    className="font-semibold text-white underline-offset-4 hover:underline"
                  >
                    {site.contact.phone}
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
