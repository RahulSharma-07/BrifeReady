'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import { Menu, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Sidebar mobileOpen={open} onMobileClose={() => setOpen(false)} />

      {/* Mobile topbar */}
      <div
        className="lg:hidden"
        style={{
          position: 'sticky', top: 0, zIndex: 20,
          height: 50, background: '#14243A',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px',
        }}
      >
        <button onClick={() => setOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.6)', padding: 4, display: 'flex' }}>
          <Menu size={18} />
        </button>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 7, textDecoration: 'none' }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: '#0D9488', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={13} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: 14, color: 'white' }}>Brief<span style={{ color: '#5EEAD4' }}>Ready</span></span>
        </Link>
      </div>

      {/* Page content pushed right of sidebar on desktop */}
      <div style={{ background: '#F4F4EF', minHeight: '100vh' }}>
        <div id="app-main" style={{ minHeight: '100vh', background: '#F4F4EF' }}>
          {children}
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          #app-main { margin-left: 220px; }
        }
      `}</style>
    </>
  );
}
