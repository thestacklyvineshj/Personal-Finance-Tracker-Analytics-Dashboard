import React from 'react';
import { 
  ArrowUpDown, 
  Trash2, 
  Edit3, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Tag
} from 'lucide-react';
import { Transaction } from '../types';
import { formatDate } from '../utils/dateHelpers';
import { formatCurrency } from '../utils/formatCurrency';

interface TransactionTableProps {
  transactions: Transaction[];
  currency: string;
  onEdit: (tx: Transaction) => void;
  onDelete: (id: string) => void;
  sortColumn: 'date' | 'amount';
  sortDirection: 'asc' | 'desc';
  onSortChange: (column: 'date' | 'amount') => void;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
  currency,
  onEdit,
  onDelete,
  sortColumn,
  sortDirection,
  onSortChange,
}) => {
  return (
    <div className="card-hover w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs text-slate-500">
          {/* Table headers */}
          <thead className="bg-slate-50/60 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
            <tr>
              <th scope="col" className="px-6 py-4 font-semibold">
                Type
              </th>
              <th scope="col" className="px-6 py-4 font-semibold">
                <button
                  type="button"
                  onClick={() => onSortChange('date')}
                  className="chip-hover flex items-center gap-1 rounded-md px-1 hover:text-slate-900"
                >
                  <span>Date</span>
                  <ArrowUpDown className="h-3 w-3" />
                  {sortColumn === 'date' && (
                    <span className="text-[9px] lowercase font-normal">
                      ({sortDirection})
                    </span>
                  )}
                </button>
              </th>
              <th scope="col" className="px-6 py-4 font-semibold min-w-[200px]">
                Description
              </th>
              <th scope="col" className="px-6 py-4 font-semibold">
                Category
              </th>
              <th scope="col" className="px-6 py-4 font-semibold">
                <button
                  type="button"
                  onClick={() => onSortChange('amount')}
                  className="chip-hover flex items-center gap-1 rounded-md px-1 hover:text-slate-900"
                >
                  <span>Amount</span>
                  <ArrowUpDown className="h-3 w-3" />
                  {sortColumn === 'amount' && (
                    <span className="text-[9px] lowercase font-normal">
                      ({sortDirection})
                    </span>
                  )}
                </button>
              </th>
              <th scope="col" className="px-6 py-4 font-semibold text-right">
                Actions
              </th>
            </tr>
          </thead>

          {/* Table rows */}
          <tbody className="divide-y divide-slate-50 text-slate-750">
            {transactions.map((tx) => {
              const isIncome = tx.type === 'income';
              return (
                <tr key={tx.id} className="table-row-hover">
                  {/* Type icon indicator */}
                  <td className="whitespace-nowrap px-6 py-3.5">
                    {isIncome ? (
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 font-semibold text-xs">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    ) : (
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-rose-50 text-rose-500 font-semibold text-xs">
                        <ArrowDownLeft className="h-4 w-4" />
                      </span>
                    )}
                  </td>

                  {/* Date format */}
                  <td className="whitespace-nowrap px-6 py-3.5 text-slate-500 font-medium">
                    {formatDate(tx.date)}
                  </td>

                  {/* Description & sub notes */}
                  <td className="px-6 py-3.5">
                    <div className="font-bold text-slate-800 leading-tight">
                      {tx.description}
                    </div>
                    {tx.notes && (
                      <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-1 italic max-w-sm">
                        {tx.notes}
                      </div>
                    )}
                  </td>

                  {/* Category Pill */}
                  <td className="whitespace-nowrap px-6 py-3.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 border border-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                      <Tag className="h-2.5 w-2.5 text-slate-400" />
                      <span>{tx.category}</span>
                    </span>
                  </td>

                  {/* Amount with conditional colors */}
                  <td className={`whitespace-nowrap px-6 py-3.5 font-bold font-mono text-sm ${
                    isIncome ? 'text-emerald-600' : 'text-rose-500'
                  }`}>
                    {isIncome ? '+' : '-'}{formatCurrency(tx.amount, currency)}
                  </td>

                  {/* Action triggers */}
                  <td className="whitespace-nowrap px-6 py-3.5 text-right font-medium">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onEdit(tx)}
                        className="icon-btn-hover rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-indigo-600"
                        title="Edit Transaction"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDelete(tx.id)}
                        className="icon-btn-hover rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-red-500"
                        title="Delete Transaction"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
