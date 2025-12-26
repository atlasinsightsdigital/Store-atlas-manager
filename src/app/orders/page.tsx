'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { StatCard } from '@/components/dashboard/stat-card';
import { ActionButtonCard } from '@/components/dashboard/action-button-card';
import { Package, Truck, PackagePlus } from 'lucide-react';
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
import { OrdersTable, type Order } from '@/components/orders/orders-table';

const MOCK_DATA = {
  pendingOrders: 12,
  inTransit: 5,
};

const MOCK_ORDERS: Order[] = [
  {
    id: '1',
    etsyOrderId: '1234567890',
    customerName: 'John Doe',
    orderDate: new Date('2024-07-28'),
    orderPrice: 75.50,
    orderCost: 30.00,
    shippingCost: 10.00,
    additionalFees: 2.50,
    status: 'Pending',
    notes: 'Customer requested gift wrapping.',
    trackingNumber: '1Z9999999999999999',
  },
  {
    id: '2',
    etsyOrderId: '0987654321',
    customerName: 'Jane Smith',
    orderDate: new Date('2024-07-27'),
    orderPrice: 120.00,
    orderCost: 65.00,
    shippingCost: 15.00,
    additionalFees: 5.00,
    status: 'Shipped',
    notes: '',
    trackingNumber: '1Z8888888888888888',
  },
    {
    id: '3',
    etsyOrderId: '1122334455',
    customerName: 'Sam Wilson',
    orderDate: new Date('2024-07-26'),
    orderPrice: 45.00,
    orderCost: 20.00,
    shippingCost: 8.00,
    additionalFees: 1.50,
    status: 'Delivered',
    notes: 'Delivered to front porch.',
    trackingNumber: '1Z7777777777777777',
  },
   {
    id: '4',
    etsyOrderId: '6677889900',
    customerName: 'Chris Evans',
    orderDate: new Date('2024-07-25'),
    orderPrice: 250.00,
    orderCost: 150.00,
    shippingCost: 25.00,
    additionalFees: 10.00,
    status: 'Pending',
    notes: 'High value order, requires signature.',
  },
];


export default function OrdersPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);

  const handleFormSubmit = (data: any) => {
    console.log('Order form data submitted:', data);
    const newOrder: Order = {
        id: (orders.length + 1).toString(),
        customerName: 'New Customer', // Placeholder
        ...data
    };
    setOrders([newOrder, ...orders]);
    setIsDialogOpen(false);
  };
  
  const handleUpdateOrder = (updatedOrder: Order) => {
    setOrders(orders.map(order => order.id === updatedOrder.id ? updatedOrder : order));
  };


  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8 pt-20 pb-20">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <div className="container mx-auto max-w-4xl">
            <div className="text-left mb-6">
              <h1 className="text-2xl font-bold text-foreground">Manage Orders</h1>
              <p className="text-muted-foreground mt-1">
                Track fulfillment and manage your orders
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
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

              <div className="col-span-2" onClick={() => setIsDialogOpen(true)}>
                <DialogTrigger asChild>
                    <div className="bg-card shadow-md hover:shadow-lg transition-shadow duration-300 rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:bg-accent w-full">
                        <div>
                            <h3 className="font-semibold text-card-foreground">Create New Order</h3>
                            <p className="text-sm text-muted-foreground">Add a new order manually</p>
                        </div>
                        <PackagePlus className="size-8 text-primary" />
                    </div>
                </DialogTrigger>
              </div>
            </div>
            
            <div>
                 <div className="text-left mb-4">
                    <h2 className="text-xl font-bold text-foreground">All Orders</h2>
                    <p className="text-muted-foreground mt-1">
                        Latest orders first. Click to expand and edit.
                    </p>
                </div>
                <OrdersTable data={orders} onUpdateOrder={handleUpdateOrder} />
            </div>

          </div>
          <DialogContent className="sm:max-w-3xl h-screen">
            <ScrollArea className="h-full">
              <div className="p-6 pt-0">
                <DialogHeader>
                  <DialogTitle>Add New Order</DialogTitle>
                  <DialogDescription>
                    Create a new order from Etsy or manual entry.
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
