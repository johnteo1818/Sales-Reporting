export interface SalesSubmission {
  id?: string;
  user_id?: string;
  date: string;
  day: string;
  shift: string;
  cashier: string;
  notes?: string;
  coins: number;
  debtor_pymt: number;
  debtor_owe: number;
  rebate: number;
  owner_motor: number;
  cash_out: number;
  other: number;
  visa: number;
  master: number;
  fleet: number;
  debit: number;
  tng_qr: number;
  e_wallet: number;
  duit_now: number;
  redemption: number;
  manual_cc: number;
  register_collection: number;
  created_at?: string;
  updated_at?: string;
}

export interface SubmissionFilters {
  startDate?: string;
  endDate?: string;
  shift?: string;
  cashier?: string;
  page?: number;
  limit?: number;
}

export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export type Shift = 'Shift 1' | 'Shift 2' | 'Shift 3';
