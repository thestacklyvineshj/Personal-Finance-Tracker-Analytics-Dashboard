import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { formatCurrency } from '../utils/formatCurrency';

interface TrendDataPoint {
  monthName: string;
  Income: number;
  Expenses: number;
}

interface IncomeExpenseChartProps {
  data: TrendDataPoint[];
  currency: string;
}

export const IncomeExpenseChart: React.FC<IncomeExpenseChartProps> = ({ data, currency }) => {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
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
          <Line
            name="Income"
            type="monotone"
            dataKey="Income"
            stroke="#10b981" // emerald-500
            strokeWidth={3}
            dot={{ r: 4, strokeWidth: 0, fill: '#10b981' }}
            activeDot={{ r: 6 }}
          />
          <Line
            name="Expenses"
            type="monotone"
            dataKey="Expenses"
            stroke="#6366f1" // indigo-500
            strokeWidth={3}
            dot={{ r: 4, strokeWidth: 0, fill: '#6366f1' }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
