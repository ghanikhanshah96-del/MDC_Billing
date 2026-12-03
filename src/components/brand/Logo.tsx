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
      <rect width="40" height="40" rx="11" fill={tile} />
      <path
        d="M11 15 18.6 27.6 28.4 12.2"
        fill="none"
        stroke={stroke}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="28.4"
        cy="12.2"
        r="3.7"
        fill="#62AAA5"
        stroke={tile}
        strokeWidth="1.6"
      />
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
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span
        className={cn(
          "whitespace-nowrap font-display text-[1.375rem] font-extrabold tracking-[0.12em]",
          tone === "light" ? "text-deep" : "text-white",
        )}
      >
        MEDVANTA
      </span>
      <span
        className={cn(
          "mt-[5px] whitespace-nowrap font-display text-[0.5625rem] font-bold tracking-[0.155em]",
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
  const classes = cn("inline-flex shrink-0 items-center gap-2.5", className);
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
