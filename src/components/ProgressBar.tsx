import React from 'react';

interface ProgressBarProps {
  percentage: number;
  heightClass?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ 
  percentage, 
  heightClass = 'h-2' 
}) => {
  const cappedPercentage = Math.min(100, Math.max(0, percentage));
  
  // Decide the color scheme based on utilization percent
  let barColor = 'bg-indigo-600';
  if (percentage >= 100) {
    barColor = 'bg-red-500 animate-pulse';
  } else if (percentage >= 85) {
    barColor = 'bg-amber-500';
  } else if (percentage >= 50) {
    barColor = 'bg-indigo-500';
  } else {
    barColor = 'bg-emerald-500';
  }

  return (
    <div className="w-full">
      {/* Progress Track */}
      <div className={`w-full overflow-hidden rounded-full bg-gray-100 ${heightClass}`}>
        <div 
          className={`rounded-full transition-all duration-500 ease-out ${barColor} ${heightClass}`}
          style={{ width: `${cappedPercentage}%` }}
        />
      </div>
    </div>
  );
};
