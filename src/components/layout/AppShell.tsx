'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <style>{`
        @media (min-width: 1024px) {
          #app-sidebar-desktop { display: flex !important; }
          #app-mobile-topbar   { display: none !important; }
          #app-main            { margin-left: 248px; }
        }
        @media (max-width: 1023px) {
          #app-sidebar-desktop { display: none !important; }
          #app-mobile-topbar   { display: flex !important; }
          #app-main            { margin-left: 0; }
        }
        * { max-width: 100%; }
        img, svg { max-width: 100%; }
      `}</style>

      {/* Desktop sidebar */}
      <aside
        id="app-sidebar-desktop"
        style={{
          display: 'none',
          flexDirection: 'column',
          position: 'fixed', left: 0, top: 0,
          width: 220, height: '100vh',
          background: 'rgba(38, 40, 43, 0.48)',
          borderRight: '1px solid rgba(255,255,255,0.08)',
          zIndex: 30,
          overflowY: 'auto',
        }}
      >
        <Sidebar />
      </aside>

      {/* Mobile drawer */}
      <Sidebar mobileOpen={open} onMobileClose={() => setOpen(false)} mobileOnly />

      {/* Mobile topbar */}
      <div
        id="app-mobile-topbar"
        style={{
          display: 'none',
          position: 'sticky', top: 0, zIndex: 20,
          height: 52, background: 'rgba(38, 40, 43, 0.48)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          alignItems: 'center', gap: 10, padding: '0 14px',
        }}
      >
        <button
          onClick={() => setOpen(true)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.75)', padding: 6, display: 'flex', alignItems: 'center', borderRadius: 6 }}
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <Image src="/logo.svg" alt="BriefReady" width={130} height={36} style={{ height: 36, width: 'auto' }} />
        </Link>
      </div>

      {/* Page content */}
      <div id="app-main" className="app-main" style={{ minHeight: '100vh', overflowX: 'hidden' }}>
        {children}
      </div>
    </>
  );
}
