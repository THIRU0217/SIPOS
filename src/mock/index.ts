export const MOCK_USER = {
  ADMIN: {
    id: '1',
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'ADMIN' as const,
  },
  TRAINER: {
    id: '2',
    name: 'John Trainer',
    email: 'trainer@example.com',
    role: 'TRAINER' as const,
  },
  STUDENT: {
    id: '3',
    name: 'Jane Student',
    email: 'student@example.com',
    role: 'STUDENT' as const,
  },
};

export const MOCK_STATS = [
  { label: 'Total Users', value: '1,234', change: '+12%' },
  { label: 'Active Courses', value: '45', change: '+5%' },
  { label: 'Revenue', value: '$12,450', change: '+18%' },
];
