'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CapitalEntriesTable, type CapitalEntry } from '@/components/capital/capital-entries-table';
import { MOCK_CAPITAL_ENTRIES } from '@/lib/mock-data';


export default function CapitalEntriesPage() {
  const [capitalEntries, setCapitalEntries] = useState(MOCK_CAPITAL_ENTRIES.sort((a, b) => b.transactionDate.getTime() - a.transactionDate.getTime()));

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
