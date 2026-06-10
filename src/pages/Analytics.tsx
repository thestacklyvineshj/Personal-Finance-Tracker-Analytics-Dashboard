import React from 'react';
import { useDerivedStats } from '../hooks/useDerivedStats';
import { SavingsChart } from '../components/SavingsChart';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { formatCurrency } from '../utils/formatCurrency';
import { Calendar, TrendingUp, AlertTriangle, CheckCircle2, ChevronRight, Calculator } from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  const {
    last12MonthsTrends,
    analyticsCategoryTable,
    highestSpendingDay,
    currency,
    overallStats,
  } = useDerivedStats();

  // Find the average monthly expense
  const validMonths = last12MonthsTrends.filter(t => t.Expenses > 0 || t.Income > 0);
  const avgMonthlyExpenses = validMonths.length > 0 
    ? validMonths.reduce((sum, t) => sum + t.Expenses, 0) / validMonths.length 
    : 0;

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 tracking-tight">Financial Insights & Analytics</h2>
        <p className="text-xs text-gray-450 mt-0.5">Explore monthly income profiles, net savings accumulations, and structural spending audits.</p>
      </div>

      {/* Analytics Insights Dashboard highlights */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {/* Highlight 1: Highest Spending Day of the week */}
        <div className="card-hover rounded-2xl border border-gray-100 bg-white p-5 shadow-sm flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
            <Calendar className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-medium text-gray-400">HIGHEST SPENDING DAY</span>
            <h4 className="text-sm font-bold text-gray-900 mt-1">
              {highestSpendingDay.day}
            </h4>
            <p className="text-[10px] text-gray-400 mt-0.5">
              Accumulated {formatCurrency(highestSpendingDay.amount, currency)} in debits
            </p>
          </div>
        </div>

        {/* Highlight 2: Annual Cumulative Net Savings */}
        <div className="card-hover rounded-2xl border border-gray-100 bg-white p-5 shadow-sm flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-500">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-medium text-gray-400">NET CUMULATIVE SAVINGS</span>
            <h4 className={`text-sm font-bold mt-1 ${overallStats.netBalance >= 0 ? 'text-gray-905' : 'text-rose-600'}`}>
              {formatCurrency(overallStats.netBalance, currency)}
            </h4>
            <p className="text-[10px] text-gray-400 mt-0.5">
              Overall savings rate of {overallStats.savingsRate.toFixed(0)}%
            </p>
          </div>
        </div>

        {/* Highlight 3: Monthly Average expenses */}
        <div className="card-hover rounded-2xl border border-gray-100 bg-white p-5 shadow-sm flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-medium text-gray-400">MONTHLY EXPENSE AVG</span>
            <h4 className="text-sm font-bold text-gray-900 mt-1">
              {formatCurrency(avgMonthlyExpenses, currency)}
            </h4>
            <p className="text-[10px] text-gray-400 mt-0.5">
              Derived over active record history
            </p>
          </div>
        </div>
      </div>

      {/* Main Charts block */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Rolling 12-month Income vs Expenses Bar Chart */}
        <div className="card-hover rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-gray-900">Monthly Cash Flow Dynamic</h4>
            <p className="text-[11px] text-gray-400">A rolling 12-month summary of total income stacked with expenses.</p>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={last12MonthsTrends}
                margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="monthName"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }}
                  dy={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                  tickFormatter={(val) => val.toLocaleString()}
                />
                <Tooltip
                  formatter={(value: number) => [formatCurrency(value, currency)]}
                  contentStyle={{
                    backgroundColor: '#fff',
                    borderRadius: '12px',
                    border: '1px solid #f1f5f9',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                    fontSize: '12px',
                    fontFamily: 'Inter, sans-serif'
                  }}
                />
                <Legend
                  verticalAlign="top"
                  height={36}
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{
                    fontSize: '11px',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 500,
                    paddingBottom: '10px'
                  }}
                />
                <Bar name="Income" dataKey="Income" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar name="Expenses" dataKey="Expenses" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Savings Trend Line overlay */}
        <div className="card-hover rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-gray-900">Net Savings Profile</h4>
            <p className="text-[11px] text-gray-400">Month-over-month trend analysis of net retained capital.</p>
          </div>
          <SavingsChart data={last12MonthsTrends} currency={currency} />
        </div>
      </div>

      {/* Category Breakdown list audit table */}
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold text-gray-900">Structural Budget Audit (Current Month)</h4>
          <p className="text-[11px] text-gray-400">Detailed overview of spending, percentage share, and registered limits.</p>
        </div>

        <div className="card-hover w-full overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <table className="w-full border-collapse text-left text-xs text-gray-500">
            <thead className="bg-gray-50/75 text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 border-b border-gray-100">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">Category</th>
                <th scope="col" className="px-6 py-4 font-semibold">Amount Spent</th>
                <th scope="col" className="px-6 py-4 font-semibold">Share Status</th>
                <th scope="col" className="px-6 py-4 font-semibold">Registered Limit</th>
                <th scope="col" className="px-6 py-4 font-semibold">Budget Safe Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-105/60 text-gray-700">
              {analyticsCategoryTable.map((row) => {
                const hasBudgetVal = row.budgetLimit > 0;
                return (
                  <tr key={row.category} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-3.5 font-bold text-gray-900">
                      {row.category}
                    </td>
                    <td className="px-6 py-3.5 font-mono font-semibold text-gray-800">
                      {formatCurrency(row.spent, currency)}
                    </td>
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className="bg-indigo-500 h-full rounded-full" 
                            style={{ width: `${row.percentage}%` }}
                          />
                        </div>
                        <span className="font-mono text-[11px] font-semibold text-gray-500">
                          {row.percentage}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 font-mono text-gray-600">
                      {hasBudgetVal ? formatCurrency(row.budgetLimit, currency) : 'No limit set'}
                    </td>
                    <td className="px-6 py-3.5">
                      {hasBudgetVal ? (
                        row.isExceeded ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 border border-red-100 px-2.5 py-1 text-[10px] font-bold text-red-600">
                            <AlertTriangle className="h-3 w-3" />
                            <span>Overspend Breach</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-600">
                            <CheckCircle2 className="h-3 w-3" />
                            <span>In Bounds</span>
                          </span>
                        )
                      ) : (
                        <span className="text-[11px] font-mono text-gray-400">
                          Configure Goal
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
