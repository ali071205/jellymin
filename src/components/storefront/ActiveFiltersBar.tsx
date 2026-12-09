"use client";

import { X } from "lucide-react";

export interface ActiveFilterChip {
  id: string;
  label: string;
  onRemove: () => void;
}

interface ActiveFiltersBarProps {
  filters: ActiveFilterChip[];
  onClearAll?: () => void;
}

export function ActiveFiltersBar({
  filters,
  onClearAll,
}: ActiveFiltersBarProps) {
  if (filters.length === 0) return null;

  return (
    <div
      className="active-filter-row"
      role="region"
      aria-label="Active filters"
      data-testid="active-filters-bar"
    >
      {filters.map((item) => (
        <button
          key={item.id}
          type="button"
          className="active-filter-chip"
          onClick={item.onRemove}
          aria-label={`Remove ${item.label}`}
        >
          <span>{item.label}</span>
          <X size={13} />
        </button>
      ))}

      {filters.length > 1 && onClearAll && (
        <button
          type="button"
          className="active-filter-clear-all"
          onClick={onClearAll}
        >
          Clear all
        </button>
      )}
    </div>
  );
}
