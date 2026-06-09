import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { AppState, AppAction } from '../types';
import { appReducer } from './AppReducer';
import { createDefaultInitialState } from './initialState';
import { saveStateToLocalStorage } from '../utils/localStorage';

interface AppContextProps {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, undefined, createDefaultInitialState);

  // Automatically persist selected tables to localStorage on change
  useEffect(() => {
    saveStateToLocalStorage({
      transactions: state.transactions,
      budgetGoals: state.budgetGoals,
      categories: state.categories,
      currency: state.currency,
    });
  }, [state.transactions, state.budgetGoals, state.categories, state.currency]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
