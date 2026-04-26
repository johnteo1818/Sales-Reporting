'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { submissionSchema } from '@/lib/validations/submission';
import { getDayFromDate, calculateRegisterCollection } from '@/lib/utils/date';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { AlertCircle, CheckCircle, ArrowLeft, Save } from 'lucide-react';

interface FormValues {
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
}

interface SalesFormProps {
  userId: string;
}

export function SalesForm({ userId }: SalesFormProps) {
  const router = useRouter();
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(submissionSchema) as never,
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      shift: 'Shift 1',
      coins: 0,
      debtor_pymt: 0,
      debtor_owe: 0,
      rebate: 0,
      owner_motor: 0,
      cash_out: 0,
      other: 0,
      visa: 0,
      master: 0,
      fleet: 0,
      debit: 0,
      tng_qr: 0,
      e_wallet: 0,
      duit_now: 0,
      redemption: 0,
      manual_cc: 0,
      register_collection: 0,
    },
  });

  const dateValue = watch('date');
  const watchFields = watch();

  useEffect(() => {
    if (dateValue) {
      const day = getDayFromDate(dateValue);
      setValue('day', day);
    }
  }, [dateValue, setValue]);

  useEffect(() => {
    const collection = calculateRegisterCollection({
      coins: watchFields.coins,
      debtor_pymt: watchFields.debtor_pymt,
      debtor_owe: watchFields.debtor_owe,
      rebate: watchFields.rebate,
      owner_motor: watchFields.owner_motor,
      cash_out: watchFields.cash_out,
      other: watchFields.other,
      visa: watchFields.visa,
      master: watchFields.master,
      fleet: watchFields.fleet,
      debit: watchFields.debit,
      tng_qr: watchFields.tng_qr,
      e_wallet: watchFields.e_wallet,
      duit_now: watchFields.duit_now,
      redemption: watchFields.redemption,
      manual_cc: watchFields.manual_cc,
    });
    setValue('register_collection', collection);
  }, [watchFields, setValue]);

  const onSubmit = async (data: FormValues) => {
    setSubmitStatus('idle');
    setErrorMessage('');

    const supabase = createClient();

    try {
      const { error } = await supabase.from('sales_submissions').insert({
        user_id: userId,
        date: data.date,
        day: data.day,
        shift: data.shift,
        cashier: data.cashier,
        notes: data.notes || null,
        coins: data.coins,
        debtor_pymt: data.debtor_pymt,
        debtor_owe: data.debtor_owe,
        rebate: data.rebate,
        owner_motor: data.owner_motor,
        cash_out: data.cash_out,
        other: data.other,
        visa: data.visa,
        master: data.master,
        fleet: data.fleet,
        debit: data.debit,
        tng_qr: data.tng_qr,
        e_wallet: data.e_wallet,
        duit_now: data.duit_now,
        redemption: data.redemption,
        manual_cc: data.manual_cc,
        register_collection: data.register_collection,
      });

      if (error) throw error;

      setSubmitStatus('success');
      reset();
      setTimeout(() => {
        router.push('/submissions');
      }, 1500);
    } catch (err: unknown) {
      setSubmitStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Failed to submit');
    }
  };

  const shiftOptions = [
    { value: 'Shift 1', label: 'Shift 1' },
    { value: 'Shift 2', label: 'Shift 2' },
    { value: 'Shift 3', label: 'Shift 3' },
  ];

  const numberFieldProps = {
    step: '0.01' as const,
    min: '0' as const,
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <CardTitle>New Sales Submission</CardTitle>
            <p className="text-sm text-gray-500 mt-1">Enter your daily sales data below</p>
          </div>
        </div>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-6">
          {submitStatus === 'success' && (
            <div className="flex items-center gap-2 p-4 rounded-lg bg-green-50 text-green-700">
              <CheckCircle className="h-5 w-5" />
              <span>Submission saved successfully! Redirecting...</span>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="flex items-center gap-2 p-4 rounded-lg bg-red-50 text-red-700">
              <AlertCircle className="h-5 w-5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Input
              label="Date"
              type="date"
              {...register('date')}
              error={errors.date?.message}
            />

            <Input
              label="Day"
              value={watchFields.day || ''}
              disabled
              className="bg-gray-50"
            />

            <Select
              label="Shift"
              options={shiftOptions}
              {...register('shift')}
              error={errors.shift?.message}
            />

            <Input
              label="Cashier Name"
              placeholder="Enter cashier name"
              {...register('cashier')}
              error={errors.cashier?.message}
            />
          </div>

          <Textarea
            label="Notes"
            placeholder="Additional notes (optional)"
            {...register('notes')}
          />

          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Cash & Payment Details</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Input
                label="Coins"
                type="number"
                {...numberFieldProps}
                {...register('coins', { valueAsNumber: true })}
                error={errors.coins?.message}
              />

              <Input
                label="Debtor Payment"
                type="number"
                {...numberFieldProps}
                {...register('debtor_pymt', { valueAsNumber: true })}
                error={errors.debtor_pymt?.message}
              />

              <Input
                label="Debtor Owe"
                type="number"
                {...numberFieldProps}
                {...register('debtor_owe', { valueAsNumber: true })}
                error={errors.debtor_owe?.message}
              />

              <Input
                label="Rebate"
                type="number"
                {...numberFieldProps}
                {...register('rebate', { valueAsNumber: true })}
                error={errors.rebate?.message}
              />

              <Input
                label="Owner Motor"
                type="number"
                {...numberFieldProps}
                {...register('owner_motor', { valueAsNumber: true })}
                error={errors.owner_motor?.message}
              />

              <Input
                label="Cash Out"
                type="number"
                {...numberFieldProps}
                {...register('cash_out', { valueAsNumber: true })}
                error={errors.cash_out?.message}
              />

              <Input
                label="Other"
                type="number"
                {...numberFieldProps}
                {...register('other', { valueAsNumber: true })}
                error={errors.other?.message}
              />
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Card Payments</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Input
                label="Visa"
                type="number"
                {...numberFieldProps}
                {...register('visa', { valueAsNumber: true })}
                error={errors.visa?.message}
              />

              <Input
                label="Mastercard"
                type="number"
                {...numberFieldProps}
                {...register('master', { valueAsNumber: true })}
                error={errors.master?.message}
              />

              <Input
                label="Fleet"
                type="number"
                {...numberFieldProps}
                {...register('fleet', { valueAsNumber: true })}
                error={errors.fleet?.message}
              />

              <Input
                label="Debit"
                type="number"
                {...numberFieldProps}
                {...register('debit', { valueAsNumber: true })}
                error={errors.debit?.message}
              />
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">E-Wallet & Other</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Input
                label="TNG QR"
                type="number"
                {...numberFieldProps}
                {...register('tng_qr', { valueAsNumber: true })}
                error={errors.tng_qr?.message}
              />

              <Input
                label="E-Wallet"
                type="number"
                {...numberFieldProps}
                {...register('e_wallet', { valueAsNumber: true })}
                error={errors.e_wallet?.message}
              />

              <Input
                label="DuitNow"
                type="number"
                {...numberFieldProps}
                {...register('duit_now', { valueAsNumber: true })}
                error={errors.duit_now?.message}
              />

              <Input
                label="Redemption"
                type="number"
                {...numberFieldProps}
                {...register('redemption', { valueAsNumber: true })}
                error={errors.redemption?.message}
              />

              <Input
                label="Manual CC"
                type="number"
                {...numberFieldProps}
                {...register('manual_cc', { valueAsNumber: true })}
                error={errors.manual_cc?.message}
              />
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6 bg-gray-50 -mx-6 px-6 py-4">
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-gray-900">Register Collection</span>
              <span className="text-2xl font-bold text-blue-600">
                {watchFields.register_collection?.toFixed(2) || '0.00'}
              </span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex gap-3">
          <Button type="submit" disabled={isSubmitting}>
            <Save className="h-4 w-4 mr-2" />
            {isSubmitting ? 'Saving...' : 'Save Submission'}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
