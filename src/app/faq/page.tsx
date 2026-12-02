import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Section } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { faqGroups } from "@/content/faqs";
import { publishedServices } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Medvanta's revenue cycle management services, onboarding, systems, reporting and pricing.",
  path: "/faq",
});

export default function FaqPage() {
  const serviceGroups = publishedServices
    .filter((s) => s.faqs.length > 0)
    .map((s) => ({ id: s.slug, title: s.shortTitle, items: s.faqs }));
  const groups = [...faqGroups, ...serviceGroups];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) =>
      g.items.map((i) => ({
        "@type": "Question",
        name: i.q,
        acceptedAnswer: { "@type": "Answer", text: i.a },
      })),
    ),
  };

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        intro="Straight answers to the questions practices most often ask before working with a revenue cycle partner."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />

      <Section>
        <div data-reveal-stagger className="grid gap-10 lg:grid-cols-12">
          <nav aria-label="FAQ topics" className="lg:col-span-3">
            <ul className="flex flex-wrap gap-2 lg:sticky lg:top-28 lg:flex-col lg:gap-1">
              {groups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="block rounded-full border border-line px-4 py-2 text-sm font-medium text-deep hover:bg-mist lg:rounded-lg lg:border-0 lg:px-3"
                  >
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-12 lg:col-span-9">
            {groups.map((g) => (
              <section
                key={g.id}
                id={g.id}
                aria-labelledby={`${g.id}-h`}
                className="scroll-mt-28"
              >
                <h2 id={`${g.id}-h`} className="mb-5 text-2xl font-bold">
                  {g.title}
                </h2>
                <Accordion items={g.items} />
              </section>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        title="Have a question we didn't answer?"
        intro="Send us a short enquiry and we will get back to you."
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
