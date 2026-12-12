'use client';

import { useState } from 'react';
import { Sparkles, AlertCircle, ExternalLink } from 'lucide-react';

const SAMPLES = [
  { label: 'Brand & Website', text: 'I need a modern website for my clothing brand with product listings, shopping cart, and payment integration. Make it simple and deliver it ASAP.' },
  { label: 'App Redesign', text: 'We need our mobile app redesigned. The current UI is outdated and users find it confusing. We want something modern and user-friendly. Budget is flexible.' },
  { label: 'Logo Design', text: "Hey! Can you design a logo for my brand? Also add some social media posts and a website. Need it pretty soon, let me know how much..." },
];

interface Props {
  onAnalyze: (text: string) => void;
  isAnalyzing: boolean;
  error: string | null;
  setupRequired?: boolean;
}

export default function RequestInput({ onAnalyze, isAnalyzing, error, setupRequired }: Props) {
  const [text, setText] = useState('');
  const over = text.length > 5000;
  const canSubmit = text.trim().length >= 10 && !over && !isAnalyzing;

  const handleAnalyze = () => {
    if (canSubmit) onAnalyze(text.trim());
  };

  return (
    <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E2E8E0', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>

      {/* Textarea */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && canSubmit) {
            e.preventDefault();
            handleAnalyze();
          }
        }}
        disabled={isAnalyzing}
        placeholder="Hey! Can you design a logo for my brand? Also add some social media posts and a website. Need it pretty soon, let me know how much..."
        rows={5}
        style={{
          width: '100%', display: 'block', resize: 'none',
          border: 'none', outline: 'none',
          padding: '16px 18px', fontSize: 14, lineHeight: 1.65,
          color: '#1A2332', background: 'transparent',
          fontFamily: 'inherit',
          opacity: isAnalyzing ? 0.6 : 1,
        }}
      />

      {/* Footer toolbar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '8px 14px 12px', borderTop: '1px solid #F1F1EC',
        flexWrap: 'wrap', gap: 8,
      }}>
        {/* Sample buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 500 }}>Try a sample:</span>
          {SAMPLES.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setText(s.text)}
              disabled={isAnalyzing}
              style={{
                padding: '3px 10px', borderRadius: 20,
                fontSize: 11, fontWeight: 500, cursor: 'pointer',
                background: '#F9FAF8', border: '1px solid #E2E8E0',
                color: '#374151', transition: 'all 0.15s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#27187E';
                e.currentTarget.style.color = '#27187E';
                e.currentTarget.style.background = '#ECEAFF';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#E2E8E0';
                e.currentTarget.style.color = '#374151';
                e.currentTarget.style.background = '#F9FAF8';
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Right side: char count + submit */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {text.length > 0 && (
            <span style={{ fontSize: 11, color: over ? '#DC2626' : '#9CA3AF' }}>
              {text.length}/5000
            </span>
          )}
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={!canSubmit}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: '9px 18px', borderRadius: 8, border: 'none',
              cursor: canSubmit ? 'pointer' : 'default',
              fontSize: 13, fontWeight: 600, color: 'white',
              background: canSubmit ? '#27187E' : '#9CA3AF',
              boxShadow: canSubmit ? '0 2px 8px rgba(39,24,126,0.3)' : 'none',
              transition: 'background 0.15s', whiteSpace: 'nowrap',
            }}
          >
            {isAnalyzing ? (
              <>
                <SpinnerIcon />
                Analysing...
              </>
            ) : (
              <>
                <Sparkles size={13} />
                Analyse Brief â†’
              </>
            )}
          </button>
        </div>
      </div>

      {/* Analysing state */}
      {isAnalyzing && (
        <div style={{ padding: '10px 18px 14px', background: '#F3F0FF', borderTop: '1px solid #E8E4FF' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <SpinnerIcon color="#27187E" size={14} />
            <div>
              <p style={{ fontSize: 13, fontWeight: 500, color: '#27187E' }}>
                Understanding your project requirements...
              </p>
              <p style={{ fontSize: 11, color: '#6B7280', marginTop: 1 }}>
                AI is analysing the client message
              </p>
            </div>
          </div>
          <div style={{ height: 3, background: '#E8E4FF', borderRadius: 99, overflow: 'hidden' }}>
            <div
              style={{
                height: '100%', background: '#27187E', borderRadius: 99,
                animation: 'progress-bar 10s ease-out forwards',
              }}
            />
          </div>
        </div>
      )}

      {/* Error */}
      {error && !isAnalyzing && (
        <div style={{
          margin: '0 14px 12px', padding: '10px 14px', borderRadius: 8,
          background: '#FEF2F2', border: '1px solid #FECACA',
          display: 'flex', alignItems: 'flex-start', gap: 8,
        }}>
          <AlertCircle size={14} color="#DC2626" style={{ flexShrink: 0, marginTop: 1 }} />
          <div>
            <p style={{ fontSize: 13, fontWeight: 500, color: '#991B1B' }}>Analysis failed</p>
            <p style={{ fontSize: 12, color: '#B91C1C', marginTop: 2, lineHeight: 1.4 }}>{error}</p>
            {setupRequired && (
              <a
                href="#setup"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#27187E', marginTop: 4, textDecoration: 'none' }}
              >
                <ExternalLink size={11} /> View setup instructions
              </a>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes progress-bar {
          0%   { width: 0%; }
          40%  { width: 55%; }
          80%  { width: 85%; }
          100% { width: 95%; }
        }
        @keyframes spinner {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

/** Inline SVG spinner â€” avoids className issues with Lucide icons */
function SpinnerIcon({ color = 'white', size = 13 }: { color?: string; size?: number }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="2.5" strokeLinecap="round"
      style={{ animation: 'spinner 0.75s linear infinite', flexShrink: 0 }}
    >
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  );
}
