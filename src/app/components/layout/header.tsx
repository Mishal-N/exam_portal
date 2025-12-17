'use client';

import { Logo } from './logo';
import Link from 'next/link';
import { logout } from '@/app/lib/actions';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <Link href="/">
          <Logo className="!flex-row gap-2" />
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <form action={logout}>
            <Button variant="ghost" size="sm" type="submit">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </form>
        </div>
      </div>
    </header>
  );
}
