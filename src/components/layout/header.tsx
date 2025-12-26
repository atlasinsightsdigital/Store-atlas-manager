'use client';

import Link from 'next/link';
import { ArrowLeft, Settings, Home as HomeIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';

export function Header() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const isCapitalSubPage = pathname.startsWith('/capital/');
  const isOrdersSubPage = pathname.startsWith('/orders/');

  // Determine the back arrow's link
  let backLink = '/';
  if (isCapitalSubPage) {
    backLink = '/capital';
  } else if (isOrdersSubPage) {
    backLink = '/orders';
  }


  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-card/80 px-4 backdrop-blur-md shadow-sm">
      <div className="flex items-center gap-2">
        {!isHomePage && (
          <Button variant="ghost" size="icon" asChild>
            <Link href={backLink}>
              <ArrowLeft className="size-6 text-foreground" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
        )}
      </div>

      <div className="flex-1 justify-start">
        {!isHomePage && (
          <Button variant="ghost" size="icon" asChild>
            <Link href="/">
              <HomeIcon className="size-5 text-foreground" />
              <span className="sr-only">Home</span>
            </Link>
          </Button>
        )}
      </div>
      
      <div className="flex items-center justify-end gap-3">
        <span className="text-sm font-medium text-foreground">
          Jane Doe
        </span>
        <Button variant="ghost" size="icon" asChild>
          <Link href="/settings">
            <Settings className="size-5 text-foreground" />
            <span className="sr-only">Settings</span>
          </Link>
        </Button>
      </div>
    </header>
  );
}
