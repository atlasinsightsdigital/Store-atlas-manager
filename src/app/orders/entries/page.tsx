'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { OrdersTable, type Order } from '@/components/orders/orders-table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { CreateOrderForm } from '@/components/forms/create-order-form';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MOCK_ORDERS } from '@/lib/mock-data';


export default function OrderEntriesPage() {
  const [orders, setOrders] = useState(MOCK_ORDERS.sort((a, b) => b.orderDate.getTime() - a.orderDate.getTime()));
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const handleRowClick = (order: Order) => {
    setSelectedOrder(order);
    setIsDialogOpen(true);
  };

  const handleFormSubmit = (data: any) => {
    console.log('Order form data submitted:', data);
    if (selectedOrder) {
      const updatedOrders = orders.map((order) => 
        order.id === selectedOrder.id ? { ...order, ...data, total: data.orderPrice, id: selectedOrder.id, payout: order.payout } : order
      );
      setOrders(updatedOrders);
    }
    setIsDialogOpen(false);
    setSelectedOrder(null);
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    setSelectedOrder(null);
  }

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8 pt-20 pb-32">
        <div className="container mx-auto max-w-4xl">
            <div className="text-left mb-6">
                <h1 className="text-2xl font-bold text-foreground">Manage Orders</h1>
                <p className="text-muted-foreground mt-1">Latest orders first</p>
            </div>
            <OrdersTable data={orders} onRowClick={handleRowClick} />
        </div>
      </main>
      <Footer />
       <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
          <DialogContent className="sm:max-w-3xl h-screen">
            <ScrollArea className="h-full">
              <div className="p-6 pt-0">
                <DialogHeader>
                  <DialogTitle>Edit Order</DialogTitle>
                  <DialogDescription>
                    Update the details for order #{selectedOrder?.orderId}.
                  </DialogDescription>
                </DialogHeader>
                <CreateOrderForm 
                  onSubmit={handleFormSubmit}
                  onCancel={handleDialogClose}
                  initialData={selectedOrder}
                />
              </div>
            </ScrollArea>
          </DialogContent>
        </Dialog>
    </div>
  );
}
