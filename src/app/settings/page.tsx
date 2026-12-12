'use client';

import { useState, useEffect } from 'react';
import { User, Mail, Shield, Bell, Trash2, LogOut, ExternalLink } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import { useAuth } from '@/hooks/useAuth';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';
import Link from 'next/link';

export default function SettingsPage() {
  const { user, loading, signOut } = useAuth();
  const [name, setName]       = useState('');
  const [saving, setSaving]   = useState(false);
  const [saved, setSaved]     = useState(false);
  const [saveErr, setSaveErr] = useState('');

  useEffect(() => {
    if (user?.user_metadata?.full_name) setName(user.user_metadata.full_name);
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true); setSaveErr('');
    try {
      const supabase = createClient();
      if (!supabase) throw new Error('Not configured');
      const { error } = await supabase.auth.updateUser({ data: { full_name: name } });
      if (error) throw error;
      setSaved(true); setTimeout(() => setSaved(false), 2500);
    } catch (e) {
      setSaveErr(e instanceof Error ? e.message : 'Save failed');
    } finally { setSaving(false); }
  };

  const handleSignOut = async () => {
    await signOut();
    window.location.href = '/';
  };

  return (
    <AppShell>
      <div className="page-pad workspace-theme" style={{ maxWidth: 680, margin: '0 auto' }}>

        {/* Page header */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1A2332', letterSpacing: '-0.3px' }}>Settings</h1>
          <p style={{ fontSize: 13, color: '#6B7280', marginTop: 4 }}>Manage your account and preferences</p>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '64px 0' }}>
            <SpinnerSVG size={22} color="#27187E" />
          </div>

        ) : !isSupabaseConfigured() ? (
          /* â”€â”€ Supabase not configured â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
          <Section>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Shield size={18} color="#D97706" />
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 700, color: '#1A2332', marginBottom: 4 }}>
                  Supabase Not Configured
                </p>
                <p style={{ fontSize: 13, color: '#4A5568', lineHeight: 1.5, marginBottom: 10 }}>
                  Add your Supabase credentials to <code style={{ background: '#F3F4F6', padding: '1px 6px', borderRadius: 4, fontSize: 11 }}>.env.local</code> to enable accounts and project saving.
                </p>
                <pre style={{ background: '#27187E', borderRadius: 8, padding: '10px 14px', fontSize: 11, color: '#7B9EFF', overflow: 'auto', lineHeight: 1.6 }}>
{`NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key`}
                </pre>
                <a href="https://supabase.com/dashboard" target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#27187E', marginTop: 10, textDecoration: 'none' }}>
                  <ExternalLink size={12} /> Open Supabase Dashboard
                </a>
              </div>
            </div>
          </Section>

        ) : !user ? (
          /* â”€â”€ Not logged in â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
          <Section>
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                <User size={22} color="#9CA3AF" />
              </div>
              <p style={{ fontSize: 15, fontWeight: 700, color: '#1A2332', marginBottom: 6 }}>Not signed in</p>
              <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 20 }}>
                Sign in to manage your profile and save projects.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
                <Link href="/login" style={{ padding: '8px 20px', borderRadius: 8, border: '1px solid #E2E8E0', fontSize: 13, fontWeight: 500, color: '#374151', textDecoration: 'none', background: 'white' }}>
                  Sign In
                </Link>
                <Link className="button-primary" href="/signup" style={{ padding: '8px 20px', borderRadius: 8, background: '#27187E', fontSize: 13, fontWeight: 600, color: 'white', textDecoration: 'none' }}>
                  Create Account
                </Link>
              </div>
            </div>
          </Section>

        ) : (
          /* â”€â”€ Authenticated â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Profile section */}
            <Section>
              <SectionHeader icon={<User size={15} color="#27187E" />} title="Profile" />

              <div className="info-grid" style={{ marginTop: 16 }}>
                <Field label="Full Name">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    disabled={saving}
                    style={inputStyle}
                  />
                </Field>
                <Field label="Email Address">
                  <input
                    value={user.email ?? ''}
                    disabled
                    style={{ ...inputStyle, opacity: 0.5, cursor: 'not-allowed' }}
                  />
                </Field>
              </div>

              {saveErr && (
                <p style={{ fontSize: 12, color: '#DC2626', marginTop: 8 }}>{saveErr}</p>
              )}

              <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
                <button
                  className="button-primary"
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 7,
                    padding: '8px 18px', borderRadius: 8, border: 'none',
                    fontSize: 13, fontWeight: 600, color: 'white',
                    background: saving ? '#9CA3AF' : '#27187E',
                    cursor: saving ? 'default' : 'pointer',
                    boxShadow: saving ? 'none' : '0 1px 6px rgba(39,24,126,0.3)',
                  }}
                >
                  {saving
                    ? <><SpinnerSVG size={13} color="white" /> Saving...</>
                    : saved
                    ? <><CheckSVG /> Saved!</>
                    : 'Save Changes'}
                </button>
                {saved && (
                  <span style={{ fontSize: 12, color: '#10B981' }}>Profile updated successfully</span>
                )}
              </div>
            </Section>

            {/* Account section */}
            <Section>
              <SectionHeader icon={<Mail size={15} color="#27187E" />} title="Account" />
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <InfoRow label="Account ID" value={user.id.slice(0, 8) + '...'} />
                <InfoRow label="Email" value={user.email ?? 'â€”'} />
                <InfoRow label="Account created"
                  value={user.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'â€”'} />
                <InfoRow label="Last sign in"
                  value={user.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'â€”'} />
              </div>
            </Section>

            {/* Quick links */}
            <Section>
              <SectionHeader icon={<Bell size={15} color="#27187E" />} title="Quick Links" />
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Link href="/projects" style={quickLinkStyle}>
                  <span>My Saved Briefs</span>
                  <span style={{ color: '#9CA3AF' }}></span>
                </Link>
                <Link href="/" style={quickLinkStyle}>
                  <span>Create New Brief</span>
                  <span style={{ color: '#9CA3AF' }}></span>
                </Link>
              </div>
            </Section>

            {/* Danger zone */}
            <Section danger>
              <SectionHeader icon={<Trash2 size={15} color="#DC2626" />} title="Danger Zone" danger />
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '12px 14px', borderRadius: 8, background: '#FEF2F2', border: '1px solid #FECACA' }}>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#991B1B' }}>Sign Out</p>
                    <p style={{ fontSize: 12, color: '#6B7280', marginTop: 1 }}>Sign out of your account on this device.</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 14px', borderRadius: 7, border: '1px solid #FECACA', fontSize: 12, fontWeight: 600, color: '#DC2626', background: 'white', cursor: 'pointer', flexShrink: 0 }}
                  >
                    <LogOut size={13} /> Sign Out
                  </button>
                </div>
              </div>
            </Section>
          </div>
        )}
      </div>
    </AppShell>
  );
}

