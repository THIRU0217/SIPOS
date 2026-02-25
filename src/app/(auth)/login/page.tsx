'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { MOCK_USER } from '@/mock';

export default function LoginPage() {
  const router = useRouter();
  const { setUser, setToken } = useAuthStore();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simple mock logic for demonstration
    setTimeout(() => {
      let user = MOCK_USER.STUDENT;
      let path = '/student';

      if (email.includes('admin')) {
        user = MOCK_USER.ADMIN;
        path = '/admin';
      } else if (email.includes('trainer')) {
        user = MOCK_USER.TRAINER;
        path = '/trainer';
      }

      // Set cookie for middleware
      document.cookie = `auth-token=mock-token; path=/; max-age=${60 * 60 * 24}`;

      // Update Zustand store
      setUser(user);
      setToken('mock-token');

      router.push(path);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Welcome Back</CardTitle>
          <p className="text-sm text-secondary mt-2">Login to access your enterprise dashboard</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email Address</label>
              <Input
                type="email"
                placeholder="name@company.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input type="password" placeholder="••••••••" required />
            </div>
            <Button className="w-full" type="submit" disabled={isLoading}>
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-slate-100 rounded-lg text-xs space-y-2">
            <p className="font-bold">Mock Credentials:</p>
            <p>Admin: admin@test.com</p>
            <p>Trainer: trainer@test.com</p>
            <p>Student: student@test.com</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
