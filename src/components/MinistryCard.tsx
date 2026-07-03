import type { Ministry } from "@/data/types";
import { getAccent } from "@/lib/accents";
import { ClockIcon } from "./icons";
import { clsx } from "@/lib/clsx";

export function MinistryCard({ ministry }: { ministry: Ministry }) {
  const accent = getAccent(ministry.accent);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-petrol/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <span className={clsx("absolute inset-x-0 top-0 h-1.5", accent.bg)} />
      <div
        className={clsx(
          "flex h-12 w-12 items-center justify-center rounded-xl font-display text-lg font-black text-white",
          accent.bg
        )}
        aria-hidden="true"
      >
        {ministry.name.charAt(0)}
      </div>
      <h3 className="mt-4 font-display text-xl font-bold leading-tight text-petrol">
        {ministry.name}
      </h3>
      {ministry.ageGroup && (
        <p className={clsx("mt-1 text-xs font-semibold uppercase tracking-wide", accent.text)}>
          {ministry.ageGroup}
        </p>
      )}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-steel">
        {ministry.description}
      </p>
      {ministry.schedule && (
        <p className="mt-4 flex items-center gap-2 border-t border-petrol/5 pt-4 text-sm font-medium text-steel">
          <ClockIcon className={clsx("h-4 w-4 shrink-0", accent.text)} />
          {ministry.schedule}
        </p>
      )}
    </article>
  );
}
