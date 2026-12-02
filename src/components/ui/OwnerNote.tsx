import type { ReactNode } from "react";
import { CircleAlert } from "lucide-react";

/**
 * Internal "owner confirmation" marker (Brief v0.1, section 7).
 *
 * Renders ONLY when NEXT_PUBLIC_SHOW_OWNER_NOTES === "true" (set in
 * .env.development). It never appears on the production site, so draft notes
 * are never published as live copy.
 */
export function OwnerNote({ children }: { children: ReactNode }) {
  if (process.env.NEXT_PUBLIC_SHOW_OWNER_NOTES !== "true") return null;
  return (
    <aside
      className="my-4 flex gap-3 rounded-xl border border-dashed border-amber-500/60 bg-amber-50 p-4 text-sm text-amber-900"
      data-owner-note
    >
      <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div>
        <strong className="font-semibold">
          Owner confirmation needed (hidden in production):{" "}
        </strong>
        {children}
      </div>
    </aside>
  );
}
