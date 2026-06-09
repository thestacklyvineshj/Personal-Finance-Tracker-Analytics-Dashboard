import { useApp } from '../context/AppContext';
import { BudgetGoal } from '../types';
import { getCurrentMonthString } from '../utils/dateHelpers';

export const useBudget = () => {
  const { state, dispatch } = useApp();
  const { budgetGoals, transactions } = state;

  // Get current active month code, e.g. "2026-06"
  const currentMonth = getCurrentMonthString();

  // Compute budget progress for all current month goals
  const budgetProgressList = budgetGoals
    .filter((bg) => bg.month === currentMonth)
    .map((goal) => {
      // Find total spent in this category for this month
      const spent = transactions
        .filter(
          (t) =>
            t.type === 'expense' &&
            t.category === goal.category &&
            t.date.startsWith(goal.month)
        )
        .reduce((sum, t) => sum + t.amount, 0);

      const percentage = goal.monthlyLimit > 0 ? (spent / goal.monthlyLimit) * 100 : 0;
      const isOverBudget = spent > goal.monthlyLimit;

      return {
        id: goal.id,
        category: goal.category,
        monthlyLimit: goal.monthlyLimit,
        month: goal.month,
        spent,
        percentage,
        isOverBudget,
      };
    });

  // Calculate generic category budget comparing helper for individual categories
  const getCategoryBudgetProgress = (category: string, month = currentMonth) => {
    const goal = budgetGoals.find((bg) => bg.category === category && bg.month === month);
    if (!goal) return null;

    const spent = transactions
      .filter(
        (t) =>
          t.type === 'expense' &&
          t.category === category &&
          t.date.startsWith(month)
      )
      .reduce((sum, t) => sum + t.amount, 0);

    const percentage = goal.monthlyLimit > 0 ? (spent / goal.monthlyLimit) * 100 : 0;
    const isOverBudget = spent > goal.monthlyLimit;

    return {
      monthlyLimit: goal.monthlyLimit,
      spent,
      percentage,
      isOverBudget,
    };
  };

  const addOrUpdateBudgetGoal = (category: string, monthlyLimit: number, month = currentMonth) => {
    const id = `bg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const payload: BudgetGoal = {
      id,
      category,
      monthlyLimit,
      month,
    };
    dispatch({ type: 'SET_BUDGET_GOAL', payload });
  };

  const deleteBudgetGoal = (id: string) => {
    dispatch({ type: 'DELETE_BUDGET_GOAL', payload: id });
  };

  return {
    budgetGoals,
    currentMonth,
    budgetProgressList,
    getCategoryBudgetProgress,
    addOrUpdateBudgetGoal,
    deleteBudgetGoal,
  };
};
