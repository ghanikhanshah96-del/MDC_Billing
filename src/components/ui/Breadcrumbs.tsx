import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({
  items,
  tone = "light",
}: {
  items: Crumb[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-sm ${dark ? "text-white/70" : "text-slate"}`}
      >
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {i > 0 && (
              <ChevronRight
                className={`h-3.5 w-3.5 ${dark ? "text-white/40" : "text-slate/60"}`}
                aria-hidden="true"
              />
            )}
            {item.href ? (
              <Link
                href={item.href}
                className={`underline-offset-4 hover:underline ${dark ? "hover:text-white" : "hover:text-deep"}`}
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className={`font-medium ${dark ? "text-white" : "text-deep"}`}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
