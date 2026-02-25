import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { MOCK_STATS } from '@/mock';
import { TrendingUp, Users, BookOpen, DollarSign } from 'lucide-react';

export default function AdminDashboard() {
  const icons = [Users, BookOpen, DollarSign];

  return (
    <DashboardLayout role="ADMIN">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Overview</h1>
          <p className="text-secondary mt-2">Manage your platform and view real-time statistics.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {MOCK_STATS.map((stat, i) => {
            const Icon = icons[i];
            return (
              <Card key={stat.label}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-secondary">
                    {stat.label}
                  </CardTitle>
                  <Icon className="h-4 w-4 text-secondary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                    <TrendingUp size={12} />
                    {stat.change} from last month
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="col-span-1">
            <CardHeader>
              <CardTitle>Recent Registrations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-4 p-2 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                      U{i}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">New User {i}</p>
                      <p className="text-xs text-secondary">Registered 2 hours ago</p>
                    </div>
                    <div className="text-xs font-medium px-2 py-1 rounded-full bg-slate-100 uppercase">
                      Student
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-1">
            <CardHeader>
              <CardTitle>System Health</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {['Database', 'API Server', 'Storage'].map((service) => (
                  <div key={service} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{service}</span>
                      <span className="text-green-600 font-medium text-xs">Operational</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 w-[98%]" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
