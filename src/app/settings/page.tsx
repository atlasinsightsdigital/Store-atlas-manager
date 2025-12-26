import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export default function SettingsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8 pt-20 pb-28">
        <div className="container mx-auto max-w-sm">
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-2">Manage your account settings here.</p>
        </div>
      </main>
       <Footer />
    </div>
  );
}
