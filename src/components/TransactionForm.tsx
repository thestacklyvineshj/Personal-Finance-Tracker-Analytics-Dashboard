import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, Calendar, DollarSign, FileText, ChevronDown } from 'lucide-react';
import { transactionSchema } from '../utils/schema';
import { Transaction } from '../types';

// Derive form type from Zod schema
type TransactionFormData = z.infer<typeof transactionSchema>;

interface TransactionFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: TransactionFormData & { id?: string }) => void;
  editingTransaction?: Transaction | null;
  categories: string[];
}

export const TransactionForm: React.FC<TransactionFormProps> = ({
  isOpen,
  onClose,
  onSave,
  editingTransaction,
  categories,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors, isValid, isDirty },
  } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    mode: 'onChange', // Validates instantly so button status responds live
    defaultValues: {
      description: '',
      amount: undefined,
      category: '',
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
      notes: '',
    },
  });

  // Populate form values when entering edit mode
  useEffect(() => {
    if (editingTransaction) {
      reset({
        description: editingTransaction.description,
        amount: editingTransaction.amount,
        category: editingTransaction.category,
        type: editingTransaction.type,
        date: editingTransaction.date,
        notes: editingTransaction.notes || '',
      });
    } else {
      reset({
        description: '',
        amount: undefined,
        category: '',
        type: 'expense',
        date: new Date().toISOString().split('T')[0],
        notes: '',
      });
    }
  }, [editingTransaction, reset, isOpen]);

  if (!isOpen) return null;

  const onSubmit = (data: TransactionFormData) => {
    onSave({
      ...data,
      id: editingTransaction?.id, // include the edit ID if applicable
    });
    reset();
    onClose();
  };

  const selectedType = watch('type');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dim backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Form content box */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl transition-all border border-slate-200 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h3 className="text-base font-bold text-slate-800">
            {editingTransaction ? 'Modify Transaction' : 'Record Transaction'}
          </h3>
          <button
            type="button"
            className="icon-btn-hover rounded-lg p-1 text-slate-405 hover:bg-slate-50 hover:text-slate-800"
            onClick={onClose}
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Form elements */}
        <form onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto p-6 space-y-4">
          {/* Transaction Type selection toggles (No generic buttons, styled clearly) */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-50 border border-slate-100">
            <button
              type="button"
              onClick={() => setValue('type', 'expense', { shouldValidate: true })}
              className={`chip-hover rounded-lg py-2 text-xs font-semibold tracking-tight text-center ${
                selectedType === 'expense'
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'text-slate-500 hover:bg-white hover:text-slate-800'
              }`}
            >
              Expense
            </button>
            <button
              type="button"
              onClick={() => setValue('type', 'income', { shouldValidate: true })}
              className={`chip-hover rounded-lg py-2 text-xs font-semibold tracking-tight text-center ${
                selectedType === 'income'
                  ? 'bg-emerald-500 text-white shadow-xs'
                  : 'text-slate-500 hover:bg-white hover:text-slate-800'
              }`}
            >
              Income
            </button>
          </div>

          {/* Description field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">Description</label>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g., Grocery stock, Cafe, Freelance work"
                className={`input-hover w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none ${
                  errors.description ? 'border-rose-450 focus:border-rose-500' : ''
                }`}
                {...register('description')}
              />
            </div>
            {errors.description && (
              <p className="text-[10px] font-semibold text-rose-500">{errors.description.message}</p>
            )}
          </div>

          {/* Amount field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">Amount</label>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 text-slate-400 text-xs font-medium">
                <DollarSign className="h-3.5 w-3.5" />
              </span>
              <input
                type="number"
                step="any"
                placeholder="0.00"
                className={`input-hover w-full rounded-xl border border-slate-200 bg-white pl-8 pr-3.5 py-2.5 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none ${
                  errors.amount ? 'border-rose-450 focus:border-rose-500' : ''
                }`}
                {...register('amount', { valueAsNumber: true })}
              />
            </div>
            {errors.amount && (
              <p className="text-[10px] font-semibold text-rose-500">{errors.amount.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Category dropdown selection wrapper */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Category</label>
              <div className="relative">
                <select
                  className={`input-hover w-full appearance-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none ${
                    errors.category ? 'border-rose-450 focus:border-rose-500' : ''
                  }`}
                  {...register('category')}
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-slate-400">
                  <ChevronDown className="h-3.5 w-3.5" />
                </div>
              </div>
              {errors.category && (
                <p className="text-[10px] font-semibold text-rose-500">{errors.category.message}</p>
              )}
            </div>

            {/* Date Picker field */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Date</label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-slate-400">
                  <Calendar className="h-3.5 w-3.5" />
                </span>
                <input
                  type="date"
                  className={`input-hover w-full rounded-xl border border-slate-200 bg-white pl-8 pr-3.5 py-2.5 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none ${
                    errors.date ? 'border-rose-450 focus:border-rose-500' : ''
                  }`}
                  {...register('date')}
                />
              </div>
              {errors.date && (
                <p className="text-[10px] font-semibold text-rose-500">{errors.date.message}</p>
              )}
            </div>
          </div>

          {/* Optional notes */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">Notes (Optional)</label>
            <div className="relative flex items-start">
              <span className="absolute left-3.5 top-3 text-slate-400">
                <FileText className="h-3.5 w-3.5" />
              </span>
              <textarea
                placeholder="Provide other details here..."
                rows={2}
                className="input-hover w-full rounded-xl border border-slate-200 bg-white pl-8 pr-3.5 py-2.5 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
                {...register('notes')}
              />
            </div>
          </div>

          {/* Form submit actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              className="btn-secondary-hover rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className={`rounded-xl px-5 py-2 text-xs font-semibold text-white shadow-sm ${
                isValid
                  ? 'btn-primary-hover bg-indigo-600 hover:bg-indigo-700 cursor-pointer'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {editingTransaction ? 'Save Changes' : 'Record Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
