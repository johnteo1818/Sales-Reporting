'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { formatDateForDisplay, formatCurrency } from '@/lib/utils/date';
import type { SalesSubmission } from '@/types';
import { Plus, Download, Trash2, FileSpreadsheet, TrendingUp } from 'lucide-react';
import * as XLSX from 'xlsx';

export default function SubmissionsPage() {
  const router = useRouter();
  const [submissions, setSubmissions] = useState<SalesSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [shiftFilter, setShiftFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const fetchSubmissions = async (userId: string) => {
    const supabase = createClient();
    setLoading(true);
    const { data, error } = await supabase
      .from('sales_submissions')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false });

    if (!error && data) {
      setSubmissions(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    const supabase = createClient();

    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
        return;
      }
      setUser(user);
      fetchSubmissions(user.id);
    };

    getUser();
  }, [router]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this submission?')) return;
    const supabase = createClient();

    const { error } = await supabase.from('sales_submissions').delete().eq('id', id);
    if (!error && user) {
      fetchSubmissions(user.id);
    }
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
  };

  const exportToExcel = () => {
    const exportData = filteredSubmissions.map((sub) => ({
      Date: sub.date,
      Day: sub.day,
      Shift: sub.shift,
      Cashier: sub.cashier,
      Notes: sub.notes || '',
      Coins: sub.coins,
      'Debtor Pymt': sub.debtor_pymt,
      'Debtor Owe': sub.debtor_owe,
      Rebate: sub.rebate,
      'Owner Motor': sub.owner_motor,
      'Cash Out': sub.cash_out,
      Other: sub.other,
      Visa: sub.visa,
      Master: sub.master,
      Fleet: sub.fleet,
      Debit: sub.debit,
      'TNG QR': sub.tng_qr,
      'E-wallet': sub.e_wallet,
      'Duit Now': sub.duit_now,
      Redemption: sub.redemption,
      'Manual CC': sub.manual_cc,
      'Register Collection': sub.register_collection,
    }));

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sales Submissions');
    XLSX.writeFile(wb, `sales_submissions_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((sub) => {
      const matchesSearch = !searchQuery ||
        sub.cashier.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesShift = !shiftFilter || sub.shift === shiftFilter;
      const matchesDateFrom = !dateFrom || sub.date >= dateFrom;
      const matchesDateTo = !dateTo || sub.date <= dateTo;
      return matchesSearch && matchesShift && matchesDateFrom && matchesDateTo;
    });
  }, [submissions, searchQuery, shiftFilter, dateFrom, dateTo]);

  const shiftOptions = [
    { value: '', label: 'All Shifts' },
    { value: 'Shift 1', label: 'Shift 1' },
    { value: 'Shift 2', label: 'Shift 2' },
    { value: 'Shift 3', label: 'Shift 3' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-blue-600" />
                <span className="font-semibold text-lg text-gray-900">Sales Reporting</span>
              </Link>
            </div>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Sales Submissions</h1>
            <p className="text-gray-600 mt-1">View and manage your sales entries</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={exportToExcel} disabled={filteredSubmissions.length === 0}>
              <Download className="h-4 w-4 mr-2" />
              Export to Excel
            </Button>
            <Link href="/submissions/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Submission
              </Button>
            </Link>
          </div>
        </div>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Input
                placeholder="Search by cashier..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Select
                options={shiftOptions}
                value={shiftFilter}
                onChange={(e) => setShiftFilter(e.target.value)}
              />
              <Input
                type="date"
                label="From Date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
              <Input
                type="date"
                label="To Date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            {filteredSubmissions.length === 0 ? (
              <div className="text-center py-12">
                <FileSpreadsheet className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900">No submissions found</h3>
                <p className="text-gray-500 mt-1">
                  {submissions.length === 0
                    ? 'Start by creating your first sales submission.'
                    : 'Try adjusting your filters.'}
                </p>
                {submissions.length === 0 && (
                  <Link href="/submissions/new" className="mt-4 inline-block">
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      New Submission
                    </Button>
                  </Link>
                )}
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Day</TableHead>
                    <TableHead>Shift</TableHead>
                    <TableHead>Cashier</TableHead>
                    <TableHead>Register Collection</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSubmissions.map((sub) => (
                    <TableRow key={sub.id}>
                      <TableCell>{formatDateForDisplay(sub.date)}</TableCell>
                      <TableCell>{sub.day}</TableCell>
                      <TableCell>{sub.shift}</TableCell>
                      <TableCell>{sub.cashier}</TableCell>
                      <TableCell>{formatCurrency(sub.register_collection)}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(sub.id!)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
