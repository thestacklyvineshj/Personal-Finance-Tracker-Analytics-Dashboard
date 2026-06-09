import { useApp } from '../context/AppContext';
import { Transaction, TransactionType } from '../types';
import { getStartOfPeriod } from '../utils/dateHelpers';

export const useTransactions = () => {
  const { state, dispatch } = useApp();
  const { transactions, activeFilters } = state;

  // Derive / compute filtered transactions
  const filteredTransactions = transactions.filter((t) => {
    // 1. Search matching description or notes
    if (activeFilters.search) {
      const query = activeFilters.search.toLowerCase();
      const matchDesc = t.description.toLowerCase().includes(query);
      const matchNotes = t.notes ? t.notes.toLowerCase().includes(query) : false;
      if (!matchDesc && !matchNotes) return false;
    }

    // 2. Category matching
    if (activeFilters.category !== 'all') {
      if (t.category !== activeFilters.category) return false;
    }

    // 3. Type matching
    if (activeFilters.type !== 'all') {
      if (t.type !== activeFilters.type) return false;
    }

    // 4. Date range matching
    if (activeFilters.dateRange !== 'all') {
      const boundaryDate = getStartOfPeriod(activeFilters.dateRange);
      const transactionDate = new Date(t.date);
      if (transactionDate < boundaryDate) return false;
    }

    return true;
  });

  // Keep a sort state or return variables. Let's make sorting part of the active hook state or support standard parameters.
  // We can pass sort column and direction parameters or keep them in local state. Local state in the table component is fine,
  // or we can implement it as parameters. Let's design the hook to return the filtered list, and components can sort/paginate.
  // Or we can build standard sorting directly in the hook using internal state for simplicity and clean page structure!
  // Let's implement sorting inside this hook to keep components incredibly thin and robust.

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'createdAt'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: `t-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_TRANSACTION', payload: newTransaction });
  };

  const editTransaction = (transaction: Transaction) => {
    dispatch({ type: 'EDIT_TRANSACTION', payload: transaction });
  };

  const deleteTransaction = (id: string) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  };

  return {
    rawTransactions: transactions,
    filteredTransactions,
    addTransaction,
    editTransaction,
    deleteTransaction,
    categories: state.categories,
    currency: state.currency,
  };
};
