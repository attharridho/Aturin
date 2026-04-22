export type Category = 'Food' | 'Transport' | 'Shopping' | 'Entertainment' | 'Health' | 'Education' | 'Other';

export interface Expense {
  id: string;
  amount: number;
  category: Category;
  description: string;
  date: Date;
}

export interface AIInsight {
  title: string;
  description: string;
  type: 'warning' | 'info' | 'success';
}

export interface PredictionState {
  exhaustionDate: string;
  daysRemaining: number;
  riskLevel: 'safe' | 'warning' | 'critical';
}
