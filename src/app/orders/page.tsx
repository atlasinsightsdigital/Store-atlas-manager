'use client';

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { StatCard } from '@/components/dashboard/stat-card';
import { ActionButtonCard } from '@/components/dashboard/action-button-card';
import { Package, Truck, PackagePlus, Archive } from 'lucide-react';
import Link from 'next/link';

const MOCK_DATA = {
  pendingOrders: 12,
  inTransit: 5,
};

export default function OrdersPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8 pt-20 pb-20">
        <div className="container mx-auto max-w-sm">
          <div className="text-left mb-6">
            <h1 className="text-2xl font-bold text-foreground">Manage Orders</h1>
            <p className="text-muted-foreground mt-1">
              Track fulfillment and manage your orders
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <StatCard
              title="Pending"
              value={MOCK_DATA.pendingOrders.toString()}
              subtitle="Orders to fulfill"
              icon={<Package className="size-6 text-muted-foreground" />}
            />
            <StatCard
              title="In Transit"
              value={MOCK_DATA.inTransit.toString()}
              subtitle="Shipped orders"
              icon={<Truck className="size-6 text-muted-foreground" />}
            />

            <Link href="#" className="col-span-1">
              <ActionButtonCard
                title="Create Order"
                icon={<PackagePlus className="size-8 text-primary" />}
              />
            </Link>
            <Link href="#" className="col-span-1">
              <ActionButtonCard
                title="View Archive"
                icon={<Archive className="size-8 text-primary" />}
              />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
