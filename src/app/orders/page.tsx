import { Header } from '@/components/layout/header';

export default function OrdersPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8 pt-20 pb-20">
        <div className="container mx-auto max-w-sm">
          <h1 className="text-2xl font-bold">Manage Orders</h1>
          <p className="text-muted-foreground mt-2">Order management details will go here.</p>
        </div>
      </main>
    </div>
  );
}
