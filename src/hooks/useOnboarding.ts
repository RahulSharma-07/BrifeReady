'use client';

import { useState, useEffect } from 'react';

const KEY = 'briefready_onboarding_v1';

export function useOnboarding() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      const done = localStorage.getItem(KEY);
      if (!done) setShowOnboarding(true);
    }
  }, []);

  const completeOnboarding = () => {
    if (typeof window !== 'undefined') localStorage.setItem(KEY, '1');
    setShowOnboarding(false);
  };

  const skipOnboarding = () => {
    if (typeof window !== 'undefined') localStorage.setItem(KEY, '1');
    setShowOnboarding(false);
  };

  const restartOnboarding = () => {
    if (typeof window !== 'undefined') localStorage.removeItem(KEY);
    setShowOnboarding(true);
  };

  return { showOnboarding, mounted, completeOnboarding, skipOnboarding, restartOnboarding };
}
