import type { SmallGroup } from "@/data/types";
import { clsx } from "@/lib/clsx";
import { formatLabels, typeLabels } from "@/lib/smallGroups";

export function SmallGroupCard({
  group,
  onJoin,
}: {
  group: SmallGroup;
  onJoin: (group: SmallGroup) => void;
}) {
  return (
    <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-petrol/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-petrol sm:text-2xl">
              {group.name}
            </h3>
            <span className="shrink-0 rounded-full bg-cream px-3 py-1 text-xs font-semibold uppercase tracking-wide text-steel/70">
              {typeLabels[group.type]}
            </span>
          </div>

          <p className="mt-2 text-sm font-medium text-steel">
            Líder: {group.leaders}
          </p>

          {group.description && (
            <>
              <hr className="my-4 border-petrol/10" />
              <p className="text-sm leading-relaxed text-steel">{group.description}</p>
            </>
          )}

          <p className="mt-4 text-sm text-steel/80">
            {group.schedule} | {formatLabels[group.format]}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onJoin(group)}
          className={clsx(
            "shrink-0 self-end rounded-full bg-petrol px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-cream transition-colors hover:bg-petrol-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol focus-visible:ring-offset-2 sm:self-center"
          )}
        >
          Unirme
        </button>
      </div>
    </article>
  );
}
