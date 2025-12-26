'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { StatCard } from '@/components/dashboard/stat-card';
import { ActionButtonCard } from '@/components/dashboard/action-button-card';
import { Wallet, BarChart, Plus, Minus, BookOpen } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { AddCapitalEntryForm } from '@/components/forms/add-capital-entry-form';
import type { AddCapitalEntryVariant } from '@/components/forms/add-capital-entry-form';
import type { CapitalEntry } from '@/components/capital/capital-entries-table';


const MOCK_DATA = {
  capital: 45206.50,
  todaysProfitLoss: 157.25,
};

const MOCK_CAPITAL_ENTRIES: CapitalEntry[] = [
    { id: '1', transactionDate: new Date('2024-07-22'), type: 'Deposit', source: 'Store Payout', amount: 1250.75 },
    { id: '2', transactionDate: new Date('2024-07-21'), type: 'Withdrawal', source: 'Loan', amount: 500.00 },
    { id: '3', transactionDate: new Date('2024-07-20'), type: 'Deposit', source: 'Personal Investment', amount: 2000.00 },
    { id: '4', transactionDate: new Date('2024-07-19'), type: 'Withdrawal', source: 'Other', amount: 75.50 },
    { id: '5', transactionDate: new Date('2024-07-18'), type: 'Deposit', source: 'Store Payout', amount: 980.20 },
    { id: '6', transactionDate: new Date('2024-07-17'), type: 'Withdrawal', source: 'Other', amount: 120.00 },
    { id: '7', transactionDate: new Date('2024-07-15'), type: 'Deposit', source: 'Store Payout', amount: 1500.00 },
    { id: '8', transactionDate: new Date('2024-07-14'), type: 'Withdrawal', source: 'Loan', amount: 300.00 },
    { id: '9', transactionDate: new Date('2024-07-12'), type: 'Deposit', source: 'Personal Investment', amount: 1000.00 },
    { id: '10', transactionDate: new Date('2024-07-11'), type: 'Withdrawal', source: 'Other', amount: 50.00 },
    { id: '11', transactionDate: new Date('2024-07-10'), type: 'Deposit', source: 'Store Payout', amount: 850.45 },
    { id: '12', transactionDate: new Date('2024-07-09'), type: 'Withdrawal', source: 'Other', amount: 200.00 },
].sort((a, b) => b.transactionDate.getTime() - a.transactionDate.getTime());


export default function CapitalPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogVariant, setDialogVariant] = useState<AddCapitalEntryVariant>('Deposit');
  const [capitalEntries, setCapitalEntries] = useState(MOCK_CAPITAL_ENTRIES);

  const profitLossColor = MOCK_DATA.todaysProfitLoss >= 0 ? 'text-green-600' : 'text-red-600';

  const handleOpenDialog = (variant: AddCapitalEntryVariant) => {
    setDialogVariant(variant);
    setIsDialogOpen(true);
  };

  const handleFormSubmit = (data: any) => {
    console.log('Form data submitted:', data);
    const newEntry: CapitalEntry = {
      id: (capitalEntries.length + 1).toString(),
      ...data,
    };
    const updatedEntries = [newEntry, ...capitalEntries].sort((a, b) => b.transactionDate.getTime() - a.transactionDate.getTime());
    setCapitalEntries(updatedEntries);
    setIsDialogOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8 pt-20 pb-28">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <div className="container mx-auto max-w-sm">
            <div className="text-left mb-6">
              <h1 className="text-2xl font-bold text-foreground">Manage Capital</h1>
              <p className="text-muted-foreground mt-1">
                Track, update, and analyze your capital
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <StatCard
                title="Current Capital"
                value={
                  <>
                    {new Intl.NumberFormat('en-US').format(MOCK_DATA.capital)}
                    <span className="text-lg ml-1">MAD</span>
                  </>
                }
                subtitle="Available Balance"
                icon={<Wallet className="size-6 text-muted-foreground" />}
              />
              <StatCard
                title="Today's P/L"
                value={
                  <>
                    {new Intl.NumberFormat('en-US').format(MOCK_DATA.todaysProfitLoss)}
                    <span className="text-lg ml-1">MAD</span>
                  </>
                }
                subtitle="Since Midnight"
                icon={<BarChart className="size-6 text-muted-foreground" />}
                valueClassName={profitLossColor}
              />

              <div className="col-span-1" onClick={() => handleOpenDialog('Deposit')}>
                <DialogTrigger asChild>
                  <ActionButtonCard
                    title="Add Income"
                    icon={<Plus className="size-8 text-primary" />}
                  />
                </DialogTrigger>
              </div>
              <div className="col-span-1" onClick={() => handleOpenDialog('Withdrawal')}>
                 <DialogTrigger asChild>
                  <ActionButtonCard
                    title="Add Expense"
                    icon={<Minus className="size-8 text-primary" />}
                  />
                </DialogTrigger>
              </div>

               <Link href="/capital/entries" className="col-span-2">
                 <div className="bg-card shadow-md hover:shadow-lg transition-shadow duration-300 rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:bg-accent">
                    <div>
                        <h3 className="font-semibold text-card-foreground">Capital Entries</h3>
                        <p className="text-sm text-muted-foreground">Latest transactions first</p>
                    </div>
                    <BookOpen className="size-8 text-primary" />
                </div>
              </Link>

            </div>
          </div>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Capital Entry</DialogTitle>
              <DialogDescription>
                Record a new {dialogVariant === 'Deposit' ? 'income' : 'expense'}.
              </DialogDescription>
            </DialogHeader>
            <AddCapitalEntryForm 
              variant={dialogVariant} 
              onSubmit={handleFormSubmit}
              onCancel={() => setIsDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </main>
      <Footer />
    </div>
  );
}
