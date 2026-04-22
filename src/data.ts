import { Expense } from './types';

export const INITIAL_EXPENSES: Expense[] = [
  {
    id: '1',
    amount: 150000,
    category: 'Food',
    description: 'Boba Tea & Snacks',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1) // Yesterday
  },
  {
    id: '2',
    amount: 120000,
    category: 'Transport',
    description: 'Taxi ke Kampus',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2)
  },
  {
    id: '3',
    amount: 450000,
    category: 'Shopping',
    description: 'Thrift Store Finds',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3)
  },
  {
    id: '4',
    amount: 80000,
    category: 'Food',
    description: 'Kopi Harian',
    date: new Date()
  },
  {
    id: '5',
    amount: 250000,
    category: 'Entertainment',
    description: 'Nonton Bioskop',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4)
  }
];

export const MONTHLY_BUDGET = 8000000;
export const CURRENT_BALANCE = 3200000;
