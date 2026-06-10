import React from 'react';
import { CalendarDays } from 'lucide-react';

interface DateRangePickerProps {
  value: 'week' | 'month' | 'year' | 'all';
  onChange: (val: 'week' | 'month' | 'year' | 'all') => void;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({ value, onChange }) => {
  const options: { label: string; value: typeof value }[] = [
    { label: 'Last 7 Days', value: 'week' },
    { label: 'This Month', value: 'month' },
    { label: 'This Year', value: 'year' },
    { label: 'All Time', value: 'all' },
  ];

  return (
    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 mr-1">
        <CalendarDays className="h-4 w-4 text-indigo-500" />
        <span>Date Fit:</span>
      </div>
      <div className="inline-flex rounded-xl bg-gray-50 p-1 border border-gray-100/80">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`chip-hover rounded-lg px-3 py-1.5 text-xs font-semibold tracking-tight ${
              value === opt.value
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-gray-500 hover:bg-white/60 hover:text-gray-900'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
};
