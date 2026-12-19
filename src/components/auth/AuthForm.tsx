'use client';
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Eye, EyeOff, AlertCircle, CheckCircle2,
  ArrowRight, Check, CircleCheck, CircleHelp, CircleAlert,
} from 'lucide-react';
import Image from 'next/image';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';

type Mode = 'login' | 'signup' | 'forgot';

/* ── Design tokens matching landing-page.module.css ─────────── */
const C = {
  bg:        '#faf9fc',
  ink:       '#292637',
  muted:     '#716d7b',
  violet:    '#59488e',
  violetDk:  '#3c3068',
  surfaceLav:'#f2eff8',
  line:      'rgba(67,55,96,0.13)',
};

function SpinSvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round"
      style={{ animation: 'auth-spin 0.75s linear infinite', flexShrink: 0 }}>
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  );
}

function AuthInput({
  label, type = 'text', placeholder, value, onChange,
  disabled, required, minLength, rightSlot,
}: {
  label: string; type?: string; placeholder?: string; value: string;
  onChange: (v: string) => void; disabled?: boolean; required?: boolean;
  minLength?: number; rightSlot?: React.ReactNode;
}) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 11, fontWeight: 650, color: C.muted, letterSpacing: '0.04em', marginBottom: 6, textTransform: 'uppercase' }}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <input
          type={type} placeholder={placeholder} value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required} disabled={disabled} minLength={minLength}
          style={{
            width: '100%', boxSizing: 'border-box',
            border: `1px solid ${C.line}`, borderRadius: 10,
            padding: rightSlot ? '11px 40px 11px 14px' : '11px 14px',
            fontSize: 13, outline: 'none', fontFamily: 'inherit',
            color: C.ink, background: 'rgba(242,239,248,0.38)',
            transition: 'border-color 150ms, background 150ms',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = C.violet; e.currentTarget.style.background = 'rgba(242,239,248,0.6)'; }}
          onBlur={(e)  => { e.currentTarget.style.borderColor = C.line;   e.currentTarget.style.background = 'rgba(242,239,248,0.38)'; }}
        />
        {rightSlot && (
          <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)' }}>
            {rightSlot}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AuthForm({
  mode,
  verificationFailed = false,
}: {
  mode: Mode;
  verificationFailed?: boolean;
}) {
  const router = useRouter();
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [name,     setName]     = useState('');
  const [showPw,   setShowPw]   = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState<string | null>(
    verificationFailed
      ? 'Email verification could not be completed. Please request a new confirmation email and try again.'
      : null
  );
  const [success,  setSuccess]  = useState<string | null>(null);

  /* ── Supabase not configured ───────────────────────────── */
  if (!isSupabaseConfigured()) {
    return (
      <AuthShell mode={mode}>
        <div style={{ padding: '28px 28px 24px' }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: C.ink, marginBottom: 10 }}>Supabase not configured</p>
          <p style={{ fontSize: 12, color: C.muted, marginBottom: 14, lineHeight: 1.6 }}>
            Add credentials to <code style={{ background: C.surfaceLav, padding: '1px 6px', borderRadius: 4, fontSize: 11 }}>.env.local</code>:
          </p>
          <pre style={{ background: C.violetDk, borderRadius: 9, padding: '12px 14px', fontSize: 11, color: '#c3bde0', overflow: 'auto', lineHeight: 1.65, marginBottom: 16 }}>
{`NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...`}
          </pre>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px', borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 13, color: C.muted, textDecoration: 'none', background: C.surfaceLav }}>
            ← Back to home
          </Link>
        </div>
      </AuthShell>
    );
  }

  /* ── Submit ────────────────────────────────────────────── */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(null); setLoading(true);
    try {
      const supabase = createClient();
      if (!supabase) throw new Error('Supabase not configured');
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push('/dashboard'); router.refresh();
      } else if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name },
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) throw error;
        setSuccess('Check your email to confirm your account. You will be taken to your dashboard once verified.');
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
        if (error) throw error;
        setSuccess('Password reset link sent! Check your email.');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally { setLoading(false); }
  };

  /* ── Render ────────────────────────────────────────────── */
  return (
    <AuthShell mode={mode}>
      <div style={{ padding: '32px 30px 28px' }}>

        {/* Heading */}
        <div style={{ marginBottom: 26 }}>
          <p style={{ fontSize: 9, fontWeight: 650, letterSpacing: '0.13em', color: '#74649d', marginBottom: 10, textTransform: 'uppercase' }}>
            {mode === 'login' ? 'Welcome back' : mode === 'signup' ? 'Get started free' : 'Password recovery'}
          </p>
          <h1 style={{ fontSize: 26, fontWeight: 580, color: C.ink, letterSpacing: '-0.045em', lineHeight: 1.1, marginBottom: 8 }}>
            {mode === 'login'
              ? <>Sign in to <span style={{ color: C.violet }}>BriefReady</span>.</>
              : mode === 'signup'
              ? <>Create your <span style={{ color: C.violet }}>free account</span>.</>
              : <>Reset your <span style={{ color: C.violet }}>password</span>.</>}
          </h1>
          <p style={{ fontSize: 12, color: C.muted, lineHeight: 1.65 }}>
            {mode === 'login'
              ? 'Access your saved briefs and pick up where you left off.'
              : mode === 'signup'
              ? 'Turn unclear client requests into structured project briefs — no credit card needed.'
              : "Enter your email and we'll send a reset link."}
          </p>
        </div>

        {/* Success */}
        {success ? (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '14px 16px', borderRadius: 10, background: 'rgba(94,146,121,0.09)', border: '1px solid rgba(94,146,121,0.28)' }}>
            <CheckCircle2 size={15} color="#5e9279" style={{ flexShrink: 0, marginTop: 1 }} />
            <p style={{ fontSize: 12, color: '#3e6b55', lineHeight: 1.6 }}>{success}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {mode === 'signup' && (
              <AuthInput label="Full name" placeholder="Jane Smith" value={name} onChange={setName} required disabled={loading} />
            )}
            <AuthInput label="Email address" type="email" placeholder="you@example.com" value={email} onChange={setEmail} required disabled={loading} />
            {mode !== 'forgot' && (
              <AuthInput
                label="Password" type={showPw ? 'text' : 'password'} placeholder="••••••••"
                value={password} onChange={setPassword} required disabled={loading} minLength={6}
                rightSlot={
                  <button type="button" onClick={() => setShowPw(!showPw)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.muted, display: 'flex', padding: 0 }}>
                    {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                }
              />
            )}

            {error && (
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '10px 12px', borderRadius: 9, background: 'rgba(179,131,77,0.08)', border: '1px solid rgba(179,131,77,0.3)' }}>
                <AlertCircle size={13} color="#b3834d" style={{ flexShrink: 0, marginTop: 1 }} />
                <p style={{ fontSize: 12, color: '#9a6b34', lineHeight: 1.5 }}>{error}</p>
              </div>
            )}

            {mode === 'login' && (
              <div style={{ textAlign: 'right', marginTop: -4 }}>
                <Link href="/forgot-password" style={{ fontSize: 11, color: C.violet, textDecoration: 'none' }}>Forgot password?</Link>
              </div>
            )}

            <button
              type="submit" disabled={loading}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '12px', borderRadius: 10, background: loading ? '#8977b8' : C.violet, border: `1px solid ${loading ? '#8977b8' : C.violetDk}`, fontSize: 12, fontWeight: 650, color: 'white', cursor: loading ? 'default' : 'pointer', boxShadow: loading ? 'none' : '0 5px 14px rgba(73,56,129,0.18)', transition: 'background 150ms', marginTop: 4 }}
              onMouseEnter={(e) => { if (!loading) e.currentTarget.style.background = C.violetDk; }}
              onMouseLeave={(e) => { if (!loading) e.currentTarget.style.background = C.violet; }}
            >
              {loading ? <SpinSvg /> : null}
              {mode === 'login' ? 'Sign in' : mode === 'signup' ? 'Create account' : 'Send reset link'}
              {!loading && <ArrowRight size={14} />}
            </button>
          </form>
        )}

        {/* Switch mode */}
        <div style={{ marginTop: 20, textAlign: 'center', fontSize: 11, color: C.muted }}>
          {mode === 'login' ? (
            <>No account yet?{' '}<Link href="/signup" style={{ color: C.violet, fontWeight: 650, textDecoration: 'none' }}>Create one free</Link></>
          ) : mode === 'signup' ? (
            <>Already have an account?{' '}<Link href="/login" style={{ color: C.violet, fontWeight: 650, textDecoration: 'none' }}>Sign in</Link></>
          ) : (
            <Link href="/login" style={{ color: C.violet, fontWeight: 650, textDecoration: 'none' }}>← Back to sign in</Link>
          )}
        </div>
      </div>
    </AuthShell>
  );
}

