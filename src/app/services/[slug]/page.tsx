import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { getService, publishedServices } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { Icon } from "@/lib/icons";
import { site } from "@/content/site";

export function generateStaticParams() {
  return publishedServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = publishedServices
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    serviceType: "Revenue cycle management",
    areaServed: { "@type": "Country", name: "United States" },
    provider: {
      "@type": "Organization",
      name: "Medvanta Healthcare Solutions",
      url: site.url,
    },
  };

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.title}
        intro={service.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink
            href={`/contact?service=${service.slug}`}
            size="lg"
            variant="inverse"
            arrow
          >
            Discuss {service.shortTitle.toLowerCase()}
          </ButtonLink>
          <ButtonLink href="/services" size="lg" variant="outlineLight">
            All services
          </ButtonLink>
        </div>
      </PageHero>

      <Section labelledBy="includes-title">
        <div data-reveal-stagger className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-aqua text-teal-700">
              <Icon
                name={service.icon}
                className="h-7 w-7"
                aria-hidden="true"
              />
            </span>
            <SectionHeading
              id="includes-title"
              className="mt-6"
              title="What's included"
              intro="The scope is agreed with you. These are the typical components."
            />
          </div>
          <ul
            data-reveal-stagger
            className="grid gap-4 sm:grid-cols-2 lg:col-span-8"
          >
            {service.includes.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-line p-6"
              >
                <h3 className="flex items-center gap-2.5 text-lg font-bold">
                  <Check
                    className="h-5 w-5 shrink-0 text-teal-700"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.9375rem]">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="aqua" labelledBy="fit-title">
        <div data-reveal-stagger className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 sm:p-10">
            <h2 id="fit-title" className="text-2xl font-bold">
              A good fit when…
            </h2>
            <ul className="mt-6 space-y-3.5">
              {service.goodFitWhen.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-teal-700"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-6 sm:p-10">
            <h2 className="text-2xl font-bold">How it works</h2>
            <ol className="mt-6 space-y-5">
              {service.howItWorks.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-deep font-display text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {service.faqs.length > 0 && (
        <Section labelledBy="service-faq-title">
          <div data-reveal-stagger className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                id="service-faq-title"
                eyebrow="FAQ"
                title={`${service.shortTitle} questions`}
              />
            </div>
            <div className="lg:col-span-8">
              <Accordion items={service.faqs} />
            </div>
          </div>
        </Section>
      )}

      <Section tone="mist" labelledBy="related-title">
        <SectionHeading id="related-title" title="Related services" />
        <ul
          data-reveal-stagger
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {related.map((s) => (
            <li key={s.slug}>
              <ServiceCard service={s} />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
