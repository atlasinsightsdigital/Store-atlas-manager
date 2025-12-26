'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { OrdersTable, type Order } from '@/components/orders/orders-table';

const MOCK_ORDERS: Order[] = [
  { id: '1', orderId: '123456789', orderDate: new Date('2024-07-28'), total: 75.50, status: 'Shipped', payout: 'Received' },
  { id: '2', orderId: '987654321', orderDate: new Date('2024-07-27'), total: 120.00, status: 'Pending', payout: 'Pending' },
  { id: '3', orderId: '555555555', orderDate: new Date('2024-07-26'), total: 45.00, status: 'Delivered', payout: 'Received' },
  { id: '4', orderId: '111222333', orderDate: new Date('2024-07-25'), total: 250.00, status: 'Pending', payout: 'Pending' },
  { id: '5', orderId: '444555666', orderDate: new Date('2024-07-24'), total: 88.25, status: 'Shipped', payout: 'Received' },
].sort((a, b) => b.orderDate.getTime() - a.orderDate.getTime());


export default function OrderEntriesPage() {
  const [orders, setOrders] = useState(MOCK_ORDERS);

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8 pt-20 pb-32">
        <div className="container mx-auto max-w-4xl">
            <div className="text-left mb-6">
                <h1 className="text-2xl font-bold text-foreground">Manage Orders</h1>
                <p className="text-muted-foreground mt-1">Latest orders first</p>
            </div>
            <OrdersTable data={orders} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
