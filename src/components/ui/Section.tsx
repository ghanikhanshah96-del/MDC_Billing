import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}
    >
      {children}
    </div>
  );
}

type Tone = "white" | "aqua" | "mist" | "blend" | "deep";

const tones: Record<Tone, string> = {
  white: "surface surface-white",
  aqua: "surface surface-aqua",
  mist: "surface surface-mist",
  blend: "surface surface-blend",
  deep: "surface surface-deep text-white/80",
};

export function Section({
  tone = "white",
  id,
  className,
  containerClassName,
  labelledBy,
  children,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  containerClassName?: string;
  labelledBy?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "scroll-mt-24 py-16 sm:py-20 lg:py-24",
        tones[tone],
        className,
      )}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  align = "left",
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  id?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      data-reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className={cn("eyebrow", tone === "dark" && "text-teal!")}>
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          "mt-3 text-3xl font-bold sm:text-4xl",
          tone === "dark" && "text-white!",
        )}
      >
        {title}
      </h2>
      {intro && (
        <div
          className={cn(
            "mt-4 text-lg",
            tone === "dark" ? "text-white/75" : "text-slate",
          )}
        >
          {intro}
        </div>
      )}
    </div>
  );
}
