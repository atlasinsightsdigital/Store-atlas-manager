'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CapitalEntriesTable, type CapitalEntry } from '@/components/capital/capital-entries-table';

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


export default function CapitalEntriesPage() {
  const [capitalEntries, setCapitalEntries] = useState(MOCK_CAPITAL_ENTRIES);

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8 pt-20 pb-32">
        <div className="container mx-auto max-w-4xl">
            <div className="text-left mb-6">
                <h1 className="text-2xl font-bold text-foreground">Capital Entries</h1>
                <p className="text-muted-foreground mt-1">Latest transactions first</p>
            </div>
            <CapitalEntriesTable data={capitalEntries} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
