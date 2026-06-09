import { AppState } from '../types';

const STORAGE_KEY = 'personal-finance-state_v1';

export const saveStateToLocalStorage = (state: Partial<AppState>) => {
  try {
    // Only persist necessary state (do not persist activeFilters or keep them with default values)
    const stateToSave = {
      transactions: state.transactions,
      budgetGoals: state.budgetGoals,
      categories: state.categories,
      currency: state.currency,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
  } catch (error) {
    console.error('Error saving state to localStorage', error);
  }
};

export const loadStateFromLocalStorage = (): Partial<AppState> | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (error) {
    console.error('Error loading state from localStorage', error);
    return null;
  }
};
