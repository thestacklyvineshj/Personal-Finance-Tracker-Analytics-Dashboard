import { CURRENCY_SYMBOLS } from './constants';

export const formatCurrency = (amount: number, currency: string): string => {
  const symbol = CURRENCY_SYMBOLS[currency] || '$';
  const prefix = amount < 0 ? '-' : '';
  const absAmount = Math.abs(amount);
  return `${prefix}${symbol}${absAmount.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};
