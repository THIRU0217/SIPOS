import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { BookOpen, Users, Clock } from 'lucide-react';

export default function TrainerDashboard() {
  return (
    <DashboardLayout role="TRAINER">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Trainer Dashboard</h1>
          <p className="text-secondary mt-2">Welcome back! Here is what is happening with your courses.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-secondary">Active Students</CardTitle>
              <Users className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">156</div>
              <p className="text-xs text-secondary mt-1">+12 this week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-secondary">Course Hours</CardTitle>
              <Clock className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24h</div>
              <p className="text-xs text-secondary mt-1">Scheduled this month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-secondary">Avg. Rating</CardTitle>
              <BookOpen className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.9/5.0</div>
              <p className="text-xs text-green-600 mt-1">Top 5% of trainers</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y">
              {[
                { title: 'Advanced React Architecture', time: 'Tomorrow, 10:00 AM', students: 45 },
                { title: 'System Design Interview Prep', time: 'Thursday, 2:00 PM', students: 32 },
                { title: 'Tailwind CSS Best Practices', time: 'Friday, 11:30 AM', students: 28 },
              ].map((session, i) => (
                <div key={i} className="py-4 flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{session.title}</p>
                    <p className="text-sm text-secondary">{session.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{session.students} Students</p>
                    <button className="text-xs text-accent font-semibold hover:underline">View Details</button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
