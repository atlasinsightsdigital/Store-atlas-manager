'use client';

import { Header } from '@/components/layout/header';
import { StatCard } from '@/components/dashboard/stat-card';
import { ActionButtonCard } from '@/components/dashboard/action-button-card';
import { Wallet, Receipt, BarChart, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

const MOCK_DATA = {
  capital: 45206.50,
  totalOrders: 125,
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="container mx-auto max-w-sm">
          <div className="grid grid-cols-2 gap-4">
            {/* Top Row: Stat Cards */}
            <StatCard
              title="Capital"
              value={new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(MOCK_DATA.capital)}
              subtitle="Current Balance"
              icon={<Wallet className="size-6 text-muted-foreground" />}
            />
            <StatCard
              title="Total Orders"
              value={MOCK_DATA.totalOrders.toString()}
              subtitle="All Time"
              icon={<Receipt className="size-6 text-muted-foreground" />}
            />

            {/* Bottom Row: Action Cards */}
            <Link href="/capital" className="col-span-1">
              <ActionButtonCard
                title="Manage Capital"
                icon={<BarChart className="size-8 text-primary" />}
              />
            </Link>
            <Link href="/orders" className="col-span-1">
              <ActionButtonCard
                title="Manage Orders"
                icon={<ShoppingBag className="size-8 text-primary" />}
              />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
