import { AppState, AppAction } from '../types';
import { initialFilters } from './initialState';
import { DEFAULT_CATEGORIES } from '../utils/constants';

export const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };

    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };

    case 'SET_BUDGET_GOAL': {
      const existingIdx = state.budgetGoals.findIndex(
        (bg) => bg.category === action.payload.category && bg.month === action.payload.month
      );

      let newBudgetGoals = [...state.budgetGoals];
      if (existingIdx > -1) {
        newBudgetGoals[existingIdx] = action.payload;
      } else {
        newBudgetGoals.push(action.payload);
      }

      return {
        ...state,
        budgetGoals: newBudgetGoals,
      };
    }

    case 'DELETE_BUDGET_GOAL':
      return {
        ...state,
        budgetGoals: state.budgetGoals.filter((bg) => bg.id !== action.payload),
      };

    case 'ADD_CATEGORY':
      if (state.categories.includes(action.payload)) return state;
      return {
        ...state,
        categories: [...state.categories, action.payload],
      };

    case 'DELETE_CATEGORY':
      return {
        ...state,
        categories: state.categories.filter((c) => c !== action.payload),
        // Clean up or keep as is? Let's keep transactions categorization as is, or we could handle it, but keeping it simple is best.
      };

    case 'SET_CURRENCY':
      return {
        ...state,
        currency: action.payload,
      };

    case 'SET_FILTERS':
      return {
        ...state,
        activeFilters: {
          ...state.activeFilters,
          ...action.payload,
        },
      };

    case 'RESET_FILTERS':
      return {
        ...state,
        activeFilters: { ...initialFilters },
      };

    case 'CLEAR_ALL_DATA':
      return {
        ...state,
        transactions: [],
        budgetGoals: [],
        categories: DEFAULT_CATEGORIES,
        activeFilters: { ...initialFilters },
      };

    case 'LOAD_STATE':
      return {
        ...state,
        ...action.payload,
      };

    default:
      return state;
  }
};
