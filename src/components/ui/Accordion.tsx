import { Plus } from "lucide-react";

/**
 * Accessible FAQ accordion built on native <details>/<summary>:
 * keyboard-operable, works without JavaScript, and is searchable with Ctrl+F.
 */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {items.map((item) => (
        <details key={item.q} className="accordion-item group px-5 sm:px-6">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 font-display text-[1.0625rem] font-semibold text-deep [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-aqua text-deep transition-transform duration-200 group-open:rotate-45">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <p className="-mt-1 pb-5 pr-10 text-slate">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
