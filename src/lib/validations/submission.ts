import { z } from 'zod';

export const submissionSchema = z.object({
  date: z.string().min(1, 'Date is required'),
  day: z.string().min(1, 'Day is required'),
  shift: z.enum(['Shift 1', 'Shift 2', 'Shift 3']),
  cashier: z.string().min(1, 'Cashier name is required'),
  notes: z.string().optional(),
  coins: z.number().min(0).default(0),
  debtor_pymt: z.number().min(0).default(0),
  debtor_owe: z.number().min(0).default(0),
  rebate: z.number().min(0).default(0),
  owner_motor: z.number().min(0).default(0),
  cash_out: z.number().min(0).default(0),
  other: z.number().min(0).default(0),
  visa: z.number().min(0).default(0),
  master: z.number().min(0).default(0),
  fleet: z.number().min(0).default(0),
  debit: z.number().min(0).default(0),
  tng_qr: z.number().min(0).default(0),
  e_wallet: z.number().min(0).default(0),
  duit_now: z.number().min(0).default(0),
  redemption: z.number().min(0).default(0),
  manual_cc: z.number().min(0).default(0),
  register_collection: z.number().min(0).default(0),
});

export type SubmissionFormData = z.infer<typeof submissionSchema>;

export const submissionInputSchema = z.object({
  date: z.string(),
  day: z.string(),
  shift: z.string(),
  cashier: z.string(),
  notes: z.string().optional(),
  coins: z.union([z.string(), z.number()]),
  debtor_pymt: z.union([z.string(), z.number()]),
  debtor_owe: z.union([z.string(), z.number()]),
  rebate: z.union([z.string(), z.number()]),
  owner_motor: z.union([z.string(), z.number()]),
  cash_out: z.union([z.string(), z.number()]),
  other: z.union([z.string(), z.number()]),
  visa: z.union([z.string(), z.number()]),
  master: z.union([z.string(), z.number()]),
  fleet: z.union([z.string(), z.number()]),
  debit: z.union([z.string(), z.number()]),
  tng_qr: z.union([z.string(), z.number()]),
  e_wallet: z.union([z.string(), z.number()]),
  duit_now: z.union([z.string(), z.number()]),
  redemption: z.union([z.string(), z.number()]),
  manual_cc: z.union([z.string(), z.number()]),
  register_collection: z.union([z.string(), z.number()]),
});

export type SubmissionInput = z.infer<typeof submissionInputSchema>;
