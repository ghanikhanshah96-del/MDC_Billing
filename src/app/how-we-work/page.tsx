import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { RevenueCycleDiagram } from "@/components/sections/RevenueCycleDiagram";
import { Section, SectionHeading } from "@/components/ui/Section";
import {
  engagementSteps,
  principles,
  revenueCycleStages,
} from "@/content/process";
import { Icon } from "@/lib/icons";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How We Work",
  description:
    "How a Medvanta engagement runs: introductory conversation, workflow review, proposal, onboarding and ongoing revenue cycle management.",
  path: "/how-we-work",
});

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title="A transparent, step-by-step engagement"
        intro="Outsourcing part of your revenue cycle should feel controlled, not risky. Here is exactly how we get started and how we work together afterwards."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "How We Work" }]}
      />

      <Section labelledBy="steps-title">
        <SectionHeading
          id="steps-title"
          eyebrow="Engagement"
          title="Five steps to getting started"
        />
        <ol
          data-reveal-stagger
          className="relative mt-12 space-y-8 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-px before:bg-line sm:before:left-6"
        >
          {engagementSteps.map((step, i) => (
            <li key={step.title} className="relative flex gap-6 sm:gap-8">
              <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-deep font-display font-bold text-white ring-8 ring-white sm:h-12 sm:w-12">
                {i + 1}
              </span>
              <div className="max-w-2xl pt-1.5 sm:pt-2.5">
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="mt-2">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="aqua" labelledBy="cycle-title">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <RevenueCycleDiagram className="order-2 mx-auto w-full max-w-md lg:order-1" />
          <div className="order-1 lg:order-2">
            <SectionHeading
              id="cycle-title"
              eyebrow="The revenue cycle"
              title="Where we fit in your workflow"
              intro="We can take responsibility for any of these stages, or all of them, depending on the scope we agree."
            />
            <dl className="mt-8 space-y-4">
              {revenueCycleStages.map((s) => (
                <div
                  key={s.label}
                  className="flex gap-4 border-b border-deep/10 pb-4 last:border-0"
                >
                  <dt className="w-24 shrink-0 font-display font-bold text-deep">
                    {s.label}
                  </dt>
                  <dd>{s.short}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section labelledBy="principles-title">
        <SectionHeading
          id="principles-title"
          eyebrow="Principles"
          title="What working with us looks like"
        />
        <ul data-reveal-stagger className="mt-10 grid gap-6 sm:grid-cols-2">
          {principles.map((p) => {
            return (
              <li
                key={p.title}
                className="flex gap-5 rounded-2xl border border-line p-6 sm:p-8"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-aqua text-teal-700">
                  <Icon name={p.icon} className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{p.title}</h3>
                  <p className="mt-1.5">{p.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <CtaBand title="Ready for the first conversation?" />
    </>
  );
}
