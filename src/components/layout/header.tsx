import { Banknote } from 'lucide-react';

export function Header() {
  return (
    <header className="py-4 border-b bg-card/50 sticky top-0 backdrop-blur-lg z-10">
      <div className="container mx-auto flex items-center gap-2 max-w-5xl">
        <Banknote className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold font-headline text-foreground">
          Insight Capital
        </h1>
      </div>
    </header>
  );
}
