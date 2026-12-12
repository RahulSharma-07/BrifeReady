'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Loader2, AlertCircle, CheckCircle2, Settings } from 'lucide-react';
import Image from 'next/image';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';

type Mode = 'login' | 'signup' | 'forgot';

export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  if (!isSupabaseConfigured()) {
    return (
      <div className="auth-page" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        <div style={{ width: '100%', maxWidth: 400 }}>
          <Logo />
          <div className="auth-panel" style={{ background: 'white', borderRadius: 14, border: '1px solid #E2E8E0', padding: 28 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <Settings size={18} color="#D97706" />
              <p style={{ fontSize: 15, fontWeight: 700, color: '#1A2332' }}>Supabase Setup Required</p>
            </div>
            <p style={{ fontSize: 13, color: '#374151', marginBottom: 12, lineHeight: 1.5 }}>
              Add your Supabase credentials to <code style={{ background: '#F3F4F6', padding: '1px 6px', borderRadius: 4, fontSize: 11 }}>.env.local</code>:
            </p>
            <pre style={{ background: '#27187E', borderRadius: 8, padding: '12px 14px', fontSize: 11, color: '#7B9EFF', overflow: 'auto', lineHeight: 1.6, marginBottom: 14 }}>{`NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key`}</pre>
            <a href="https://supabase.com/dashboard" target="_blank" rel="noopener noreferrer" style={{ display: 'block', fontSize: 12, color: '#27187E', marginBottom: 16 }}>
              Get your keys from supabase.com
            </a>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '9px', borderRadius: 8, border: '1px solid #E2E8E0', fontSize: 13, fontWeight: 500, color: '#374151', textDecoration: 'none' }}>
              â† Back to App (Guest Mode)
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(null); setLoading(true);
    try {
      const supabase = createClient();
      if (!supabase) throw new Error('Supabase not configured');
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push('/'); router.refresh();
      } else if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } });
        if (error) throw error;
        setSuccess('Check your email to confirm your account, then sign in.');
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
        if (error) throw error;
        setSuccess('Password reset link sent! Check your email.');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 380 }}>
        <Logo />
        <div className="auth-panel" style={{ background: 'white', borderRadius: 14, border: '1px solid #E2E8E0', padding: '28px 28px 24px', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <h1 style={{ fontSize: 20, fontWeight: 800, color: '#1A2332', marginBottom: 4 }}>
            {mode === 'login' ? 'Welcome back' : mode === 'signup' ? 'Create account' : 'Reset password'}
          </h1>
          <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 22, lineHeight: 1.4 }}>
            {mode === 'login' ? 'Sign in to access your saved briefs.' : mode === 'signup' ? 'Start clarifying client requests for free.' : 'Enter your email to receive a reset link.'}
          </p>

          {success ? (
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 14px', borderRadius: 8, background: '#F0FDF4', border: '1px solid #BBF7D0' }}>
              <CheckCircle2 size={15} color="#10B981" style={{ flexShrink: 0, marginTop: 1 }} />
              <p style={{ fontSize: 13, color: '#065F46' }}>{success}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {mode === 'signup' && (
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 5 }}>Full Name</label>
                  <input type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required disabled={loading}
                    style={{ width: '100%', border: '1px solid #E2E8E0', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none', fontFamily: 'inherit', color: '#1A2332', background: '#FAFAFA' }} />
                </div>
              )}
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 5 }}>Email</label>
                <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={loading}
                  style={{ width: '100%', border: '1px solid #E2E8E0', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none', fontFamily: 'inherit', color: '#1A2332', background: '#FAFAFA' }} />
              </div>
              {mode !== 'forgot' && (
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 5 }}>Password</label>
                  <div style={{ position: 'relative' }}>
                    <input type={showPw ? 'text' : 'password'} placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={loading} minLength={6}
                      style={{ width: '100%', border: '1px solid #E2E8E0', borderRadius: 8, padding: '9px 36px 9px 12px', fontSize: 13, outline: 'none', fontFamily: 'inherit', color: '#1A2332', background: '#FAFAFA' }} />
                    <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF' }}>
                      {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
              )}
              {error && (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '10px 12px', borderRadius: 8, background: '#FEF2F2', border: '1px solid #FECACA' }}>
                  <AlertCircle size={14} color="#DC2626" style={{ flexShrink: 0, marginTop: 1 }} />
                  <p style={{ fontSize: 12, color: '#B91C1C' }}>{error}</p>
                </div>
              )}
              {mode === 'login' && (
                <div style={{ textAlign: 'right', marginTop: -6 }}>
                  <Link href="/forgot-password" style={{ fontSize: 12, color: '#27187E', textDecoration: 'none' }}>Forgot password?</Link>
                </div>
              )}
              <button type="submit" disabled={loading} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, padding: '10px', borderRadius: 8, background: loading ? '#9CA3AF' : '#27187E', border: 'none', fontSize: 13, fontWeight: 600, color: 'white', cursor: loading ? 'default' : 'pointer', marginTop: 2 }}>
                {loading && <Loader2 size={14} style={{ animation: "spinner 0.75s linear infinite", flexShrink: 0 }} />}
                {mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Create Account' : 'Send Reset Link'}
              </button>
            </form>
          )}

          <div style={{ marginTop: 18, textAlign: 'center', fontSize: 12, color: '#9CA3AF' }}>
            {mode === 'login' ? (
              <>Don&apos;t have an account?{' '}<Link href="/signup" style={{ color: '#27187E', fontWeight: 600, textDecoration: 'none' }}>Sign Up</Link></>
            ) : mode === 'signup' ? (
              <>Already have an account?{' '}<Link href="/login" style={{ color: '#27187E', fontWeight: 600, textDecoration: 'none' }}>Sign In</Link></>
            ) : (
              <Link href="/login" style={{ color: '#27187E', fontWeight: 600, textDecoration: 'none' }}>Back to Sign In</Link>
            )}
          </div>
        </div>
        <p style={{ textAlign: 'center', fontSize: 12, color: '#9CA3AF', marginTop: 14 }}>
          <Link href="/" style={{ color: '#6B7280', textDecoration: 'none' }}>Continue without an account</Link>
        </p>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
        <Image src="/favicon.svg" alt="BriefReady" width={36} height={36} style={{ width: 36, height: 36 }} />
        <span style={{ fontWeight: 800, fontSize: 20, color: '#1A2332', letterSpacing: '-0.4px' }}>
          Brief<span style={{ color: '#F4B942' }}>Ready</span>
        </span>
      </Link>
    </div>
  );
}
