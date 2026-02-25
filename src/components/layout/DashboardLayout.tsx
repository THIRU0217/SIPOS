'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from './Sidebar';
import { Role } from '@/types';
import { useAuthStore } from '@/store/useAuthStore';

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: Role;
}

export const DashboardLayout = ({ children, role }: DashboardLayoutProps) => {
  const { user } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar role={role} />
      <main className="pl-64">
        <header className="h-16 border-b bg-white px-8 flex items-center justify-between sticky top-0 z-10">
          <h2 className="text-sm font-medium text-secondary">
            Welcome back, <span className="text-primary font-bold">{user?.name || 'User'}</span>
          </h2>
          <div className="flex items-center gap-4">
            <div className="h-8 w-8 rounded-full bg-slate-200 border" />
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
