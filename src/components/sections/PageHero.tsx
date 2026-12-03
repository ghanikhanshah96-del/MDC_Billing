import type React from "react";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Section";

/** Hero used at the top of inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="surface surface-hero relative overflow-hidden border-b border-line">
      {/* Quiet decorative arcs echoing the revenue-cycle motif */}
      <svg
        className="spin-slow pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] text-teal/25"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="200"
          cy="200"
          r="150"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="200"
          cy="200"
          r="110"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 8"
        />
        <circle
          cx="200"
          cy="200"
          r="190"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      <Container className="relative py-14 sm:py-16 lg:py-20">
        {breadcrumbs && (
          <div className="enter">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}
        <div className="mt-6 max-w-3xl">
          {eyebrow && (
            <p
              className="eyebrow enter"
              style={{ "--d": "60ms" } as React.CSSProperties}
            >
              {eyebrow}
            </p>
          )}
          <h1
            className="enter mt-3 text-4xl font-extrabold sm:text-5xl"
            style={{ "--d": "120ms" } as React.CSSProperties}
          >
            {title}
          </h1>
          {intro && (
            <div
              className="enter mt-5 text-lg leading-relaxed text-slate sm:text-xl"
              style={{ "--d": "200ms" } as React.CSSProperties}
            >
              {intro}
            </div>
          )}
          {children && (
            <div
              className="enter mt-8"
              style={{ "--d": "280ms" } as React.CSSProperties}
            >
              {children}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
