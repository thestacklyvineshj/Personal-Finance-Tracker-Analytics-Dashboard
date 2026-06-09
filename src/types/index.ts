export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  category: string;
  type: TransactionType;
  date: string;        // ISO string YYYY-MM-DD
  notes?: string;
  createdAt: string;
}

export interface BudgetGoal {
  id: string;
  category: string;
  monthlyLimit: number;
  month: string;       // "YYYY-MM"
}

export interface ActiveFilters {
  dateRange: 'week' | 'month' | 'year' | 'all';
  category: string;     // category name or 'all'
  type: 'all' | 'income' | 'expense';
  search: string;
}

export interface AppState {
  transactions: Transaction[];
  budgetGoals: BudgetGoal[];
  categories: string[];
  currency: string;     // 'INR' | 'USD' | 'EUR'
  activeFilters: ActiveFilters;
}

export type AppAction =
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'EDIT_TRANSACTION'; payload: Transaction }
  | { type: 'DELETE_TRANSACTION'; payload: string }
  | { type: 'SET_BUDGET_GOAL'; payload: BudgetGoal }
  | { type: 'DELETE_BUDGET_GOAL'; payload: string }
  | { type: 'ADD_CATEGORY'; payload: string }
  | { type: 'DELETE_CATEGORY'; payload: string }
  | { type: 'SET_CURRENCY'; payload: string }
  | { type: 'SET_FILTERS'; payload: Partial<ActiveFilters> }
  | { type: 'RESET_FILTERS' }
  | { type: 'CLEAR_ALL_DATA' }
  | { type: 'LOAD_STATE'; payload: AppState };
