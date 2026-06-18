import clsx from 'clsx';
import type { TodoFilter } from '@/types';

type TodoFiltersProps = {
  filter: TodoFilter;
  onChange: (f: TodoFilter) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
};

const FILTERS: { key: TodoFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

export default function TodoFilters({
  filter,
  onChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-2 text-sm">
      <span className="text-gray-500">
        {activeCount} {activeCount === 1 ? 'item' : 'items'} left
      </span>
      <div className="flex items-center gap-1 bg-white rounded-lg p-1 border border-gray-100 shadow-sm">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => onChange(f.key)}
            className={clsx(
              'px-3 py-1 rounded-md font-medium transition',
              filter === f.key
                ? 'bg-brand text-white'
                : 'text-gray-500 hover:text-gray-800'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={onClearCompleted}
        disabled={completedCount === 0}
        className="text-gray-500 hover:text-red-500 disabled:opacity-40 disabled:cursor-not-allowed transition self-start sm:self-auto"
      >
        Clear completed
      </button>
    </div>
  );
}
