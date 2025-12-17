'use client';

import { Logo } from './logo';
import Link from 'next/link';
import { LogoutButton } from '../auth/logout-button';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <Link href="/">
          <Logo className="!flex-row gap-2" />
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
