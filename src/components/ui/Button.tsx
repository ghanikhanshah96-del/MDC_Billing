import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "inverse" | "outlineLight";
type Size = "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-[var(--ease-calm)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 text-center leading-snug max-w-full";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white shadow-[0_6px_18px_-10px_rgb(23_74_120/0.6)] hover:bg-deep hover:shadow-[0_10px_24px_-12px_rgb(23_74_120/0.7)]",
  secondary:
    "border border-deep/20 bg-white text-deep hover:border-deep/40 hover:bg-mist",
  ghost: "text-brand-600 hover:text-deep px-0!",
  inverse:
    "bg-white text-deep shadow-[0_8px_24px_-12px_rgb(0_0_0/0.45)] hover:bg-aqua",
  outlineLight:
    "border border-white/35 bg-white/5 text-white hover:border-white/60 hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 py-2.5 text-[0.9375rem]",
  lg: "min-h-12 px-6 py-3 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: Pick<CommonProps, "variant" | "size" | "className">) {
  return cn(base, variants[variant], sizes[size], className);
}

export function ButtonLink({
  href,
  variant,
  size,
  arrow,
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link
      href={href}
      className={buttonClasses({ variant, size, className })}
      {...rest}
    >
      {children}
      {arrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

export function Button({
  variant,
  size,
  arrow,
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={buttonClasses({ variant, size, className })} {...rest}>
      {children}
      {arrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
          aria-hidden="true"
        />
      )}
    </button>
  );
}
