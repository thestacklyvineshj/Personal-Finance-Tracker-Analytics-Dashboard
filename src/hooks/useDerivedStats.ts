import { useApp } from '../context/AppContext';
import { Transaction } from '../types';
import { getStartOfPeriod, getDayOfWeekName } from '../utils/dateHelpers';

export const useDerivedStats = () => {
  const { state } = useApp();
  const { transactions, budgetGoals, categories, currency, activeFilters } = state;

  // 1. Get transactions filtered by active filter parameters (to sync state with general filters if desired)
  const getStatsForTransactions = (list: Transaction[]) => {
    const totalTransactionsVal = list.length;
    const incomeTransactions = list.filter((t) => t.type === 'income');
    const expenseTransactions = list.filter((t) => t.type === 'expense');

    const totalIncome = incomeTransactions.reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = expenseTransactions.reduce((sum, t) => sum + t.amount, 0);
    const netBalance = totalIncome - totalExpenses;

    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

    return {
      totalIncome,
      totalExpenses,
      netBalance,
      savingsRate: Math.max(0, savingsRate), // Do not show negative savings rate or floor to 0
      totalTransactionsVal,
    };
  };

  // 2. Dashboard range filtered stats:
  const dashboardFilteredTransactions = transactions.filter((t) => {
    if (activeFilters.dateRange !== 'all') {
      const start = getStartOfPeriod(activeFilters.dateRange);
      return new Date(t.date) >= start;
    }
    return true;
  });

  const dashboardStats = getStatsForTransactions(dashboardFilteredTransactions);
  const overallStats = getStatsForTransactions(transactions);

  // 3. Category spending breakdown for Pie/Donut Chart
  const getCategorySpendingBreakdown = (list: Transaction[]) => {
    const expenses = list.filter((t) => t.type === 'expense');
    const totalExp = expenses.reduce((sum, t) => sum + t.amount, 0);

    const breakdown = categories.map((cat) => {
      const amount = expenses.filter((t) => t.category === cat).reduce((sum, t) => sum + t.amount, 0);
      const percentage = totalExp > 0 ? (amount / totalExp) * 100 : 0;
      return {
        name: cat,
        value: amount,
        percentage: parseFloat(percentage.toFixed(1)),
      };
    }).filter((item) => item.value > 0); // Only return categories with spend

    return breakdown;
  };

  const dashboardCategorySpending = getCategorySpendingBreakdown(dashboardFilteredTransactions);

  // 4. Monthly trends (income vs expenses over last N months)
  const getMonthlyTrends = (numMonths: number) => {
    const data = [];
    const now = new Date();

    for (let i = numMonths - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const year = d.getFullYear();
      const monthIndex = d.getMonth();
      const monthStr = String(monthIndex + 1).padStart(2, '0');
      const yearMonthKey = `${year}-${monthStr}`;

      const monthName = d.toLocaleDateString(undefined, { month: 'short', year: '2-digit' });

      // Sum income/expenses for this month prefix
      const monthTx = transactions.filter((t) => t.date.startsWith(yearMonthKey));
      const income = monthTx.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
      const expenses = monthTx.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
      const netSavings = income - expenses;

      data.push({
        monthKey: yearMonthKey,
        monthName,
        Income: income,
        Expenses: expenses,
        Savings: netSavings,
      });
    }

    return data;
  };

  const last6MonthsTrends = getMonthlyTrends(6);
  const last12MonthsTrends = getMonthlyTrends(12);

  // 5. Analytics Category Breakdown Table (Category, spend, percent, budget limit, variance)
  const currentMonthCode = new Date().toISOString().substring(0, 7);
  const currentMonthExpenses = transactions.filter((t) => t.type === 'expense' && t.date.startsWith(currentMonthCode));
  const totalCurrentMonthExpenses = currentMonthExpenses.reduce((sum, t) => sum + t.amount, 0);

  const analyticsCategoryTable = categories.map((cat) => {
    const totalSpent = currentMonthExpenses.filter((t) => t.category === cat).reduce((sum, t) => sum + t.amount, 0);
    const percentage = totalCurrentMonthExpenses > 0 ? (totalSpent / totalCurrentMonthExpenses) * 100 : 0;

    // Budget Goal
    const goal = budgetGoals.find((bg) => bg.category === cat && bg.month === currentMonthCode);
    const budgetLimit = goal ? goal.monthlyLimit : 0;
    const isExceeded = budgetLimit > 0 && totalSpent > budgetLimit;

    return {
      category: cat,
      spent: totalSpent,
      percentage: parseFloat(percentage.toFixed(1)),
      budgetLimit,
      isExceeded,
    };
  }).sort((a, b) => b.spent - a.spent); // High spenders first

  // 6. Highest spending day of the week (derived from transaction data)
  const getHighestSpendingDay = (list: Transaction[]): { day: string; amount: number } => {
    const expenses = list.filter((t) => t.type === 'expense');
    if (expenses.length === 0) {
      return { day: 'No Expenses', amount: 0 };
    }

    const dayTotals: Record<string, number> = {};
    expenses.forEach((t) => {
      const dayName = getDayOfWeekName(t.date);
      dayTotals[dayName] = (dayTotals[dayName] || 0) + t.amount;
    });

    let highestDay = '';
    let highestAmount = 0;

    Object.entries(dayTotals).forEach(([day, amount]) => {
      if (amount > highestAmount) {
        highestAmount = amount;
        highestDay = day;
      }
    });

    return {
      day: highestDay,
      amount: highestAmount,
    };
  };

  const highestSpendingDay = getHighestSpendingDay(transactions);

  return {
    dashboardStats,
    overallStats,
    dashboardCategorySpending,
    last6MonthsTrends,
    last12MonthsTrends,
    analyticsCategoryTable,
    highestSpendingDay,
    currency,
  };
};
