'use client';

import { useState } from 'react';
import { Sparkles, Loader2, AlertCircle, ExternalLink } from 'lucide-react';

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

  return (
    <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E2E8E0', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && canSubmit) onAnalyze(text.trim()); }}
        disabled={isAnalyzing}
        placeholder="Hey! Can you design a logo for my brand? Also add some social media posts and a website. Need it pretty soon, let me know how much..."
        rows={5}
        style={{
          width: '100%', display: 'block', resize: 'none',
          border: 'none', outline: 'none',
          padding: '16px 18px', fontSize: 14, lineHeight: 1.65,
          color: '#1A2332', background: 'transparent',
          fontFamily: 'inherit', opacity: isAnalyzing ? 0.6 : 1,
        }}
      />

      {/* Footer */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 14px 12px', borderTop: '1px solid #F1F1EC', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 500 }}>Try a sample:</span>
          {SAMPLES.map((s) => (
            <button
              key={s.label}
              onClick={() => setText(s.text)}
              disabled={isAnalyzing}
              style={{
                padding: '3px 10px', borderRadius: 20,
                fontSize: 11, fontWeight: 500, cursor: 'pointer',
                background: '#F9FAF8', border: '1px solid #E2E8E0',
                color: '#374151', transition: 'all 0.15s',
              }}
              onMouseEnter={(e) => { const b = e.currentTarget; b.style.borderColor = '#0D9488'; b.style.color = '#0D9488'; b.style.background = '#E6F4F3'; }}
              onMouseLeave={(e) => { const b = e.currentTarget; b.style.borderColor = '#E2E8E0'; b.style.color = '#374151'; b.style.background = '#F9FAF8'; }}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {text.length > 0 && (
            <span style={{ fontSize: 11, color: over ? '#DC2626' : '#9CA3AF' }}>
              {text.length}/5000
            </span>
          )}
          <button
            onClick={() => canSubmit && onAnalyze(text.trim())}
            disabled={!canSubmit}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: '9px 18px', borderRadius: 8, border: 'none',
              cursor: canSubmit ? 'pointer' : 'default',
              fontSize: 13, fontWeight: 600, color: 'white',
              background: canSubmit ? '#0D9488' : '#9CA3AF',
              boxShadow: canSubmit ? '0 2px 8px rgba(13,148,136,0.3)' : 'none',
              transition: 'all 0.15s', whiteSpace: 'nowrap',
            }}
          >
            {isAnalyzing
              ? <><Loader2 size={13} className="spin" /> Analysing...</>
              : <><Sparkles size={13} /> Analyse Brief →</>
            }
          </button>
        </div>
      </div>

      {/* Analyzing */}
      {isAnalyzing && (
        <div style={{ padding: '10px 18px 14px', background: '#F0FDF9', borderTop: '1px solid #CCFBF1' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <Loader2 size={14} color="#0D9488" className="spin" />
            <div>
              <p style={{ fontSize: 13, fontWeight: 500, color: '#0D9488' }}>Understanding your project requirements...</p>
              <p style={{ fontSize: 11, color: '#6B7280', marginTop: 1 }}>AI is analysing the client message</p>
            </div>
          </div>
          <div style={{ height: 3, background: '#CCFBF1', borderRadius: 99, overflow: 'hidden' }}>
            <div className="anim-progress" style={{ height: '100%', background: '#0D9488', borderRadius: 99 }} />
          </div>
        </div>
      )}

      {/* Error */}
      {error && !isAnalyzing && (
        <div style={{ margin: '0 14px 12px', padding: '10px 14px', borderRadius: 8, background: '#FEF2F2', border: '1px solid #FECACA', display: 'flex', alignItems: 'flex-start', gap: 8 }}>
          <AlertCircle size={14} color="#DC2626" style={{ flexShrink: 0, marginTop: 1 }} />
          <div>
            <p style={{ fontSize: 13, fontWeight: 500, color: '#991B1B' }}>Analysis failed</p>
            <p style={{ fontSize: 12, color: '#B91C1C', marginTop: 2, lineHeight: 1.4 }}>{error}</p>
            {setupRequired && (
              <a href="#setup" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#0D9488', marginTop: 4, textDecoration: 'none' }}>
                <ExternalLink size={11} /> View setup instructions
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
