'use client';

import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import MainDashboard from '@/components/dashboard/MainDashboard';

export default function HomePage() {
  const [initialText] = useState('');

  return (
    <AppShell>
      <MainDashboard initialText={initialText} />
    </AppShell>
  );
}
