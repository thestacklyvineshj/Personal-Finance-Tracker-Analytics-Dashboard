import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { exportTransactionsToCSV } from '../utils/csvExport';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { 
  Coins, 
  Tag, 
  Download, 
  Trash2, 
  Plus, 
  RefreshCcw,
  Sparkles,
  HeartCrack,
  AlertCircle
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { state, dispatch } = useApp();
  const { currency, categories, transactions } = state;

  const [newCategoryName, setNewCategoryName] = useState<string>('');
  const [isConfirmOpen, setIsConfirmOpen] = useState<boolean>(false);

  const handleCurrencyChange = (curr: string) => {
    dispatch({ type: 'SET_CURRENCY', payload: curr });
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCategory = newCategoryName.trim();
    if (!cleanCategory) return;

    if (categories.some(c => c.toLowerCase() === cleanCategory.toLowerCase())) {
      alert('Category already exists!');
      return;
    }

    dispatch({ type: 'ADD_CATEGORY', payload: cleanCategory });
    setNewCategoryName('');
  };

  const handleDeleteCategory = (cat: string) => {
    dispatch({ type: 'DELETE_CATEGORY', payload: cat });
  };

  const handleExportCSV = () => {
    exportTransactionsToCSV(transactions, 'fintrack_ledger_export.csv');
  };

  const handleClearAllData = () => {
    dispatch({ type: 'CLEAR_ALL_DATA' });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Page Title */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 tracking-tight">System Settings & Data Control</h2>
        <p className="text-xs text-gray-450 mt-0.5">Manage currency displays, configure transaction categories, and download/wipe active registers.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Card 1: Currency Configuration */}
        <div className="card-hover rounded-2xl border border-gray-100 bg-white p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800 border-b border-gray-50 pb-2.5">
            <Coins className="h-4 w-4 text-indigo-500" />
            <span>Regional Currency Symbol</span>
          </div>
          <p className="text-[11px] leading-relaxed text-gray-400">
            Set the preferred billing character across FinTrack. Choosing options will alter currency markers only (no raw currency conversions are executed).
          </p>

          <div className="grid grid-cols-3 gap-2">
            {[
              { code: 'INR', label: 'INR (₹)', desc: 'Indian Rupee' },
              { code: 'USD', label: 'USD ($)', desc: 'US Dollar' },
              { code: 'EUR', label: 'EUR (€)', desc: 'Euro Display' },
            ].map((curr) => (
              <button
                key={curr.code}
                onClick={() => handleCurrencyChange(curr.code)}
                className={`chip-hover flex flex-col items-center justify-center rounded-xl border p-3 text-center ${
                  currency === curr.code
                    ? 'border-indigo-600 bg-indigo-50/50 text-indigo-600'
                    : 'border-gray-100 bg-white text-gray-500 hover:border-indigo-200 hover:text-gray-900'
                }`}
              >
                <span className="text-xs font-bold leading-tight">{curr.label}</span>
                <span className="text-[9px] font-medium opacity-70 mt-1">{curr.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Card 2: Report Porting & Export controls */}
        <div className="card-hover rounded-2xl border border-gray-100 bg-white p-5 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800 border-b border-gray-50 pb-2.5">
              <Download className="h-4 w-4 text-indigo-500" />
              <span>Port Ledger & Data Exports</span>
            </div>
            <p className="text-[11px] leading-relaxed text-gray-400 mt-2">
              Export all {transactions.length} recorded bookkeeping transactions in a browser-native format. The resulting CSV file maps description, categories, types, and raw timestamps seamlessly for external auditing.
            </p>
          </div>

          <button
            onClick={handleExportCSV}
            className="btn-primary-hover w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-650 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700"
            disabled={transactions.length === 0}
          >
            <Download className="h-4 w-4" />
            <span>Download All Transactions (CSV)</span>
          </button>
        </div>

        {/* Card 3: Custom Category Manager */}
        <div className="card-hover rounded-2xl border border-gray-100 bg-white p-5 shadow-sm space-y-4 md:col-span-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800 border-b border-gray-50 pb-2.5">
            <Tag className="h-4 w-4 text-indigo-500" />
            <span>Custom Category Ledger Configurator</span>
          </div>
          <p className="text-[11px] leading-relaxed text-gray-400">
            Define structural spending classes to organize transaction histories. Removing categories prevents them from showing in dropdown menus but will not alter historic recorded transactions.
          </p>

          {/* Add Category row */}
          <form onSubmit={handleAddCategory} className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. Pet Care, Self Grooming, Coffee"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              className="input-hover flex-1 rounded-xl border border-gray-150 bg-white px-3.5 py-2 text-xs text-gray-800 focus:border-indigo-500 focus:outline-none"
              required
            />
            <button
              type="submit"
              className="btn-primary-hover flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Category</span>
            </button>
          </form>

          {/* Grid list of classes */}
          <div className="flex flex-wrap gap-2 pt-2">
            {categories.map((cat) => (
              <span
                key={cat}
                className="chip-hover inline-flex items-center gap-1.5 rounded-full bg-gray-50 border border-gray-100 pl-3 pr-1.5 py-1 text-xs font-semibold text-gray-650 hover:bg-gray-100/50"
              >
                <span>{cat}</span>
                <button
                  type="button"
                  onClick={() => handleDeleteCategory(cat)}
                  className="icon-btn-hover rounded-full p-0.5 text-gray-400 hover:bg-gray-200 hover:text-red-500"
                  title="Remove category tag"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Card 4: Destruction Wipe Zone */}
        <div className="card-hover rounded-2xl border border-red-100 bg-red-50/5 p-5 shadow-sm space-y-4 md:col-span-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-red-600 border-b border-red-100/30 pb-2.5">
            <HeartCrack className="h-4 w-4 text-red-500" />
            <span>Destructive Action Zone</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <h5 className="text-xs font-bold text-gray-900 flex items-center gap-1">
                <AlertCircle className="h-3.5 w-3.5 text-red-500" />
                <span>Wipe all transaction and budget records</span>
              </h5>
              <p className="text-[11px] leading-relaxed text-gray-400 max-w-xl">
                Resetting state removes your historical ledgers, active categories, custom classes, monthly limits, and currency selectors. This is irreversible.
              </p>
            </div>

            <button
              onClick={() => setIsConfirmOpen(true)}
              className="danger-btn-hover rounded-xl border border-red-200 bg-red-50 text-red-650 px-4 py-2.5 text-xs font-semibold hover:bg-red-100 shrink-0"
            >
              System Reset...
            </button>
          </div>
        </div>
      </div>

      {/* Trigger Modal Confirmation */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Are you absolutely sure?"
        description="This action clears all local storage state immediately, deleting existing transactions, goals, and categories, resetting FinTrack to factory settings."
        onConfirm={handleClearAllData}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </div>
  );
};
