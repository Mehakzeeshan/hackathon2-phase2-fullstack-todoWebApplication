// src/components/todo/filter-tabs.tsx
import { FilterState } from "@/types";

interface FilterTabsProps {
  currentFilter: FilterState;
  onFilterChange: (filter: FilterState) => void;
}

export function FilterTabs({ currentFilter, onFilterChange }: FilterTabsProps) {
  const filters: { id: FilterState; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'active', label: 'Active' },
    { id: 'completed', label: 'Completed' },
  ];

  return (
    <div className="flex border-b mb-6">
      {filters.map((filter) => (
        <button
          key={filter.id}
          className={`pb-3 px-4 font-medium text-sm relative ${
            currentFilter === filter.id
              ? 'text-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
          onClick={() => onFilterChange(filter.id)}
        >
          {filter.label}
          {currentFilter === filter.id && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground rounded-t-full" />
          )}
        </button>
      ))}
    </div>
  );
}