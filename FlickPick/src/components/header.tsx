'use client';

import Link from 'next/link';
import {Search} from 'lucide-react';
import {usePathname} from 'next/navigation';

import {cn} from '@/lib/utils';
import {Input} from '@/components/ui/input';
import {Logo} from '@/components/logo';

export function Header({
  searchQuery,
  setSearchQuery,
}: {
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
}) {
  const pathname = usePathname();
  const showSearch = pathname === '/';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-16 px-4 md:px-8 bg-black/80 backdrop-blur-md border-b border-white/5 transition-colors duration-300">
      <div className="flex items-center gap-8">
        <Link href="/" className="hover:opacity-90 transition-opacity">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className={cn(
              'text-sm font-medium transition-colors hover:text-primary',
              pathname === '/' ? 'text-primary' : 'text-foreground/80'
            )}
          >
            Home
          </Link>
          <Link
            href="/my-list"
            className={cn(
              'text-sm font-medium transition-colors hover:text-primary',
              pathname === '/my-list' ? 'text-primary' : 'text-foreground/80'
            )}
          >
            My List
          </Link>
          <Link
            href="/brand"
            className={cn(
              'text-sm font-medium transition-colors hover:text-primary',
              pathname === '/brand' ? 'text-primary' : 'text-foreground/80'
            )}
          >
            Brand
          </Link>
        </nav>
      </div>
      <div className="flex items-center gap-4">
        {showSearch && setSearchQuery !== undefined && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search titles..."
              className="pl-10 w-40 md:w-64 bg-background/50 border-border/50 focus:bg-background/80"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        )}
      </div>
    </header>
  );
}
