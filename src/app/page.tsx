'use client';

import { Header } from '@/components/layout/header';
import { ActionCard } from '@/components/dashboard/action-card';
import { Package, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const MOCK_DATA = {
  revenue: 120550.75,
  expenses: 75344.25,
  orderCount: 42,
  pendingOrders: 5,
};

export default function Home() {
  const profit = MOCK_DATA.revenue - MOCK_DATA.expenses;

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8 pb-24">
        <div className="container mx-auto max-w-sm">
          <div className="flex flex-col gap-6">
            <ActionCard
              icon={<Package className="size-8 text-primary" />}
              title="Orders"
              description="You have new orders waiting for fulfillment."
            >
              <div className="flex items-center justify-between mt-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Orders</p>
                  <p className="text-2xl font-bold">{MOCK_DATA.orderCount}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold text-primary">{MOCK_DATA.pendingOrders}</p>
                </div>
                <Button variant="ghost" size="icon" asChild>
                  <Link href="#">
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
            </ActionCard>

            <ActionCard
              icon={<TrendingUp className="size-8 text-primary" />}
              title="Capital"
              description="An overview of your financial performance."
            >
                <div className="flex items-center justify-between mt-4">
                <div>
                  <p className="text-sm text-muted-foreground">Revenue</p>
                  <p className="text-2xl font-bold">
                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(MOCK_DATA.revenue)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Profit</p>
                  <p className="text-2xl font-bold">
                     {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(profit)}
                  </p>
                </div>
                 <Button variant="ghost" size="icon" asChild>
                  <Link href="#">
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
            </ActionCard>
          </div>
        </div>
      </main>
    </div>
  );
}
