"use client";

import type { SmallGroupFormat, SmallGroupType } from "@/data/types";
import { clsx } from "@/lib/clsx";
import { formatLabels, typeLabels } from "@/lib/smallGroups";

export interface GroupFilters {
  type: SmallGroupType | "all";
  format: SmallGroupFormat | "all";
}

interface GroupFilterModalProps {
  open: boolean;
  filters: GroupFilters;
  onChange: (filters: GroupFilters) => void;
  onClose: () => void;
  onApply: () => void;
}

function FilterSelect<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <label className="block">
      <span className="font-display text-sm font-bold uppercase tracking-wide text-petrol">
        {label}
      </span>
      <div className="relative mt-2">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
          className="w-full appearance-none border-b border-petrol/20 bg-transparent py-3 pr-8 font-sans text-base text-steel focus:border-petrol focus:outline-none"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <svg
          className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-steel"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </label>
  );
}

export function GroupFilterModal({
  open,
  filters,
  onChange,
  onClose,
  onApply,
}: GroupFilterModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button
        type="button"
        className="absolute inset-0 bg-petrol-dark/60 backdrop-blur-sm"
        aria-label="Cerrar filtros"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-modal-title"
        className="relative z-10 w-full max-w-md rounded-t-2xl bg-white p-6 shadow-xl sm:rounded-2xl sm:p-8"
      >
        <h2
          id="filter-modal-title"
          className="font-display text-sm font-bold uppercase tracking-widest text-gold"
        >
          Filtrar
        </h2>

        <div className="mt-6 space-y-6">
          <FilterSelect
            label="Tipo"
            value={filters.type}
            options={[
              { value: "all", label: "Todos" },
              { value: "matrimonios", label: typeLabels.matrimonios },
              { value: "mujeres", label: typeLabels.mujeres },
            ]}
            onChange={(type) => onChange({ ...filters, type })}
          />
          <FilterSelect
            label="Formato"
            value={filters.format}
            options={[
              { value: "all", label: "Todos" },
              { value: "presencial", label: formatLabels.presencial },
              { value: "online", label: formatLabels.online },
            ]}
            onChange={(format) => onChange({ ...filters, format })}
          />
        </div>

        <div className="mt-8 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full border-2 border-steel/30 py-3 font-display text-sm font-bold uppercase tracking-wide text-steel transition-colors hover:border-steel hover:bg-steel/5"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={onApply}
            className="flex-1 rounded-full bg-petrol py-3 font-display text-sm font-bold uppercase tracking-wide text-cream transition-colors hover:bg-petrol-dark"
          >
            Filtrar
          </button>
        </div>
      </div>
    </div>
  );
}

export function applyFilters(
  groups: import("@/data/types").SmallGroup[],
  filters: GroupFilters
) {
  return groups.filter((group) => {
    if (filters.type !== "all" && group.type !== filters.type) return false;
    if (filters.format !== "all" && group.format !== filters.format) return false;
    return true;
  });
}

export function countActiveFilters(filters: GroupFilters) {
  return (filters.type !== "all" ? 1 : 0) + (filters.format !== "all" ? 1 : 0);
}
