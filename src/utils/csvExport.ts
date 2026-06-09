import { Transaction } from '../types';

export const exportTransactionsToCSV = (transactions: Transaction[], filename = 'transactions.csv') => {
  const headers = ['ID', 'Date', 'Description', 'Type', 'Category', 'Amount', 'Notes', 'Created At'];
  const rows = transactions.map((t) => [
    t.id,
    t.date,
    `"${t.description.replace(/"/g, '""')}"`,
    t.type,
    `"${t.category.replace(/"/g, '""')}"`,
    t.amount,
    t.notes ? `"${t.notes.replace(/"/g, '""')}"` : '',
    t.createdAt,
  ]);

  const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
