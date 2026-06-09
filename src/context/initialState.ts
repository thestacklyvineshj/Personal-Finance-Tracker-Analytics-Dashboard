import { AppState, ActiveFilters, Transaction, BudgetGoal } from '../types';
import { DEFAULT_CATEGORIES } from '../utils/constants';
import { loadStateFromLocalStorage } from '../utils/localStorage';
import { getCurrentMonthString } from '../utils/dateHelpers';

export const initialFilters: ActiveFilters = {
  dateRange: 'all',
  category: 'all',
  type: 'all',
  search: '',
};

const SEED_TRANSACTIONS: Transaction[] = [
  // April 2026
  {
    id: 't-apr-1',
    description: 'Monthly Salary Credit',
    amount: 75000,
    category: 'Salary',
    type: 'income',
    date: '2026-04-01',
    notes: 'Primary job salary',
    createdAt: new Date('2026-04-01T10:00:00Z').toISOString(),
  },
  {
    id: 't-apr-2',
    description: 'Apartment Rent',
    amount: 15000,
    category: 'Rent & Housing',
    type: 'expense',
    date: '2026-04-02',
    notes: 'April month rent payment',
    createdAt: new Date('2026-04-02T12:00:00Z').toISOString(),
  },
  {
    id: 't-apr-3',
    description: 'Diner Deluxe with family',
    amount: 2500,
    category: 'Food & Dining',
    type: 'expense',
    date: '2026-04-04',
    notes: 'Weekend dinner',
    createdAt: new Date('2026-04-04T19:30:00Z').toISOString(),
  },
  {
    id: 't-apr-4',
    description: 'Electricity & Gas bill',
    amount: 3200,
    category: 'Utilities',
    type: 'expense',
    date: '2026-04-10',
    createdAt: new Date('2026-04-10T09:00:00Z').toISOString(),
  },
  {
    id: 't-apr-5',
    description: 'Fuel Refill & Tolls',
    amount: 1200,
    category: 'Transportation',
    type: 'expense',
    date: '2026-04-12',
    createdAt: new Date('2026-04-12T14:45:00Z').toISOString(),
  },
  {
    id: 't-apr-6',
    description: 'New Office Chair',
    amount: 5000,
    category: 'Shopping',
    type: 'expense',
    date: '2026-04-15',
    notes: 'Work from home setup',
    createdAt: new Date('2026-04-15T11:20:00Z').toISOString(),
  },
  {
    id: 't-apr-7',
    description: 'Netflix & Spotify subscriptions',
    amount: 800,
    category: 'Entertainment',
    type: 'expense',
    date: '2026-04-20',
    createdAt: new Date('2026-04-20T08:00:00Z').toISOString(),
  },
  {
    id: 't-apr-8',
    description: 'Dividends Payout',
    amount: 4500,
    category: 'Investment & Dividends',
    type: 'income',
    date: '2026-04-25',
    createdAt: new Date('2026-04-25T11:00:00Z').toISOString(),
  },

  // May 2026
  {
    id: 't-may-1',
    description: 'Monthly Salary Credit',
    amount: 75000,
    category: 'Salary',
    type: 'income',
    date: '2026-05-01',
    notes: 'Regular salary monthly credit',
    createdAt: new Date('2026-05-01T10:00:00Z').toISOString(),
  },
  {
    id: 't-may-2',
    description: 'Apartment Rent',
    amount: 15000,
    category: 'Rent & Housing',
    type: 'expense',
    date: '2026-05-02',
    createdAt: new Date('2026-05-02T12:00:00Z').toISOString(),
  },
  {
    id: 't-may-3',
    description: 'Weekly grocery restock',
    amount: 3200,
    category: 'Food & Dining',
    type: 'expense',
    date: '2026-05-04',
    createdAt: new Date('2026-05-04T15:00:00Z').toISOString(),
  },
  {
    id: 't-may-4',
    description: 'Internet & Mobile Billing',
    amount: 1500,
    category: 'Utilities',
    type: 'expense',
    date: '2026-05-08',
    createdAt: new Date('2026-05-08T09:30:00Z').toISOString(),
  },
  {
    id: 't-may-5',
    description: 'Sneakers Purchase',
    amount: 4800,
    category: 'Shopping',
    type: 'expense',
    date: '2026-05-12',
    createdAt: new Date('2026-05-12T16:00:00Z').toISOString(),
  },
  {
    id: 't-may-6',
    description: 'Dental checkup',
    amount: 2200,
    category: 'Healthcare',
    type: 'expense',
    date: '2026-05-18',
    createdAt: new Date('2026-05-18T10:15:00Z').toISOString(),
  },
  {
    id: 't-may-7',
    description: 'Cinema ticket & snacks',
    amount: 1500,
    category: 'Entertainment',
    type: 'expense',
    date: '2026-05-24',
    createdAt: new Date('2026-05-24T20:00:00Z').toISOString(),
  },
  {
    id: 't-may-8',
    description: 'Stock dividends',
    amount: 5200,
    category: 'Investment & Dividends',
    type: 'income',
    date: '2026-05-28',
    createdAt: new Date('2026-05-28T10:00:00Z').toISOString(),
  },

  // June 2026
  {
    id: 't-jun-1',
    description: 'Monthly Salary Credit',
    amount: 75000,
    category: 'Salary',
    type: 'income',
    date: '2026-06-01',
    createdAt: new Date('2026-06-01T10:00:00Z').toISOString(),
  },
  {
    id: 't-jun-2',
    description: 'Apartment Rent',
    amount: 15000,
    category: 'Rent & Housing',
    type: 'expense',
    date: '2026-06-02',
    createdAt: new Date('2026-06-02T12:00:00Z').toISOString(),
  },
  {
    id: 't-jun-3',
    description: 'Uber rides for meetings',
    amount: 1250,
    category: 'Transportation',
    type: 'expense',
    date: '2026-06-03',
    createdAt: new Date('2026-06-03T09:00:00Z').toISOString(),
  },
  {
    id: 't-jun-4',
    description: 'Whole foods grocery run',
    amount: 4500,
    category: 'Food & Dining',
    type: 'expense',
    date: '2026-06-04',
    createdAt: new Date('2026-06-04T14:30:00Z').toISOString(),
  },
  {
    id: 't-jun-5',
    description: 'Vitamins & Supplements',
    amount: 1800,
    category: 'Healthcare',
    type: 'expense',
    date: '2026-06-05',
    createdAt: new Date('2026-06-05T11:00:00Z').toISOString(),
  },
  {
    id: 't-jun-6',
    description: 'Smart Water Filter',
    amount: 3100,
    category: 'Shopping',
    type: 'expense',
    date: '2026-06-06',
    createdAt: new Date('2026-06-06T15:15:00Z').toISOString(),
  },
  {
    id: 't-jun-7',
    description: 'Concert booking',
    amount: 6000,
    category: 'Entertainment',
    type: 'expense',
    date: '2026-06-08',
    createdAt: new Date('2026-06-08T18:00:00Z').toISOString(),
  }
];

