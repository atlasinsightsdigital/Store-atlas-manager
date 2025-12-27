'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Settings, Home as HomeIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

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
      <div className="flex w-1/3 items-center justify-start gap-2">
        {!isHomePage && (
          <Button variant="ghost" size="icon" asChild>
            <Link href={backLink}>
              <ArrowLeft className="size-6 text-foreground" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
        )}
         {!isHomePage && (
          <Button variant="ghost" size="icon" asChild>
            <Link href="/">
              <HomeIcon className="size-5 text-foreground" />
              <span className="sr-only">Home</span>
            </Link>
          </Button>
        )}
      </div>

      <div className="flex w-1/3 items-center justify-center">
         <Image src="/medias/logo AI.png" alt="Atlas Manager Logo" width={100} height={40} className="object-contain" />
      </div>
      
      <div className="flex w-1/3 items-center justify-end gap-3">
        <span className="hidden sm:inline text-sm font-medium text-foreground">
          Jane Doe
        </span>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Settings className="size-5 text-foreground" />
                <span className="sr-only">Open user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Edit Info</DropdownMenuItem>
              <DropdownMenuItem>Manage Password</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/settings">Settings</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
      </div>
    </header>
  );
}
