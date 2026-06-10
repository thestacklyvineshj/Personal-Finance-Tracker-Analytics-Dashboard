import React from 'react';
import { useApp } from '../context/AppContext';
import { useDerivedStats } from '../hooks/useDerivedStats';
import { DateRangePicker } from '../components/DateRangePicker';
import { IncomeExpenseChart } from '../components/IncomeExpenseChart';
import { CategoryPieChart } from '../components/CategoryPieChart';
import { TransactionTable } from '../components/TransactionTable';
import { EmptyState } from '../components/EmptyState';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Wallet, 
  CircleDollarSign, 
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/formatCurrency';
import { Transaction } from '../types';

interface DashboardProps {
  onEditTransaction: (tx: Transaction) => void;
  onAddTransactionClick: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  onEditTransaction,
  onAddTransactionClick 
}) => {
  const { state, dispatch } = useApp();
  const { dashboardStats, dashboardCategorySpending, last6MonthsTrends, currency } = useDerivedStats();

  // Get first 5 transactions chronologically or by createdAt (recent first)
  const recentTransactions = state.transactions.slice(0, 5);

  const handleRangeChange = (val: 'week' | 'month' | 'year' | 'all') => {
    dispatch({ type: 'SET_FILTERS', payload: { dateRange: val } });
  };

  const handleDeleteTransaction = (id: string) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Date filter bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800 tracking-tight">FinTrack Overview</h2>
          <p className="text-xs text-slate-400 mt-0.5">Maintain healthy balance metrics and monitor monthly budget outlines.</p>
        </div>

        <DateRangePicker 
          value={state.activeFilters.dateRange} 
          onChange={handleRangeChange} 
        />
      </div>

      {/* Summary KPI Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Card 1: Total Balance */}
        <div className="card-hover rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Balance</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
              <Wallet className="h-4.5 w-4.5" />
            </span>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
              {formatCurrency(dashboardStats.netBalance, currency)}
            </h3>
            <p className="text-xs text-emerald-500 mt-2 font-medium">+12.5% from last month</p>
          </div>
        </div>

        {/* Card 2: Income */}
        <div className="card-hover rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Income</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <ArrowUpRight className="h-4.5 w-4.5" />
            </span>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-emerald-600 tracking-tight">
              {formatCurrency(dashboardStats.totalIncome, currency)}
            </h3>
            <p className="text-xs text-slate-500 mt-2">Across 4 sources</p>
          </div>
        </div>

        {/* Card 3: Expenses */}
        <div className="card-hover rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Expenses</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
              <ArrowDownLeft className="h-4.5 w-4.5" />
            </span>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-rose-500 tracking-tight">
              {formatCurrency(dashboardStats.totalExpenses, currency)}
            </h3>
            <p className="text-xs text-rose-500 mt-2 font-medium">-2.3% decrease</p>
          </div>
        </div>

        {/* Card 4: Savings Rate */}
        <div className="card-hover rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Savings Rate</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <CircleDollarSign className="h-4.5 w-4.5" />
            </span>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-indigo-600 tracking-tight">
              {dashboardStats.savingsRate.toFixed(1)}%
            </h3>
            <div className="w-full bg-slate-100 h-1.5 mt-3 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-500 h-full w-2/3"
                style={{ width: `${Math.min(100, Math.max(0, dashboardStats.savingsRate))}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Visual Analytics Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Over Time line chart */}
        <div className="card-hover rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="mb-4">
            <h4 className="text-sm font-bold text-slate-800">Income vs Expenses</h4>
            <p className="text-xs text-slate-400">Chronological credit and debit comparison over the last 6 months.</p>
          </div>
          <IncomeExpenseChart data={last6MonthsTrends} currency={currency} />
        </div>

        {/* Spending Category Pie chart */}
        <div className="card-hover rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <h4 className="text-sm font-bold text-slate-800">Spending Breakdown</h4>
            <p className="text-xs text-slate-400">Percentage share per spending category (active date range).</p>
          </div>
          <CategoryPieChart data={dashboardCategorySpending} currency={currency} />
        </div>
      </div>

      {/* Recent transactions block */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-bold text-slate-800">Recent Transactions</h4>
            <p className="text-xs text-slate-400">Review your last 5 bookkeeping records.</p>
          </div>
          <Link
            to="/transactions"
            className="link-hover flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
          >
            <span>See All Transactions</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentTransactions.length > 0 ? (
          <TransactionTable
            transactions={recentTransactions}
            currency={currency}
            onEdit={onEditTransaction}
            onDelete={handleDeleteTransaction}
            sortColumn="date"
            sortDirection="desc"
            onSortChange={() => {}} // Sort disabled on dashboard preview list
          />
        ) : (
          <EmptyState
            title="No transactions yet"
            description="Get started by recording your very first credit or debit transaction."
            actionLabel="Add Transaction"
            onActionClick={onAddTransactionClick}
          />
        )}
      </div>
    </div>
  );
};
