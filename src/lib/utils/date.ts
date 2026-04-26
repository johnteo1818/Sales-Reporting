import { format, parseISO } from 'date-fns';
import type { DayOfWeek } from '@/types';

const DAY_MAP: Record<number, DayOfWeek> = {
  0: 'Sunday',
  1: 'Monday',
  2: 'Tuesday',
  3: 'Wednesday',
  4: 'Thursday',
  5: 'Friday',
  6: 'Saturday',
};

export function getDayFromDate(dateString: string): DayOfWeek {
  const date = parseISO(dateString);
  const dayIndex = date.getDay();
  return DAY_MAP[dayIndex];
}

export function formatDateForInput(dateString: string): string {
  return format(parseISO(dateString), 'yyyy-MM-dd');
}

export function formatDateForDisplay(dateString: string): string {
  return format(parseISO(dateString), 'MMM dd, yyyy');
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-MY', {
    style: 'currency',
    currency: 'MYR',
  }).format(amount);
}

export function calculateRegisterCollection(data: {
  coins?: number;
  debtor_pymt?: number;
  debtor_owe?: number;
  rebate?: number;
  owner_motor?: number;
  cash_out?: number;
  other?: number;
  visa?: number;
  master?: number;
  fleet?: number;
  debit?: number;
  tng_qr?: number;
  e_wallet?: number;
  duit_now?: number;
  redemption?: number;
  manual_cc?: number;
}): number {
  const fields = [
    data.coins,
    data.debtor_pymt,
    data.debtor_owe,
    data.rebate,
    data.owner_motor,
    data.cash_out,
    data.other,
    data.visa,
    data.master,
    data.fleet,
    data.debit,
    data.tng_qr,
    data.e_wallet,
    data.duit_now,
    data.redemption,
    data.manual_cc,
  ];

  return fields.reduce((sum: number, val) => sum + (val ?? 0), 0);
}
