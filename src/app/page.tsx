import type React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { OwnerNote } from "@/components/ui/OwnerNote";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { RevenueCycleDiagram } from "@/components/sections/RevenueCycleDiagram";
import { publishedServices } from "@/content/services";
import { audiences } from "@/content/audiences";
import { engagementSteps, principles } from "@/content/process";
import { faqGroups } from "@/content/faqs";
import { Icon } from "@/lib/icons";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function HomePage() {
  const featuredFaqs = faqGroups.flatMap((g) => g.items).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="surface surface-hero relative overflow-hidden">
        <div
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgb(98_170_165/0.25),transparent_65%)]"
        />
        <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:py-24">
          <div className="lg:col-span-7">
            <p className="eyebrow enter">
              Revenue cycle management · United States
            </p>
            <h1
              style={d(90)}
              className="enter mt-4 text-[2.5rem] font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.6rem]"
            >
              Steady revenue, so your practice can focus on care.
            </h1>
            <p
              style={d(180)}
              className="enter mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl"
            >
              Medvanta Healthcare Solutions manages the revenue cycle for US
              healthcare providers, from medical billing and coding to
              credentialing, denial management and A/R follow-up.
            </p>
            <div
              style={d(270)}
              className="enter mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <ButtonLink href="/contact" size="lg" variant="inverse" arrow>
                Request a consultation
              </ButtonLink>
              <ButtonLink href="/services" size="lg" variant="outlineLight">
                Explore our services
              </ButtonLink>
            </div>
            <ul
              style={d(360)}
              className="enter mt-10 grid gap-3 text-[0.9375rem] text-white/85 sm:grid-cols-2"
            >
              {[
                "Independent practices to medical groups",
                "Single services or full RCM",
                "Work within your existing systems",
                "Clear, regular reporting",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal/25 text-teal-300">
                    <Check
                      className="h-3.5 w-3.5"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="mx-auto w-full max-w-[19rem] sm:max-w-md lg:col-span-5 lg:max-w-none">
            <RevenueCycleDiagram className="float-slow" />
          </div>
        </Container>
      </section>

      {/* Audience quick paths */}
      <section
        aria-labelledby="audience-title"
        className="border-y border-line bg-white"
      >
        <Container className="py-10">
          <h2
            id="audience-title"
            className="text-center font-display text-sm font-bold uppercase tracking-[0.14em] text-slate!"
          >
            Support for practices and organizations of every size
          </h2>
          <ul
            data-reveal-stagger
            className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {audiences.map((a) => {
              return (
                <li key={a.id}>
                  <Link
                    href={`/who-we-serve#${a.id}`}
                    className="group flex items-center gap-3 rounded-xl border border-line p-4 transition-colors hover:border-brand/40 hover:bg-mist"
                  >
                    <Icon
                      name={a.icon}
                      className="h-6 w-6 shrink-0 text-teal-700"
                      aria-hidden="true"
                    />
                    <span className="font-semibold text-deep">{a.title}</span>
                    <ArrowRight
                      className="ml-auto h-4 w-4 text-slate transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Services */}
      <Section tone="mist" labelledBy="services-title">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-title"
            eyebrow="Services"
            title="Revenue cycle services, connected end to end"
            intro="Engage us for the complete revenue cycle, or only for the parts where you need help most."
          />
          <ButtonLink href="/services" variant="ghost" arrow>
            All services
          </ButtonLink>
        </div>
        <OwnerNote>
          Confirm which services are delivered at launch. Unconfirmed services
          can be hidden by setting <code>published: false</code> in{" "}
          <code>src/content/services.ts</code>.
        </OwnerNote>
        <ul
          data-reveal-stagger
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {publishedServices.map((s) => (
            <li key={s.slug}>
              <ServiceCard service={s} />
            </li>
          ))}
          <li className="flex flex-col justify-center rounded-[var(--radius-card)] border border-dashed border-deep/25 p-6">
            <h3 className="text-xl font-bold">Not sure where to start?</h3>
            <p className="mt-2 text-[0.9375rem]">
              Tell us what is happening in your practice and we will suggest
              where to focus first.
            </p>
            <ButtonLink
              href="/contact"
              variant="ghost"
              arrow
              className="mt-4 self-start"
            >
              Talk to us
            </ButtonLink>
          </li>
        </ul>
      </Section>

      {/* Two pathways */}
      <Section labelledBy="pathways-title">
        <SectionHeading
          id="pathways-title"
          eyebrow="Who we serve"
          title="The right level of support, whatever your size"
          align="center"
        />
        <div data-reveal-stagger className="mt-12 grid gap-6 lg:grid-cols-2">
          {[
            {
              title: "Independent physicians and smaller practices",
              body: "A dependable billing partner without the cost of building an in-house team. Direct communication and simple reporting.",
              points: [
                "Solo and small group practices",
                "Startup practices and new providers",
                "Clinics with stretched front-desk teams",
              ],
              href: "/contact?type=independent",
              cta: "Start an enquiry for your practice",
            },
            {
              title: "Multi-specialty practices and larger organizations",
              body: "Extra RCM capacity on defined workstreams, alongside your internal teams, with documented processes and accountability.",
              points: [
                "Multi-provider and multi-specialty groups",
                "Medical groups and healthcare organizations",
                "A/R or denial backlogs that need focused work",
              ],
              href: "/contact?type=organization",
              cta: "Start an enquiry for your organization",
            },
          ].map((p) => (
            <article
              key={p.title}
              className="flex flex-col rounded-3xl border border-line bg-white p-6 sm:p-10"
            >
              <h3 className="text-2xl font-bold">{p.title}</h3>
              <p className="mt-3">{p.body}</p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-teal-700"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    {pt}
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={p.href}
                variant="secondary"
                arrow
                className="mt-8 self-start"
              >
                {p.cta}
              </ButtonLink>
            </article>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section tone="deep" labelledBy="process-title">
        <div data-reveal-stagger className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="process-title"
              eyebrow="How we work"
              title="A clear path from first call to steady operations"
              intro="Every engagement follows the same transparent steps, so you know what to expect."
              tone="dark"
            />
            <ButtonLink
              href="/how-we-work"
              variant="outlineLight"
              arrow
              className="mt-6"
            >
              See how we work
            </ButtonLink>
          </div>
          <ol data-reveal-stagger className="grid gap-4 lg:col-span-8">
            {engagementSteps.map((step, i) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-2xl bg-white p-5 text-slate shadow-[0_12px_32px_-18px_rgb(0_0_0/0.5)] sm:gap-5 sm:p-6"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-deep font-display text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="mt-1 text-[0.9375rem]">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Principles */}
      <Section tone="aqua" labelledBy="principles-title">
        <SectionHeading
          id="principles-title"
          eyebrow="Our approach"
          title="How we work with every client"
          align="center"
        />
        <ul
          data-reveal-stagger
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {principles.map((p) => {
            return (
              <li
                key={p.title}
                className="rounded-2xl border border-white bg-white/80 p-6 shadow-soft"
              >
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
        <OwnerNote>
          Space reserved for genuine testimonials, case studies or credentials
          once approved for publication. None are shown until supplied (Brief
          §7).
        </OwnerNote>
      </Section>

      {/* FAQ preview */}
      <Section labelledBy="faq-title">
        <div data-reveal-stagger className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="faq-title"
              eyebrow="FAQ"
              title="Common questions"
            />
            <ButtonLink href="/faq" variant="ghost" arrow className="mt-6">
              View all FAQs
            </ButtonLink>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={featuredFaqs} />
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
