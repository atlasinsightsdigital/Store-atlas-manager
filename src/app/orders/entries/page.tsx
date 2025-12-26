'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { OrdersTable, type Order } from '@/components/orders/orders-table';

const MOCK_ORDERS: Order[] = [
  { id: '1', orderId: '123456789', customerName: 'John Doe', orderDate: new Date('2024-07-28'), total: 75.50, status: 'Shipped' },
  { id: '2', orderId: '987654321', customerName: 'Jane Smith', orderDate: new Date('2024-07-27'), total: 120.00, status: 'Pending' },
  { id: '3', orderId: '555555555', customerName: 'Sam Wilson', orderDate: new Date('2024-07-26'), total: 45.00, status: 'Delivered' },
  { id: '4', orderId: '111222333', customerName: 'Chris Evans', orderDate: new Date('2024-07-25'), total: 250.00, status: 'Pending' },
  { id: '5', orderId: '444555666', customerName: 'Scarlett Jo', orderDate: new Date('2024-07-24'), total: 88.25, status: 'Shipped' },
].sort((a, b) => b.orderDate.getTime() - a.orderDate.getTime());


export default function OrderEntriesPage() {
  const [orders, setOrders] = useState(MOCK_ORDERS);

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8 pt-20 pb-20">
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
