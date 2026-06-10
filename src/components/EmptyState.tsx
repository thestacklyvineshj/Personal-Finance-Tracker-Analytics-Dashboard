import React from 'react';
import { PackageOpen, Sparkles } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  onClearFilters?: () => void;
  actionLabel?: string;
  onActionClick?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  onClearFilters,
  actionLabel,
  onActionClick,
}) => {
  return (
    <div className="card-hover flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center shadow-sm">
      <div className="brand-logo-hover relative flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-500 mb-4">
        <PackageOpen className="h-7 w-7" />
        <Sparkles className="absolute -top-1 -right-1 h-3.5 w-3.5 text-indigo-400" />
      </div>

      <h3 className="text-base font-semibold text-gray-900 leading-tight mb-1">{title}</h3>
      <p className="max-w-md text-xs leading-normal text-gray-400 mb-6">{description}</p>

      {/* Conditional Buttons */}
      <div className="flex items-center gap-3">
        {onClearFilters && (
          <button
            onClick={onClearFilters}
            className="btn-secondary-hover rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          >
            Clear Active Filters
          </button>
        )}

        {actionLabel && onActionClick && (
          <button
            onClick={onActionClick}
            className="btn-primary-hover rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
};
