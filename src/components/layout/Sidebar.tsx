'use client';

import type { Ref } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Home, FolderOpen, Settings, LogIn, UserPlus, LogOut, X, Zap } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const NAV = [
  { label: 'Home', href: '/dashboard', icon: Home },
  { label: 'My Briefs', href: '/projects', icon: FolderOpen },
  { label: 'Settings', href: '/settings', icon: Settings },
];

interface SidebarProps {
  drawerRef?: Ref<HTMLElement>;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  mobileOnly?: boolean;
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  const { user, loading, signOut } = useAuth();

  return (
    <div className="sidebar-content">
      <div className="sidebar-brand">
        <Link href="/" onClick={onClose} className="sidebar-brand-link">
          <Image src="/logo.svg" alt="BriefReady" width={192} height={54} priority className="sidebar-logo" />
        </Link>
        {onClose && (
          <button onClick={onClose} className="sidebar-close" aria-label="Close menu">
            <X size={18} />
          </button>
        )}
      </div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        <p className="sidebar-section-label">Workspace</p>
        {NAV.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || (href === '/projects' && pathname.startsWith('/projects'));
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={`sidebar-link${active ? ' is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-promise">
          <span className="sidebar-promise-icon"><Zap size={14} /></span>
          <div>
            <p>Clarity before commitment</p>
            <span>Turn vague requests into clear briefs.</span>
          </div>
        </div>

        {!loading && (user ? (
          <div className="sidebar-account">
            <div className="sidebar-user">
              <span className="sidebar-avatar">{user.email?.[0]?.toUpperCase() ?? 'U'}</span>
              <div className="sidebar-user-copy">
                <span>{user.user_metadata?.full_name || user.email}</span>
                <small>{user.email}</small>
              </div>
            </div>
            <button onClick={signOut} className="sidebar-auth-action">
              <LogOut size={15} /> Sign out
            </button>
          </div>
        ) : (
          <div className="sidebar-account">
            <Link href="/login" onClick={onClose} className="sidebar-auth-action sidebar-signin">
              <LogIn size={15} /> Sign in
            </Link>
            <Link href="/signup" onClick={onClose} className="sidebar-signup">
              <UserPlus size={15} /> Create a free account
            </Link>
            <div className="sidebar-guest">
              <span className="sidebar-avatar sidebar-guest-avatar">G</span>
              <div><span>Guest workspace</span><small>Free plan</small></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Sidebar({ drawerRef, mobileOpen = false, onMobileClose, mobileOnly = false }: SidebarProps) {
  if (mobileOnly) {
    return (
      <>
        {mobileOpen && (
          <button
            type="button"
            className="sidebar-overlay"
            onClick={onMobileClose}
            aria-label="Close menu"
            tabIndex={-1}
          />
        )}
        <aside
          ref={drawerRef}
          id="mobile-navigation-drawer"
          className={`sidebar-drawer${mobileOpen ? ' is-open' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          aria-hidden={!mobileOpen}
          inert={!mobileOpen}
          tabIndex={-1}
        >
          <SidebarContent onClose={onMobileClose} />
        </aside>
      </>
    );
  }
  return <SidebarContent />;
}
