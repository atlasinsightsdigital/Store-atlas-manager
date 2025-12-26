'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { StatCard } from '@/components/dashboard/stat-card';
import { ActionButtonCard } from '@/components/dashboard/action-button-card';
import { Package, Truck, PackagePlus, BookOpen, Clock, Banknote } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { CreateOrderForm } from '@/components/forms/create-order-form';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MOCK_ORDERS } from '@/lib/mock-data';

export default function OrdersPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const pendingOrders = MOCK_ORDERS.filter(o => o.status === 'Pending').length;
  const inTransit = MOCK_ORDERS.filter(o => o.status === 'Shipped').length;
  const payoutWaitingCount = MOCK_ORDERS.filter(o => o.payout === 'Pending').length;
  const payoutWaitingValue = MOCK_ORDERS.filter(o => o.payout === 'Pending').reduce((sum, order) => sum + order.total, 0);

  const handleFormSubmit = (data: any) => {
    console.log('Order form data submitted:', data);
    setIsDialogOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8 pt-20 pb-28">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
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
                value={pendingOrders.toString()}
                subtitle="Orders to fulfill"
                icon={<Package className="size-6 text-muted-foreground" />}
              />
              <StatCard
                title="In Transit"
                value={inTransit.toString()}
                subtitle="Shipped orders"
                icon={<Truck className="size-6 text-muted-foreground" />}
              />
              <StatCard
                title="Payout Waiting"
                value={payoutWaitingCount.toString()}
                subtitle="Orders"
                icon={<Clock className="size-6 text-muted-foreground" />}
              />
               <StatCard
                title="Payout Waiting"
                value={
                  <>
                    {new Intl.NumberFormat('en-US').format(payoutWaitingValue)}
                    <span className="text-lg ml-1">MAD</span>
                  </>
                }
                subtitle="Total Value"
                icon={<Banknote className="size-6 text-muted-foreground" />}
              />

              <div className="col-span-1">
                <DialogTrigger asChild>
                  <div onClick={() => setIsDialogOpen(true)} className="h-full">
                     <ActionButtonCard
                        title="Create New Order"
                        icon={<PackagePlus className="size-8 text-primary" />}
                      />
                  </div>
                </DialogTrigger>
              </div>
              <Link href="/orders/entries" className="col-span-1">
                 <ActionButtonCard
                    title="Manage Orders"
                    icon={<BookOpen className="size-8 text-primary" />}
                  />
              </Link>
            </div>
          </div>
          <DialogContent className="sm:max-w-3xl h-screen">
            <ScrollArea className="h-full">
              <div className="p-6 pt-0">
                <DialogHeader>
                  <DialogTitle>Add New Order</DialogTitle>
                  <DialogDescription>
                    Create a new order from your store or manual entry.
                  </DialogDescription>
                </DialogHeader>
                <CreateOrderForm 
                  onSubmit={handleFormSubmit}
                  onCancel={() => setIsDialogOpen(false)}
                />
              </div>
            </ScrollArea>
          </DialogContent>
        </Dialog>
      </main>
      <Footer />
    </div>
  );
}
