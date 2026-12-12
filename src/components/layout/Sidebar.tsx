'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Home, FolderOpen, Settings, LogIn, UserPlus, LogOut, X, Zap } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const BG = 'rgba(38, 40, 43, 0.48)';

const NAV = [
  { label: 'Home',      href: '/',        icon: Home },
  { label: 'My Briefs', href: '/projects', icon: FolderOpen },
  { label: 'Settings',  href: '/settings', icon: Settings },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  mobileOnly?: boolean;
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  const { user, loading, signOut } = useAuth();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Logo */}
      <div style={{ padding: '18px 14px 16px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 86 }}>
        <Link href="/" onClick={onClose} style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flex: 1, minWidth: 0 }}>
          <Image src="/logo.svg" alt="BriefReady" width={192} height={54} priority style={{ width: '100%', maxWidth: 192, height: 'auto', display: 'block' }} />
        </Link>
        {onClose && (
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', padding: 4, display: 'flex', alignItems: 'center', flexShrink: 0, marginLeft: 4 }} aria-label="Close">
            <X size={16} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
        {NAV.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || (href === '/projects' && pathname.startsWith('/projects'));
          return (
            <Link key={href} href={href} onClick={onClose} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 9, textDecoration: 'none', fontSize: 13, fontWeight: 500, background: active ? 'rgba(210,212,215,0.12)' : 'transparent', color: active ? '#ffffff' : 'rgba(255,255,255,0.65)', transition: 'all 0.15s' }}
              onMouseEnter={(e) => { if (!active) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.065)'; }}
              onMouseLeave={(e) => { if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
              <Icon size={15} color={active ? '#ffffff' : 'rgba(255,255,255,0.5)'} style={{ flexShrink: 0 }} />
              {label}
              {active && <div style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: '#D2D4D7' }} />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{ padding: '0 8px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ borderRadius: 10, padding: '12px 14px', background: 'rgba(255,255,255,0.045)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
            <div style={{ width: 20, height: 20, borderRadius: 5, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={11} color="#D2D4D7" />
            </div>
            <span style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.9)' }}>Turn vague requests</span>
          </div>
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>into clear project briefs</p>
        </div>

        {!loading && (user ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.08)' }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#3A3C40', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: 'white', flexShrink: 0 }}>
                {user.email?.[0]?.toUpperCase() ?? 'U'}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,0.9)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.user_metadata?.full_name || user.email}</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.email}</div>
              </div>
            </div>
            <button onClick={signOut} style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '7px 10px', borderRadius: 8, fontSize: 12, color: 'rgba(255,255,255,0.5)', background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}>
              <LogOut size={13} /> Sign out
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            <Link href="/login" onClick={onClose} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px', borderRadius: 8, fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,0.75)', border: '1px solid rgba(255,255,255,0.15)', textDecoration: 'none', background: 'transparent' }}>
              <LogIn size={13} /> Sign In
            </Link>
            <Link href="/signup" onClick={onClose} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px', borderRadius: 8, fontSize: 12, fontWeight: 600, color: '#111214', background: '#D2D4D7', textDecoration: 'none' }}>
              <UserPlus size={13} /> Sign Up Free
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px' }}>
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.5)', flexShrink: 0 }}>G</div>
              <div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: 500 }}>Guest Workspace</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>Free plan</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Sidebar({ mobileOpen = false, onMobileClose, mobileOnly = false }: SidebarProps) {
  if (mobileOnly) {
    return (
      <>
        {mobileOpen && <div onClick={onMobileClose} style={{ position: 'fixed', inset: 0, zIndex: 40, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(3px)' }} />}
        <aside className="app-sidebar-mobile" style={{ position: 'fixed', left: 0, top: 0, width: 220, height: '100vh', background: BG, borderRight: '1px solid rgba(255,255,255,0.08)', zIndex: 50, transform: mobileOpen ? 'translateX(0)' : 'translateX(-100%)', transition: 'transform 0.26s cubic-bezier(0.4,0,0.2,1)', overflowY: 'auto' }}>
          <SidebarContent onClose={onMobileClose} />
        </aside>
      </>
    );
  }
  return <SidebarContent />;
}
