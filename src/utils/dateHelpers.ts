export const getStartOfPeriod = (period: 'week' | 'month' | 'year' | 'all'): Date => {
  const now = new Date();
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);

  if (period === 'week') {
    // 7 days ago
    start.setDate(now.getDate() - 6);
  } else if (period === 'month') {
    // Current month starting from 1st day
    start.setDate(1);
  } else if (period === 'year') {
    // Current year starting from Jan 1st
    start.setMonth(0, 1);
  } else {
    return new Date(0); // Epoch
  }
  return start;
};

export const getCurrentMonthString = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
};

export const getDayOfWeekName = (dateStr: string): string => {
  const date = new Date(dateStr);
  const options: Intl.DateTimeFormatOptions = { weekday: 'long' };
  return new Intl.DateTimeFormat('en-US', options).format(date);
};

export const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};
