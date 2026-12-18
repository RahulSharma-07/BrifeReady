'use client';

import { useSyncExternalStore } from 'react';

const KEY = 'briefready_onboarding_v1';
const CHANGE_EVENT = 'briefready-onboarding-change';

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot() {
  return localStorage.getItem(KEY) === null;
}

function getServerSnapshot() {
  return false;
}

function subscribeToMount() {
  return () => {};
}

function getMountedSnapshot() {
  return true;
}

export function useOnboarding() {
  const showOnboarding = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const mounted = useSyncExternalStore(subscribeToMount, getMountedSnapshot, getServerSnapshot);

  const completeOnboarding = () => {
    localStorage.setItem(KEY, '1');
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  const skipOnboarding = () => {
    localStorage.setItem(KEY, '1');
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  const restartOnboarding = () => {
    localStorage.removeItem(KEY);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return { showOnboarding, mounted, completeOnboarding, skipOnboarding, restartOnboarding };
}
