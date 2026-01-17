import { Search, X } from 'lucide-react';
import { Priority } from '@/types/task';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

type FilterOption = 'all' | Priority;

interface TaskFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeFilter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
  counts: Record<FilterOption, number>;
}

const filters: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

export function TaskFilters({ 
  searchQuery, 
  onSearchChange, 
  activeFilter, 
  onFilterChange,
  counts 
}: TaskFiltersProps) {
  return (
    <div className="space-y-3">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks..."
          className="pl-10 pr-10 h-10 bg-card border-border focus:border-primary transition-colors"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-muted flex items-center justify-center hover:bg-muted-foreground/20 transition-colors"
          >
            <X className="w-3 h-3 text-muted-foreground" />
          </button>
        )}
      </div>

      {/* Priority Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            className={cn(
              'px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap flex items-center gap-1.5',
              activeFilter === filter.value
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            )}
          >
            {filter.value !== 'all' && (
              <span className={cn(
                'w-2 h-2 rounded-full',
                filter.value === 'high' && 'bg-priority-high',
                filter.value === 'medium' && 'bg-priority-medium',
                filter.value === 'low' && 'bg-priority-low',
                activeFilter === filter.value && 'opacity-80'
              )} />
            )}
            {filter.label}
            <span className={cn(
              'text-xs px-1.5 py-0.5 rounded-full min-w-[20px]',
              activeFilter === filter.value
                ? 'bg-primary-foreground/20 text-primary-foreground'
                : 'bg-muted text-muted-foreground'
            )}>
              {counts[filter.value]}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
