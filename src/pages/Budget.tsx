import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useBudget } from '../hooks/useBudget';
import { BudgetCard } from '../components/BudgetCard';
import { EmptyState } from '../components/EmptyState';
import { Target, Coins, ShieldAlert, BadgeInfo, Sparkles } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

export const BudgetPage: React.FC = () => {
  const { state } = useApp();
  const { currency, categories } = state;
  const { budgetProgressList, addOrUpdateBudgetGoal, deleteBudgetGoal } = useBudget();

  // Local inputs to record goals
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [limitAmount, setLimitAmount] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // Derive global status:
  const activeExceededBudgets = budgetProgressList.filter((b) => b.isOverBudget);
  const totalLimitSum = budgetProgressList.reduce((sum, b) => sum + b.monthlyLimit, 0);
  const totalSpentSum = budgetProgressList.reduce((sum, b) => sum + b.spent, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCategory || !limitAmount) return;

    const limit = parseFloat(limitAmount);
    if (isNaN(limit) || limit <= 0) return;

    addOrUpdateBudgetGoal(selectedCategory, limit);
    
    // reset draft inputs
    setSelectedCategory('');
    setLimitAmount('');
    setIsEditing(false);
  };

  const handleEditTrigger = (cat: string, limit: number) => {
    setSelectedCategory(cat);
    setLimitAmount(String(limit));
    setIsEditing(true);
    
    // Scroll to the creator box for fine context
    const element = document.getElementById('budget-setter-panel');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Context description */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">Monthly Category Budgets</h2>
        <p className="text-xs text-slate-400 mt-0.5">Control category-based expenditures and get warnings when limits are crossed.</p>
      </div>

      {/* Critical Overspend Banner warnings if goals are breached */}
      {activeExceededBudgets.length > 0 && (
        <div className="rounded-2xl border border-rose-100 bg-rose-50/50 p-4 shrink-0 flex items-start gap-3 shadow-xs">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-500 border border-rose-100">
            <ShieldAlert className="h-4.5 w-4.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-rose-900">Budget Limit Breach Warning!</h4>
            <p className="text-[10px] leading-relaxed text-rose-700/80 mt-0.5">
              You have exceeded your registered budget limits on{' '}
              <span className="font-bold">
                {activeExceededBudgets.map((b) => b.category).join(', ')}
              </span>
              . Consider optimizing your discretionary shopping and auxiliary debits.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left column: Budget Setter Block */}
        <div 
          id="budget-setter-panel"
          className="card-hover rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4 lg:col-span-1 h-fit"
        >
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 border-b border-slate-100 pb-2.5">
            <Target className="h-4 w-4 text-indigo-500" />
            <span>{isEditing ? 'Modify Target Goal' : 'Define Target Goal'}</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Category select block */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Select Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input-hover w-full appearance-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
                disabled={isEditing} // category cannot be switted in edit, delete and recreate instead
              >
                <option value="">Choose category...</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {isEditing && (
                <span className="text-[9px] text-slate-400 italic mt-0.5">Category is locked in Edit mode.</span>
              )}
            </div>

            {/* Monthly Limit amount input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Monthly Limit Amount</label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-xs font-semibold text-slate-400">
                  {currency === 'INR' ? '₹' : currency === 'EUR' ? '€' : '$'}
                </span>
                <input
                  type="number"
                  step="any"
                  placeholder="e.g. 5000"
                  value={limitAmount}
                  onChange={(e) => setLimitAmount(e.target.value)}
                  className="input-hover w-full rounded-xl border border-slate-200 bg-white pl-8 pr-3.5 py-2.5 text-xs text-slate-850 focus:border-indigo-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!selectedCategory || !limitAmount || parseFloat(limitAmount) <= 0}
              className="btn-primary-hover w-full flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-none"
            >
              <span>{isEditing ? 'Update Goal' : 'Establish Goal'}</span>
            </button>

            {isEditing && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('');
                  setLimitAmount('');
                  setIsEditing(false);
                }}
                className="w-full text-center text-xs font-semibold text-indigo-600 hover:underline pt-1"
              >
                Cancel Edit Mode
              </button>
            )}
          </form>

          {/* Quick budget info cards */}
          <div className="mt-4 rounded-xl bg-slate-50 p-4 border border-slate-100 space-y-2.5">
            <div className="flex items-start gap-2">
              <BadgeInfo className="h-3.5 w-3.5 text-indigo-500 shrink-0 mt-0.5" />
              <p className="text-[11px] leading-normal text-slate-500">
                Goals apply to the <span className="font-semibold text-slate-700">Current Month</span>. Establishing goals for the same category will automatically overwrite existing limits.
              </p>
            </div>
            {budgetProgressList.length > 0 && (
              <div className="border-t border-slate-200 pt-2.5 space-y-1 text-[11px] text-slate-500 leading-none">
                <div>Total Budgeted: <span className="font-bold text-slate-800">{formatCurrency(totalLimitSum, currency)}</span></div>
                <div className="mt-1">Total Spent: <span className="font-bold text-slate-800">{formatCurrency(totalSpentSum, currency)}</span></div>
              </div>
            )}
          </div>
        </div>

        {/* Right column: Current Month Goals grid */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
            <Coins className="h-4 w-4 text-indigo-500" />
            <span>Active Goal list for Current Month</span>
          </div>

          {budgetProgressList.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {budgetProgressList.map((bg) => (
                <BudgetCard
                  key={bg.id}
                  id={bg.id}
                  category={bg.category}
                  monthlyLimit={bg.monthlyLimit}
                  spent={bg.spent}
                  percentage={bg.percentage}
                  isOverBudget={bg.isOverBudget}
                  currency={currency}
                  onEdit={handleEditTrigger}
                  onDelete={deleteBudgetGoal}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No budget goals set"
              description="Outline healthy financial boundaries by mapping budget limits onto specific spending categories."
              actionLabel="Establish First Goal"
              onActionClick={() => {
                const element = document.getElementById('budget-setter-panel');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
