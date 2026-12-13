'use client';

import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import MainDashboard from '@/components/dashboard/MainDashboard';
import OnboardingModal from '@/components/onboarding/OnboardingModal';
import { useOnboarding } from '@/hooks/useOnboarding';

export default function HomePage() {
  const [initialText, setInitialText] = useState('');
  const { showOnboarding, mounted, completeOnboarding, skipOnboarding } = useOnboarding();

  return (
    <AppShell>
      {mounted && showOnboarding && (
        <OnboardingModal
          onComplete={completeOnboarding}
          onSkip={skipOnboarding}
          onInjectSample={(text) => setInitialText(text)}
        />
      )}
      <MainDashboard initialText={initialText} />
    </AppShell>
  );
}
