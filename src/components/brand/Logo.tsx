import Link from "next/link";
import { cn } from "@/lib/cn";

type Tone = "light" | "dark";

/**
 * Original Medvanta symbol: a "V" whose right stroke rises toward a teal point,
 * suggesting forward movement through the revenue cycle.
 * `tone="light"` is for light backgrounds, `tone="dark"` for dark ones.
 */
export function LogoMark({
  tone = "light",
  className,
}: {
  tone?: Tone;
  className?: string;
}) {
  const tile = tone === "light" ? "#174A78" : "#FFFFFF";
  const stroke = tone === "light" ? "#FFFFFF" : "#174A78";
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-10 w-10 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="40" height="40" rx="10" fill={tile} />
      <path
        d="M10.5 14.5 18.5 28.5 27 13.5"
        fill="none"
        stroke={stroke}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30.2" cy="9.6" r="2.9" fill="#62AAA5" />
    </svg>
  );
}

/** Unified wordmark: MEDVANTA with HEALTHCARE SOLUTIONS directly beneath. */
export function Wordmark({
  tone = "light",
  className,
}: {
  tone?: Tone;
  className?: string;
}) {
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span
        className={cn(
          "font-display text-[1.35rem] font-extrabold tracking-[0.08em]",
          tone === "light" ? "text-deep" : "text-white",
        )}
      >
        MEDVANTA
      </span>
      <span
        className={cn(
          "mt-1 font-display text-[0.56rem] font-semibold tracking-[0.3em]",
          tone === "light" ? "text-slate" : "text-white/75",
        )}
      >
        HEALTHCARE SOLUTIONS
      </span>
    </span>
  );
}

export function Logo({
  tone = "light",
  className,
  asLink = true,
}: {
  tone?: Tone;
  className?: string;
  asLink?: boolean;
}) {
  const content = (
    <>
      <LogoMark tone={tone} />
      <Wordmark tone={tone} />
    </>
  );
  const classes = cn("inline-flex items-center gap-3", className);
  if (!asLink) return <span className={classes}>{content}</span>;
  return (
    <Link
      href="/"
      className={classes}
      aria-label="Medvanta Healthcare Solutions, home"
    >
      {content}
    </Link>
  );
}
