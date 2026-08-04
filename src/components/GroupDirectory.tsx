"use client";

import { useMemo, useState } from "react";
import type { SmallGroup } from "@/data/types";
import { clsx } from "@/lib/clsx";
import { SmallGroupCard } from "./SmallGroupCard";
import {
  GroupFilterModal,
  applyFilters,
  countActiveFilters,
  type GroupFilters,
} from "./GroupFilterModal";
import { JoinGroupModal } from "./JoinGroupModal";

const defaultFilters: GroupFilters = { type: "all", format: "all" };

export function GroupDirectory({ groups }: { groups: SmallGroup[] }) {
  const [filters, setFilters] = useState<GroupFilters>(defaultFilters);
  const [draftFilters, setDraftFilters] = useState<GroupFilters>(defaultFilters);
  const [filterOpen, setFilterOpen] = useState(false);
  const [joinGroup, setJoinGroup] = useState<SmallGroup | null>(null);

  const filtered = useMemo(() => applyFilters(groups, filters), [groups, filters]);
  const activeCount = countActiveFilters(filters);

  function openFilters() {
    setDraftFilters(filters);
    setFilterOpen(true);
  }

  function applyFilterChanges() {
    setFilters(draftFilters);
    setFilterOpen(false);
  }

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-sm font-bold uppercase tracking-widest text-steel/60">
          Directorio
        </h2>
        <button
          type="button"
          onClick={openFilters}
          className="relative rounded-full bg-petrol px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wide text-cream transition-colors hover:bg-petrol-dark"
        >
          Filtros
          {activeCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-petrol">
              {activeCount}
            </span>
          )}
        </button>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 space-y-4">
          {filtered.map((group) => (
            <SmallGroupCard
              key={group._id}
              group={group}
              onJoin={setJoinGroup}
            />
          ))}
        </div>
      ) : (
        <p className={clsx("mt-8 text-center text-lg text-steel")}>
          No hay grupos que coincidan con los filtros seleccionados.
        </p>
      )}

      <GroupFilterModal
        open={filterOpen}
        filters={draftFilters}
        onChange={setDraftFilters}
        onClose={() => setFilterOpen(false)}
        onApply={applyFilterChanges}
      />

      <JoinGroupModal group={joinGroup} onClose={() => setJoinGroup(null)} />
    </>
  );
}
