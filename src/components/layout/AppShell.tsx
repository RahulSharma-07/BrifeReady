'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import { Menu, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ── Responsive layout styles ───────────────────────────────── */}
      <style>{`
        /* Desktop: show sidebar, hide mobile bar, offset content */
        @media (min-width: 1024px) {
          #app-sidebar-desktop { display: flex !important; }
          #app-mobile-topbar   { display: none !important; }
          #app-main            { margin-left: 220px; }
        }
        /* Mobile: hide sidebar panel, show mobile bar */
        @media (max-width: 1023px) {
          #app-sidebar-desktop { display: none !important; }
          #app-mobile-topbar   { display: flex !important; }
          #app-main            { margin-left: 0; }
        }
      `}</style>

      {/* ── Desktop fixed sidebar ──────────────────────────────────── */}
      <aside
        id="app-sidebar-desktop"
        style={{
          display: 'none', /* overridden by media query above */
          flexDirection: 'column',
          position: 'fixed', left: 0, top: 0,
          width: 220, height: '100vh',
          background: '#14243A',
          borderRight: '1px solid rgba(255,255,255,0.06)',
          zIndex: 30,
          overflowY: 'auto',
        }}
      >
        <Sidebar />
      </aside>

      {/* ── Mobile drawer + backdrop (controlled by state) ─────────── */}
      <Sidebar mobileOpen={open} onMobileClose={() => setOpen(false)} mobileOnly />

      {/* ── Mobile top bar ─────────────────────────────────────────── */}
      <div
        id="app-mobile-topbar"
        style={{
          display: 'none', /* overridden by media query */
          position: 'sticky', top: 0, zIndex: 20,
          height: 50, background: '#14243A',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          alignItems: 'center', gap: 10, padding: '0 14px',
        }}
      >
        <button
          onClick={() => setOpen(true)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.7)', padding: 6, display: 'flex', alignItems: 'center', borderRadius: 6 }}
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 7, textDecoration: 'none' }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: '#0D9488', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={13} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: 14, color: 'white' }}>
            Brief<span style={{ color: '#5EEAD4' }}>Ready</span>
          </span>
        </Link>
      </div>

      {/* ── Page content ───────────────────────────────────────────── */}
      <div id="app-main" style={{ minHeight: '100vh', background: '#F4F4EF' }}>
        {children}
      </div>
    </>
  );
}