/* ── Shell: two-column layout ────────────────────────────────── */
function AuthShell({ children, mode }: { children: React.ReactNode; mode: Mode }) {
  const FEATURES = [
    { icon: CircleCheck, label: 'Instant requirement analysis' },
    { icon: CircleHelp,  label: 'Vague term detection' },
    { icon: CircleAlert, label: 'Scope boundary checker' },
    { icon: Check,       label: 'Editable project briefs' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: C.bg, display: 'flex', flexDirection: 'column' }}>
      <style>{`
        @keyframes auth-spin { to { transform: rotate(360deg); } }
        @media (max-width: 860px) { .auth-split { flex-direction: column !important; } .auth-left { display: none !important; } }
      `}</style>

      {/* Nav */}
      <header style={{ position: 'sticky', top: 10, zIndex: 20, padding: '0 28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: 1140, margin: '10px auto 0', minHeight: 60, padding: '0 16px', borderRadius: 13, border: '1px solid rgba(255,255,255,0.84)', background: 'rgba(255,255,255,0.72)', boxShadow: '0 10px 32px rgba(48,38,77,0.08)', backdropFilter: 'blur(20px)' }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', padding: '3px 5px', borderRadius: 3, background: '#f3efe6', textDecoration: 'none' }}>
            <Image src="/logo.svg" alt="BriefReady" width={80} height={22} style={{ display: 'block', width: 80, height: 'auto' }} />
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            {mode !== 'login' && (
              <Link href="/login" style={{ fontSize: 11, color: C.muted, textDecoration: 'none' }}>Sign in</Link>
            )}
            {mode !== 'signup' && (
              <Link href="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, minHeight: 36, padding: '0 13px', border: `1px solid rgba(89,72,142,0.24)`, borderRadius: 8, color: C.violetDk, background: 'rgba(242,239,248,0.62)', fontSize: 11, textDecoration: 'none' }}>
                Get started <ArrowRight size={12} />
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="auth-split" style={{ flex: 1, display: 'flex', maxWidth: 1140, margin: '0 auto', width: '100%', padding: '32px 28px 48px', gap: 48, alignItems: 'center' }}>

        {/* Left — product copy */}
        <div className="auth-left" style={{ flex: '0 0 44%', position: 'relative', minHeight: 520, display: 'flex', flexDirection: 'column', justifyContent: 'center', borderRadius: 16, overflow: 'hidden', background: 'linear-gradient(145deg, #f2eff8 0%, #ddd5f1 60%, #c3b6e8 100%)' }}>

          {/* Animated glass orb — pure CSS, zero dependencies */}
          <div style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden' }} aria-hidden="true">
            <style>{`
              @keyframes ao-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }
              @keyframes ao-sm    { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-10px) scale(1.04)} }
              @keyframes ao-prism { 0%,100%{transform:rotate(4deg) skewY(-2deg)} 50%{transform:rotate(5.5deg) skewY(-3deg)} }
              @keyframes ao-ring  { 0%,100%{opacity:.18;transform:scale(1)} 50%{opacity:.35;transform:scale(1.05)} }
              @keyframes ao-glow  { 0%,100%{opacity:.4} 50%{opacity:.65} }
              @keyframes ao-rise  { 0%{transform:translateY(0);opacity:0} 15%{opacity:.8} 85%{opacity:.4} 100%{transform:translateY(-90px) translateX(12px);opacity:0} }
            `}</style>
            {/* BG glow */}
            <div style={{ position:'absolute',inset:0, background:'radial-gradient(ellipse at 65% 40%,rgba(216,207,238,.55),rgba(235,231,245,.18) 45%,transparent 72%)', animation:'ao-glow 8s ease-in-out infinite' }} />
            {/* Large orb */}
            <div style={{ position:'absolute',top:'8%',right:'0%',width:'70%',aspectRatio:'1/1',borderRadius:'50%',
              border:'1px solid rgba(255,255,255,.78)',
              background:'radial-gradient(ellipse at 29% 21%,rgba(255,255,255,.98) 0 3%,rgba(255,255,255,.48) 9%,transparent 23%),radial-gradient(ellipse at 72% 73%,rgba(140,124,191,.75),transparent 40%),radial-gradient(circle at 50% 45%,#faf8ff 0,#ddd5f1 37%,#9d8bc8 69%,#61538b 100%)',
              boxShadow:'inset -21px -24px 39px rgba(48,39,82,.25),inset 12px 12px 25px rgba(255,255,255,.84),0 25px 54px rgba(76,62,120,.2)',
              animation:'ao-float 9s ease-in-out infinite' }}>
              <div style={{ position:'absolute',inset:'11px 29px 18px 17px',border:'1px solid rgba(255,255,255,.58)',borderRadius:'50%',animation:'ao-ring 6s ease-in-out infinite' }} />
              <div style={{ position:'absolute',inset:'30px 17px 28px 36px',border:'1px solid rgba(75,58,124,.21)',borderRadius:'50%',animation:'ao-ring 8s ease-in-out infinite 1s' }} />
            </div>
            {/* Small orb */}
            <div style={{ position:'absolute',top:'17%',right:'31%',width:'19%',aspectRatio:'1/1',borderRadius:'50%',
              border:'1px solid rgba(255,255,255,.74)',
              background:'radial-gradient(circle at 32% 28%,#fff 0 6%,rgba(255,255,255,.6) 19%,rgba(205,194,232,.28) 54%,transparent 73%)',
              boxShadow:'0 0 26px rgba(255,255,255,.66)',
              animation:'ao-sm 7s ease-in-out infinite 1.5s' }} />
            {/* Reeded prism */}
            <div style={{ position:'absolute',top:'1%',right:'20%',width:'56%',height:'84%',overflow:'hidden',
              border:'1px solid rgba(255,255,255,.88)',borderRadius:'48% 48% 24px 24px / 17% 17% 24px 24px',
              background:'linear-gradient(104deg,rgba(255,255,255,.55),transparent 19%,rgba(255,255,255,.29) 40%,transparent 57%,rgba(255,255,255,.42) 81%,rgba(255,255,255,.2)),repeating-linear-gradient(90deg,rgba(255,255,255,.08) 0 7px,rgba(255,255,255,.71) 8px 10px,rgba(150,131,192,.18) 11px 13px,rgba(255,255,255,.2) 14px 17px)',
              boxShadow:'inset 12px 0 19px rgba(255,255,255,.69),0 21px 42px rgba(65,50,108,.14)',
              backdropFilter:'blur(2px)',animation:'ao-prism 11s ease-in-out infinite' }}>
              <div style={{ position:'absolute',inset:0,background:'linear-gradient(110deg,transparent 17%,rgba(255,255,255,.66) 20%,transparent 34%)' }} />
            </div>
            {/* Particles */}
            {[{r:'18%',b:'28%',s:5,d:'0s',t:'4.2s'},{r:'34%',b:'18%',s:3,d:'1.2s',t:'5.1s'},{r:'12%',b:'45%',s:4,d:'2.4s',t:'4.7s'},{r:'28%',b:'35%',s:3,d:'0.8s',t:'6s'}].map((p,i)=>(
              <div key={i} style={{ position:'absolute',right:p.r,bottom:p.b,width:p.s,height:p.s,borderRadius:'50%',background:'rgba(140,120,190,.75)',boxShadow:'0 0 6px rgba(140,120,190,.5)',animation:`ao-rise ${p.t} ease-in-out infinite ${p.d}` }} />
            ))}
          </div>

          <div style={{ position: 'relative', zIndex: 1, maxWidth: 400, padding: '28px 24px' }}>
            <p style={{ fontSize: 9, fontWeight: 650, letterSpacing: '0.13em', color: '#74649d', marginBottom: 14, textTransform: 'uppercase' }}>
              Clarity before creation
            </p>
            <h2 style={{ fontSize: 'clamp(32px,3.8vw,48px)', fontWeight: 560, color: C.ink, letterSpacing: '-0.065em', lineHeight: 1.07, marginBottom: 18 }}>
              {mode === 'signup'
                ? <>Build with<br /><span style={{ color: C.violet }}>confidence.</span></>
                : <>Welcome<br /><span style={{ color: C.violet }}>back.</span></>}
            </h2>
            <p style={{ fontSize: 12, color: C.muted, lineHeight: 1.75, marginBottom: 24, maxWidth: 320 }}>
              {mode === 'signup'
                ? 'Turn unclear client messages into structured project briefs — in under 30 seconds.'
                : 'Your saved briefs, analysis history, and projects are waiting for you.'}
            </p>

            {/* Feature pills */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {FEATURES.map(({ icon: Icon, label }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderRadius: 9, border: `1px solid rgba(89,72,142,0.14)`, background: 'rgba(255,255,255,0.65)', backdropFilter: 'blur(8px)' }}>
                  <Icon size={13} color={C.violet} />
                  <span style={{ fontSize: 11, color: C.ink, fontWeight: 500 }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — form card */}
        <div style={{ flex: 1, maxWidth: 460, width: '100%' }}>
          <div style={{ border: `1px solid rgba(255,255,255,0.88)`, borderRadius: 16, background: 'rgba(255,255,255,0.84)', boxShadow: '0 20px 52px rgba(50,41,79,0.13), inset 0 1px rgba(255,255,255,0.98)', backdropFilter: 'blur(22px) saturate(1.2)' }}>
            {children}
          </div>
          <p style={{ textAlign: 'center', marginTop: 16, fontSize: 11, color: C.muted }}>
            Just exploring?{' '}
            <Link href="/dashboard" style={{ color: C.violet, textDecoration: 'none', fontWeight: 550 }}>
              Use without an account →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
