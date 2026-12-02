import { PageHero } from "@/components/sections/PageHero";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { RevenueCycleDiagram } from "@/components/sections/RevenueCycleDiagram";
import { Section, SectionHeading } from "@/components/ui/Section";
import { OwnerNote } from "@/components/ui/OwnerNote";
import { publishedServices } from "@/content/services";
import { revenueCycleStages } from "@/content/process";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Revenue Cycle Management Services",
  description:
    "Medical billing, coding, credentialing, denial management, A/R follow-up, eligibility verification and practice support for US healthcare providers.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Revenue cycle management, your way"
        intro="Choose complete revenue cycle management or the individual services your practice needs. Every engagement is scoped around your systems, specialty and team."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <Section labelledBy="all-services">
        <h2 id="all-services" className="sr-only">
          All services
        </h2>
        <OwnerNote>
          Service list is the proposed scope from Brief §4. Confirm what is
          available at launch.
        </OwnerNote>
        <ul
          data-reveal-stagger
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {publishedServices.map((s) => (
            <li key={s.slug}>
              <ServiceCard service={s} />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="aqua" labelledBy="cycle-title">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              id="cycle-title"
              eyebrow="Complete RCM"
              title="How the pieces fit together"
              intro="Each stage of the revenue cycle affects the next. A missed eligibility check becomes a denial; an unworked denial becomes aged A/R. Managing the stages together keeps revenue moving."
            />
            <ol data-reveal-stagger className="mt-8 grid gap-3 sm:grid-cols-2">
              {revenueCycleStages.map((s, i) => (
                <li key={s.label} className="rounded-xl bg-white p-4">
                  <span className="font-display text-xs font-bold text-teal-700">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="font-display font-bold text-deep">{s.label}</p>
                  <p className="text-sm">{s.short}</p>
                </li>
              ))}
            </ol>
          </div>
          <RevenueCycleDiagram className="mx-auto w-full max-w-md" />
        </div>
      </Section>

      <CtaBand
        title="Not sure which services you need?"
        intro="Share a few details about your practice and we will recommend a starting point."
      />
    </>
  );
}
