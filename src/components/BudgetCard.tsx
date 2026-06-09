import React from 'react';
import { AlertCircle, Trash2, Edit2, ShieldCheck } from 'lucide-react';
import { ProgressBar } from './ProgressBar';
import { formatCurrency } from '../utils/formatCurrency';

interface BudgetCardProps {
  id: string;
  category: string;
  monthlyLimit: number;
  spent: number;
  percentage: number;
  isOverBudget: boolean;
  currency: string;
  onEdit: (cat: string, limit: number) => void;
  onDelete: (id: string) => void;
}

export const BudgetCard: React.FC<BudgetCardProps> = ({
  id,
  category,
  monthlyLimit,
  spent,
  percentage,
  isOverBudget,
  currency,
  onEdit,
  onDelete,
}) => {
  return (
    <div className={`relative flex flex-col rounded-2xl border bg-white p-5 shadow-sm transition-all hover:shadow-md ${
      isOverBudget ? 'border-rose-200 bg-rose-50/5' : 'border-slate-200'
    }`}>
      {/* Category status header */}
      <div className="flex items-start justify-between mb-3.5">
        <div>
          <h4 className="text-sm font-semibold text-slate-800 leading-tight">
            {category}
          </h4>
          <span className="text-[10px] font-mono font-medium text-slate-400">
            MONTHLY SPENDING RANGE
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Edit action */}
          <button
            onClick={() => onEdit(category, monthlyLimit)}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-50 hover:text-indigo-600"
            title="Edit Budget Goal"
          >
            <Edit2 className="h-3.5 w-3.5" />
          </button>
          {/* Delete action */}
          <button
            onClick={() => onDelete(id)}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-50 hover:text-red-500"
            title="Remove Budget Goal"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Progress Stats row */}
      <div className="flex items-baseline justify-between mb-2">
        <div className="text-xs text-slate-500">
          Spent:{' '}
          <span className="font-semibold text-slate-800">
            {formatCurrency(spent, currency)}
          </span>
        </div>
        <div className="text-xs font-semibold text-slate-800">
          {formatCurrency(monthlyLimit, currency)} Limit
        </div>
      </div>

      {/* Progress Line */}
      <ProgressBar percentage={percentage} heightClass="h-2.5" />

      {/* Warning, Exceed alerts, or Safe messages */}
      <div className="mt-4 flex items-center justify-between">
        <span className={`text-xs font-semibold ${isOverBudget ? 'text-rose-500' : 'text-slate-500'}`}>
          {percentage.toFixed(0)}% used
        </span>

        {isOverBudget ? (
          <div className="flex items-center gap-1 text-[11px] font-bold text-rose-500 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">
            <AlertCircle className="h-3 w-3" />
            <span>Overspend Alert</span>
          </div>
        ) : (
          <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-150">
            <ShieldCheck className="h-3 w-3" />
            <span>On Track</span>
          </div>
        )}
      </div>
    </div>
  );
};