// â”€â”€ Sub-components â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function Section({ children, danger }: { children: React.ReactNode; danger?: boolean }) {
  return (
    <div style={{
      background: 'white', borderRadius: 12,
      border: `1px solid ${danger ? '#FEE2E2' : '#E8EBE6'}`,
      padding: '20px 22px',
    }}>
      {children}
    </div>
  );
}

function SectionHeader({ icon, title, danger }: { icon: React.ReactNode; title: string; danger?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ width: 28, height: 28, borderRadius: 8, background: danger ? '#FEF2F2' : '#ECEAFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        {icon}
      </div>
      <span style={{ fontSize: 14, fontWeight: 700, color: danger ? '#991B1B' : '#1A2332' }}>{title}</span>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 5 }}>{label}</label>
      {children}
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #F3F4F6' }}>
      <span style={{ fontSize: 13, color: '#6B7280' }}>{label}</span>
      <span style={{ fontSize: 13, color: '#1A2332', fontWeight: 500 }}>{value}</span>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%', border: '1px solid #E2E8E0', borderRadius: 8,
  padding: '9px 12px', fontSize: 13, outline: 'none',
  fontFamily: 'inherit', color: '#1A2332', background: '#FAFAFA',
  transition: 'border-color 0.15s',
};

const quickLinkStyle: React.CSSProperties = {
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  padding: '10px 12px', borderRadius: 8, textDecoration: 'none',
  fontSize: 13, color: '#374151', background: '#FAFAFA',
  border: '1px solid #F1F1EC', transition: 'all 0.15s',
};

function SpinnerSVG({ size = 14, color = '#27187E' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round"
      style={{ animation: 'spinner 0.75s linear infinite', flexShrink: 0 }}>
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  );
}

function CheckSVG() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}