const SEED_BUDGET_GOALS: BudgetGoal[] = [
  {
    id: 'b-1',
    category: 'Food & Dining',
    monthlyLimit: 8000,
    month: getCurrentMonthString(),
  },
  {
    id: 'b-2',
    category: 'Shopping',
    monthlyLimit: 5000,
    month: getCurrentMonthString(),
  },
  {
    id: 'b-3',
    category: 'Transportation',
    monthlyLimit: 3000,
    month: getCurrentMonthString(),
  },
  {
    id: 'b-4',
    category: 'Entertainment',
    monthlyLimit: 5000,
    month: getCurrentMonthString(), // Here actual spent is 6000, so it will exceed and trigger a beautiful overspend warning
  },
  {
    id: 'b-5',
    category: 'Utilities',
    monthlyLimit: 4000,
    month: getCurrentMonthString(),
  }
];

export const createDefaultInitialState = (): AppState => {
  const persisted = loadStateFromLocalStorage();
  
  return {
    transactions: persisted?.transactions ?? SEED_TRANSACTIONS,
    budgetGoals: persisted?.budgetGoals ?? SEED_BUDGET_GOALS,
    categories: persisted?.categories ?? DEFAULT_CATEGORIES,
    currency: persisted?.currency ?? 'INR',
    activeFilters: initialFilters,
  };
};
