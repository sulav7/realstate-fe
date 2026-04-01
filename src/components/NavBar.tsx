'use client';

import Link from 'next/link';
import { Home, User, Shield } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export function NavBar() {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Read initial from cookie
    const match = document.cookie.match(new RegExp('(^| )admin_mode=([^;]+)'));
    if (match && match[2] === 'true') {
      setIsAdmin(true);
    }
  }, []);

  const toggleAdmin = () => {
    const newVal = !isAdmin;
    setIsAdmin(newVal);
    document.cookie = `admin_mode=${newVal}; path=/; max-age=31536000`; // 1 year
    router.refresh(); // Refresh server components to pick up new cookie
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white dark:bg-neutral-950/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center flex-wrap max-w-7xl mx-auto px-4">
        <div className="mr-8 flex">
          <Link href="/listings" className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400">
            <Home className="h-6 w-6" />
            <span className="font-bold text-lg tracking-tight sm:inline-block text-neutral-900 dark:text-white">
              RealEstate Hub
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <nav className="flex items-center space-x-4">
            <Link href="/listings" className={buttonVariants({ variant: 'ghost' })}>
              Search
            </Link>
            
            <button 
              onClick={toggleAdmin}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-sm font-bold transition-all border ${
                isAdmin 
                ? 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800 ring-2 ring-amber-500/30' 
                : 'bg-neutral-100 text-neutral-600 border-neutral-200 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-400 dark:border-neutral-700 dark:hover:bg-neutral-800/80'
              }`}
            >
              <Shield className={`h-4 w-4 ${isAdmin ? 'text-amber-600 dark:text-amber-500' : ''}`} />
              <span>{isAdmin ? 'Admin View' : 'User View'}</span>
            </button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <User className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
