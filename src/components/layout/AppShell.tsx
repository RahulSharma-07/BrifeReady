'use client';

import { useEffect, useRef, useState } from 'react';
import Sidebar from './Sidebar';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const DRAWER_FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) {
        const menuButton = menuButtonRef.current;
        if (menuButton?.getClientRects().length) {
          menuButton.focus();
        } else {
          document.querySelector<HTMLElement>('#app-sidebar-desktop a[href]')?.focus();
        }
      }
      wasOpen.current = false;
      return;
    }

    wasOpen.current = true;
    const drawer = drawerRef.current;
    if (!drawer) return;

    const getFocusableElements = () =>
      Array.from(drawer.querySelectorAll<HTMLElement>(DRAWER_FOCUSABLE_SELECTOR));
    const focusFirst = () => {
      const focusableElements = getFocusableElements();
      const closeButton = drawer.querySelector<HTMLElement>('.sidebar-close');
      (closeButton ?? focusableElements[0] ?? drawer).focus();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const focusableElements = getFocusableElements();
      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (!first || !last) {
        event.preventDefault();
        drawer.focus();
        return;
      }

      if (!drawer.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const handleFocusIn = (event: FocusEvent) => {
      if (event.target instanceof Node && !drawer.contains(event.target)) focusFirst();
    };

    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('focusin', handleFocusIn, true);
    focusFirst();

    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('focusin', handleFocusIn, true);
    };
  }, [open]);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const closeDrawerOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    desktopQuery.addEventListener('change', closeDrawerOnDesktop);
    return () => desktopQuery.removeEventListener('change', closeDrawerOnDesktop);
  }, []);

  return (
    <div className="app-shell">
      {/* Mobile drawer */}
      <Sidebar
        drawerRef={drawerRef}
        mobileOpen={open}
        onMobileClose={() => setOpen(false)}
        mobileOnly
      />

      <div className="app-shell-content" inert={open}>
        {/* Desktop sidebar */}
        <aside id="app-sidebar-desktop" className="app-sidebar-desktop">
          <Sidebar />
        </aside>

        {/* Mobile topbar */}
        <div id="app-mobile-topbar" className="app-mobile-topbar">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            className="mobile-menu-button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-navigation-drawer"
          >
            <Menu size={20} />
          </button>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <Image src="/logo.svg" alt="BriefReady" width={130} height={36} className="mobile-brand-logo" />
          </Link>
        </div>

        {/* Page content */}
        <main id="app-main" className="app-main">
          {children}
        </main>
      </div>
    </div>
  );
}
