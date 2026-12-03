import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { audiences } from "@/content/audiences";
import { Icon } from "@/lib/icons";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Who We Serve",
  description:
    "Revenue cycle support for independent physicians, clinics and group practices, multi-specialty practices and larger healthcare organizations in the US.",
  path: "/who-we-serve",
});

export default function WhoWeServePage() {
  return (
    <>
      <PageHero
        eyebrow="Who we serve"
        title="Built for practices and organizations of every size"
        intro="A solo physician and a multi-specialty medical group face different revenue-cycle challenges. We shape our support around the way you operate."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Who We Serve" }]}
      >
        <nav aria-label="Jump to section">
          <ul className="flex flex-wrap gap-2">
            {audiences.map((a) => (
              <li key={a.id}>
                <a
                  href={`#${a.id}`}
                  className="inline-block rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/15"
                >
                  {a.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {audiences.map((a, i) => {
        return (
          <Section
            key={a.id}
            id={a.id}
            tone={i % 2 === 0 ? "white" : "mist"}
            labelledBy={`${a.id}-title`}
          >
            <div
              data-reveal-stagger
              className="grid gap-10 lg:grid-cols-12 lg:items-start"
            >
              <div className="lg:col-span-5">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-aqua text-teal-700">
                  <Icon name={a.icon} className="h-7 w-7" aria-hidden="true" />
                </span>
                <h2
                  id={`${a.id}-title`}
                  className="mt-6 text-3xl font-bold sm:text-4xl"
                >
                  {a.title}
                </h2>
                <p className="mt-4 text-lg">{a.summary}</p>
                <ButtonLink
                  href={`/contact?type=${a.enquiryType}`}
                  arrow
                  className="mt-8"
                >
                  Start an enquiry
                </ButtonLink>
              </div>
              <div data-reveal-stagger className="grid gap-5 lg:col-span-7">
                <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
                  <h3 className="text-lg font-bold">Common challenges</h3>
                  <ul className="mt-4 space-y-3">
                    {a.challenges.map((c) => (
                      <li key={c} className="flex items-start gap-3">
                        <span
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                          aria-hidden="true"
                        />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="surface surface-deep overflow-hidden rounded-2xl p-6 text-white/85 sm:p-8">
                  <h3 className="flex items-center gap-2 text-lg font-bold text-white!">
                    <Check
                      className="h-5 w-5 text-teal"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    How Medvanta helps
                  </h3>
                  <p className="mt-3">{a.howWeHelp}</p>
                </div>
              </div>
            </div>
          </Section>
        );
      })}

      <CtaBand />
    </>
  );
}
