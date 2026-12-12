'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FolderOpen, Settings, LogIn, UserPlus, LogOut, Sparkles, X, Zap } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const NAV = [
  { label: 'Home',      href: '/',        icon: Home },
  { label: 'My Briefs', href: '/projects', icon: FolderOpen },
  { label: 'Settings',  href: '/settings', icon: Settings },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  mobileOnly?: boolean; // when true, only renders the mobile drawer
}

/** The actual sidebar content — same for desktop panel and mobile drawer */
function SidebarContent({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  const { user, loading, signOut } = useAuth();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>

      {/* ── Logo ────────────────────────────────────────── */}
      <div style={{
        padding: '18px 16px 14px',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <Link href="/" onClick={onClose} style={{ display: 'flex', alignItems: 'center', gap: 9, textDecoration: 'none' }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: '#0D9488', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Sparkles size={15} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: 15, color: 'white', letterSpacing: '-0.3px' }}>
            Brief<span style={{ color: '#5EEAD4' }}>Ready</span>
          </span>
        </Link>

        {/* Close button — only shown in mobile drawer */}
        {onClose && (
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', padding: 4, display: 'flex', alignItems: 'center' }}
            aria-label="Close menu"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* ── Navigation ──────────────────────────────────── */}
      <nav style={{ flex: 1, padding: '10px 8px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
        {NAV.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || (href === '/projects' && pathname.startsWith('/projects'));
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              style={{
                display: 'flex', alignItems: 'center', gap: 9,
                padding: '9px 10px', borderRadius: 8, textDecoration: 'none',
                fontSize: 13, fontWeight: 500,
                background: active ? 'rgba(13,148,136,0.14)' : 'transparent',
                color: active ? '#5EEAD4' : 'rgba(255,255,255,0.6)',
                transition: 'background 0.15s, color 0.15s',
              }}
              onMouseEnter={(e) => {
                if (!active) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
              }}
              onMouseLeave={(e) => {
                if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent';
              }}
            >
              <Icon size={14} style={{ color: active ? '#0D9488' : 'rgba(255,255,255,0.4)', flexShrink: 0 }} />
              {label}
              {active && (
                <div style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: '#0D9488' }} />
              )}
            </Link>
          );
        })}
      </nav>

      {/* ── Bottom section ──────────────────────────────── */}
      <div style={{ padding: '0 8px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>

        {/* Promo card */}
        <div style={{
          borderRadius: 10, padding: '12px',
          background: 'rgba(13,148,136,0.1)',
          border: '1px solid rgba(13,148,136,0.18)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
            <div style={{ width: 20, height: 20, borderRadius: 5, background: 'rgba(13,148,136,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={11} color="#5EEAD4" />
            </div>
            <span style={{ fontSize: 11, fontWeight: 600, color: '#5EEAD4' }}>Turn vague requests</span>
          </div>
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', lineHeight: 1.4 }}>into clear project briefs</p>
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>with clients.</p>
        </div>

        {/* Auth */}
        {!loading && (
          user ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.05)' }}>
                <div style={{ width: 26, height: 26, borderRadius: '50%', background: '#0D9488', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: 'white', flexShrink: 0 }}>
                  {user.email?.[0]?.toUpperCase() ?? 'U'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: 'rgba(255,255,255,0.8)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user.user_metadata?.full_name || user.email}
                  </div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user.email}
                  </div>
                </div>
              </div>
              <button
                onClick={signOut}
                style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '7px 10px', borderRadius: 8, fontSize: 11, color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', width: '100%' }}
              >
                <LogOut size={12} /> Sign out
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              <Link
                href="/login"
                onClick={onClose}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px', borderRadius: 8, fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,0.65)', border: '1px solid rgba(255,255,255,0.12)', textDecoration: 'none', background: 'transparent' }}
              >
                <LogIn size={13} /> Sign In
              </Link>
              <Link
                href="/signup"
                onClick={onClose}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px', borderRadius: 8, fontSize: 12, fontWeight: 600, color: 'white', background: '#0D9488', textDecoration: 'none', boxShadow: '0 2px 8px rgba(13,148,136,0.3)' }}
              >
                <UserPlus size={13} /> Sign Up Free
              </Link>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px' }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.4)', flexShrink: 0 }}>G</div>
                <div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: 500 }}>Guest Workspace</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)' }}>Free plan</div>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default function Sidebar({ mobileOpen = false, onMobileClose, mobileOnly = false }: SidebarProps) {
  if (mobileOnly) {
    // Only render the mobile drawer + backdrop — desktop panel is handled by AppShell directly
    return (
      <>
        {/* Backdrop */}
        {mobileOpen && (
          <div
            onClick={onMobileClose}
            style={{
              position: 'fixed', inset: 0, zIndex: 40,
              background: 'rgba(0,0,0,0.5)',
              backdropFilter: 'blur(3px)',
            }}
          />
        )}

        {/* Drawer */}
        <aside
          style={{
            position: 'fixed', left: 0, top: 0,
            width: 220, height: '100vh',
            background: '#14243A',
            borderRight: '1px solid rgba(255,255,255,0.06)',
            zIndex: 50,
            transform: mobileOpen ? 'translateX(0)' : 'translateX(-100%)',
            transition: 'transform 0.26s cubic-bezier(0.4,0,0.2,1)',
            overflowY: 'auto',
          }}
        >
          <SidebarContent onClose={onMobileClose} />
        </aside>
      </>
    );
  }

  // Desktop — just the content, the outer <aside> shell is in AppShell
  return <SidebarContent />;
}
