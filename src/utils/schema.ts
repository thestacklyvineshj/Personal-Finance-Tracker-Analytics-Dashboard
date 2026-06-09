import { z } from 'zod';

export const transactionSchema = z.object({
  description: z.string().min(3, 'Minimum 3 characters required'),
  amount: z.number({ message: 'Must be a number' }).positive('Must be a positive value'),
  category: z.string().min(1, 'Category is required'),
  type: z.enum(['income', 'expense']),
  date: z.string().refine(
    (d) => {
      const selectedDate = new Date(d);
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      return selectedDate <= today;
    },
    {
      message: 'Date cannot be in the future',
    }
  ),
  notes: z.string().optional(),
});

export const budgetGoalSchema = z.object({
  category: z.string().min(1, 'Category is required'),
  monthlyLimit: z.number({ message: 'Must be a number' }).positive('Must be a positive value'),
  month: z.string().regex(/^\d{4}-\d{2}$/, 'Month must be in YYYY-MM format'),
});
