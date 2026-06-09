import React from 'react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend 
} from 'recharts';
import { formatCurrency } from '../utils/formatCurrency';

interface CategoryDataPoint {
  name: string;
  value: number;
  percentage: number;
}

interface CategoryPieChartProps {
  data: CategoryDataPoint[];
  currency: string;
}

const COLORS = [
  '#6366f1', // indigo-500
  '#f43f5e', // rose-500
  '#ef4444', // red-500
  '#10b981', // emerald-500
  '#f59e0b', // amber-500
  '#3b82f6', // blue-500
  '#8b5cf6', // violet-500
  '#ec4899', // pink-500
  '#06b6d4', // cyan-500
  '#14b8a6', // teal-500
  '#64748b', // slate-500
];

export const CategoryPieChart: React.FC<CategoryPieChartProps> = ({ data, currency }) => {
  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl bg-gray-50/50 text-xs font-medium text-gray-400">
        No spending recorded for this selection
      </div>
    );
  }

  // Custom cell renderer or parameters
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="55%"
            innerRadius={65}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: number) => [formatCurrency(value, currency), 'Spending']}
            contentStyle={{ 
              backgroundColor: '#fff', 
              borderRadius: '12px', 
              border: '1px solid #f1f2f6',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              fontSize: '12px',
              fontFamily: 'Inter, sans-serif'
            }}
          />
          <Legend 
            verticalAlign="top" 
            height={40}
            iconType="circle"
            iconSize={8}
            wrapperStyle={{
              fontSize: '11px',
              fontFamily: 'Inter, sans-serif',
              fontWeight: 500,
              paddingBottom: '10px'
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
