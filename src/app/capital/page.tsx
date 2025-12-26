'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { StatCard } from '@/components/dashboard/stat-card';
import { ActionButtonCard } from '@/components/dashboard/action-button-card';
import { Wallet, BarChart, Plus, Minus } from 'lucide-react';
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

const MOCK_DATA = {
  capital: 45206.50,
  todaysProfitLoss: 157.25,
};

export default function CapitalPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogVariant, setDialogVariant] = useState<AddCapitalEntryVariant>('Deposit');

  const profitLossColor = MOCK_DATA.todaysProfitLoss >= 0 ? 'text-green-600' : 'text-red-600';

  const handleOpenDialog = (variant: AddCapitalEntryVariant) => {
    setDialogVariant(variant);
    setIsDialogOpen(true);
  };

  const handleFormSubmit = (data: any) => {
    console.log('Form data submitted:', data);
    setIsDialogOpen(false);
    // Here you would typically handle the form submission,
    // e.g., send data to an API, update state, etc.
  };

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8 pt-20 pb-20">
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
                value={new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(MOCK_DATA.capital)}
                subtitle="Available Balance"
                icon={<Wallet className="size-6 text-muted-foreground" />}
              />
              <StatCard
                title="Today's P/L"
                value={new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(MOCK_DATA.todaysProfitLoss)}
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
