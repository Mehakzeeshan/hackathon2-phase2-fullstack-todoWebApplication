import React from 'react';
import { Button } from '@/components/ui/button';

interface FilterBarProps {
  currentFilter: 'all' | 'pending' | 'completed';
  onFilterChange: (filter: 'all' | 'pending' | 'completed') => void;
  totalCount: number;
  completedCount: number;
  pendingCount: number;
}

const FilterBar: React.FC<FilterBarProps> = ({
  currentFilter,
  onFilterChange,
  totalCount,
  completedCount,
  pendingCount,
}) => {
  return (
    <div className="mb-6 flex flex-col items-center justify-between gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:flex-row">
      <div className="text-sm text-gray-600">
        Showing <span className="font-medium">{totalCount}</span> total tasks
        {currentFilter !== 'all' && (
          <>
            {' '}
            (<span className="font-medium">{currentFilter === 'completed' ? completedCount : pendingCount}</span> {currentFilter})
          </>
        )}
      </div>
      
      <div className="flex space-x-2">
        <Button
          variant={currentFilter === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFilterChange('all')}
        >
          All
        </Button>
        <Button
          variant={currentFilter === 'pending' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFilterChange('pending')}
        >
          Pending
        </Button>
        <Button
          variant={currentFilter === 'completed' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFilterChange('completed')}
        >
          Completed
        </Button>
      </div>
    </div>
  );
};

export default FilterBar;