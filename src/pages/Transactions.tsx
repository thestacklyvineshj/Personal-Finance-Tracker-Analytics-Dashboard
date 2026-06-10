import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTransactions } from '../hooks/useTransactions';
import { TransactionTable } from '../components/TransactionTable';
import { Pagination } from '../components/Pagination';
import { EmptyState } from '../components/EmptyState';
import { Search, Filter, RefreshCw, Plus } from 'lucide-react';
import { Transaction } from '../types';

interface TransactionsPageProps {
  onEditTransaction: (tx: Transaction) => void;
  onAddTransactionClick: () => void;
}

export const TransactionsPage: React.FC<TransactionsPageProps> = ({
  onEditTransaction,
  onAddTransactionClick,
}) => {
  const { state, dispatch } = useApp();
  const { filteredTransactions, deleteTransaction, categories, currency } = useTransactions();

  // Internal Sorting & Pagination page states
  const [sortColumn, setSortColumn] = useState<'date' | 'amount'>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const activeFilters = state.activeFilters;

  // Handle setting filters & resetting page indices
  const handleFilterChange = (payload: Partial<typeof activeFilters>) => {
    dispatch({ type: 'SET_FILTERS', payload });
    setCurrentPage(1); // Go back to first page upon changing matches
  };

  const handleResetFilters = () => {
    dispatch({ type: 'RESET_FILTERS' });
    setCurrentPage(1);
  };

  // Handle Sort Change
  const handleSortChange = (column: 'date' | 'amount') => {
    if (sortColumn === column) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortColumn(column);
      setSortDirection('desc');
    }
    setCurrentPage(1);
  };

  // 1. Sort the filtered Transactions
  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (sortColumn === 'date') {
      const timeA = new Date(a.date).getTime();
      const timeB = new Date(b.date).getTime();
      return sortDirection === 'asc' ? timeA - timeB : timeB - timeA;
    } else {
      // sort by amount
      return sortDirection === 'asc' ? a.amount - b.amount : b.amount - a.amount;
    }
  });

  // 2. Paginate: Slice into chunks of 10 items
  const PAGE_SIZE = 10;
  const totalPages = Math.max(1, Math.ceil(sortedTransactions.length / PAGE_SIZE));
  const activePage = Math.min(currentPage, totalPages);
  const startIdx = (activePage - 1) * PAGE_SIZE;
  const paginatedTransactions = sortedTransactions.slice(startIdx, startIdx + PAGE_SIZE);

  const hasActiveFilters =
    activeFilters.search !== '' ||
    activeFilters.category !== 'all' ||
    activeFilters.type !== 'all' ||
    activeFilters.dateRange !== 'all';

  return (
    <div className="space-y-6">
      {/* Page Title & Quick Action */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">Ledger & Transactions</h2>
          <p className="text-xs text-gray-450 mt-0.5">Maintain ledger audit safety, review and filter recorded credit/debit records.</p>
        </div>

        <button
          onClick={onAddTransactionClick}
          className="btn-primary-hover flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" />
          <span>Add Transaction</span>
        </button>
      </div>

      {/* Filter and Search Bar Card */}
      <div className="card-hover rounded-2xl border border-gray-100 bg-white p-5 shadow-sm space-y-4">
        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800 border-b border-gray-50 pb-2.5">
          <Filter className="h-4 w-4 text-indigo-500" />
          <span>Search & Filter Criteria</span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-5">
          {/* Search by text input */}
          <div className="relative flex items-center md:col-span-2">
            <span className="absolute left-3.5 text-gray-400">
              <Search className="h-3.5 w-3.5" />
            </span>
            <input
              type="text"
              placeholder="Search by description or notes..."
              value={activeFilters.search}
              onChange={(e) => handleFilterChange({ search: e.target.value })}
              className="input-hover w-full rounded-xl border border-gray-105 bg-gray-50/10 pl-9 pr-3.5 py-2 text-xs text-gray-800 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Filter standard Type */}
          <div>
            <select
              value={activeFilters.type}
              onChange={(e) => handleFilterChange({ type: e.target.value as any })}
              className="input-hover w-full appearance-none rounded-xl border border-gray-105 bg-white px-3 py-2 text-xs text-gray-700 focus:border-indigo-500 focus:outline-none"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          {/* Filter standard Category */}
          <div>
            <select
              value={activeFilters.category}
              onChange={(e) => handleFilterChange({ category: e.target.value })}
              className="input-hover w-full appearance-none rounded-xl border border-gray-105 bg-white px-3 py-2 text-xs text-gray-700 focus:border-indigo-500 focus:outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Filter standard Date Range */}
          <div>
            <select
              value={activeFilters.dateRange}
              onChange={(e) => handleFilterChange({ dateRange: e.target.value as any })}
              className="input-hover w-full appearance-none rounded-xl border border-gray-105 bg-white px-3 py-2 text-xs text-gray-700 focus:border-indigo-500 focus:outline-none"
            >
              <option value="all">All Time</option>
              <option value="week">Last 7 Days</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>
        </div>

        {/* Clear Filters indicators */}
        {hasActiveFilters && (
          <div className="flex items-center justify-end">
            <button
              onClick={handleResetFilters}
              className="btn-secondary-hover flex items-center gap-1 rounded-lg border border-gray-150 px-3 py-1.5 text-xs font-semibold text-gray-500 hover:bg-gray-55 hover:text-gray-900"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Transactions Content */}
      <div className="space-y-4">
        {sortedTransactions.length > 0 ? (
          <>
            {/* Table wrapper */}
            <TransactionTable
              transactions={paginatedTransactions}
              currency={currency}
              onEdit={onEditTransaction}
              onDelete={deleteTransaction}
              sortColumn={sortColumn}
              sortDirection={sortDirection}
              onSortChange={handleSortChange}
            />

            {/* Pagination Controls */}
            <Pagination
              currentPage={activePage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        ) : (
          <EmptyState
            title={hasActiveFilters ? 'No matches found' : 'No transactions recorded'}
            description={
              hasActiveFilters
                ? 'Try broadening your filter categories, types, range bounds, or search string.'
                : 'Get started by creating your very first transaction item!'
            }
            onClearFilters={hasActiveFilters ? handleResetFilters : undefined}
            actionLabel={!hasActiveFilters ? 'Add Transaction' : undefined}
            onActionClick={!hasActiveFilters ? onAddTransactionClick : undefined}
          />
        )}
      </div>
    </div>
  );
};
