import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Section, SectionHeading } from "@/components/ui/Section";
import { OwnerNote } from "@/components/ui/OwnerNote";
import { principles } from "@/content/process";
import { Icon } from "@/lib/icons";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Medvanta",
  description:
    "Medvanta Healthcare Solutions is a revenue cycle management company focused on healthcare providers in the United States.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A revenue cycle partner for US healthcare providers"
        intro="Medvanta Healthcare Solutions helps physicians, practices and healthcare organizations across the United States manage the business side of care, so clinical teams can stay focused on patients."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <Section labelledBy="mission-title">
        <div data-reveal-stagger className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="mission-title"
              eyebrow="What we do"
              title="Our focus"
            />
          </div>
          <div data-reveal className="prose-mv text-lg lg:col-span-7">
            <p>
              Getting paid for care involves many steps: verifying coverage,
              coding encounters, submitting claims, posting payments, working
              denials and following up on what is still outstanding. When any
              one of those steps slips, revenue slows down.
            </p>
            <p>
              Medvanta provides revenue cycle management services that cover
              these steps, either as a complete engagement or as individual
              services that support your existing team. We work with independent
              practices as well as larger medical groups, and we shape each
              engagement around the client’s systems, specialty and goals.
            </p>
            <OwnerNote>
              Add the approved company story here: founding background,
              leadership, team structure and any verified credentials or
              certifications. Do not publish years in business, team size or
              qualifications until confirmed (Brief §7, §10).
            </OwnerNote>
          </div>
        </div>
      </Section>

      <Section tone="mist" labelledBy="values-title">
        <SectionHeading
          id="values-title"
          eyebrow="Our approach"
          title="What clients can expect"
          align="center"
        />
        <ul
          data-reveal-stagger
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {principles.map((p) => {
            return (
              <li key={p.title} className="rounded-2xl bg-white p-6">
                <Icon
                  name={p.icon}
                  className="h-7 w-7 text-teal-700"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-[0.9375rem]">{p.detail}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section labelledBy="market-title">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            id="market-title"
            eyebrow="Market"
            title="Focused on the United States"
            align="center"
            intro="We serve healthcare providers in the United States and work with US payers, coding standards and revenue-cycle practices."
          />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
