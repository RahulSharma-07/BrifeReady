'use client';

import { useState, useEffect } from 'react';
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
  initialText?: string;
}

export default function RequestInput({ onAnalyze, isAnalyzing, error, setupRequired, initialText }: Props) {
  const [text, setText] = useState(initialText || '');

  useEffect(() => {
    if (initialText) setText(initialText);
  }, [initialText]);
  const over = text.length > 5000;
  const canSubmit = text.trim().length >= 10 && !over && !isAnalyzing;

  return (
    <section className="request-card" aria-labelledby="request-title">
      <div className="request-heading">
        <span className="request-step">01</span>
        <div>
          <h2 id="request-title">Start with the client&apos;s request</h2>
          <p>Paste their message as-is. We&apos;ll help you find what needs clarity.</p>
        </div>
      </div>

      {/* Textarea */}
      <textarea
        aria-label="Client request"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && canSubmit) { e.preventDefault(); onAnalyze(text.trim()); } }}
        disabled={isAnalyzing}
        placeholder="Paste the email, message, or project notes you received from your client..."
        rows={5}
        className="request-textarea"
        style={{ opacity: isAnalyzing ? 0.6 : 1 }}
      />

      {/* Toolbar */}
      <div className="req-toolbar">
        {/* Samples */}
        <div className="req-samples">
          <span style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 500 }}>Try:</span>
          {SAMPLES.map((s) => (
            <button key={s.label} type="button" onClick={() => setText(s.text)} disabled={isAnalyzing}
              className="request-sample"
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {text.length > 0 && (
            <span style={{ fontSize: 11, color: over ? '#DC2626' : '#9CA3AF' }}>{text.length}/5000</span>
          )}
          <button type="button" onClick={() => canSubmit && onAnalyze(text.trim())} disabled={!canSubmit} className="request-submit">
            {isAnalyzing ? <><SpinIcon /> Analyzing...</> : <><Sparkles size={14} /> Analyze request</>}
          </button>
        </div>
      </div>

      {/* Analyzing state */}
      {isAnalyzing && (
        <div className="request-analyzing">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <SpinIcon color="#27187E" size={14} />
            <div>
              <p style={{ fontSize: 13, fontWeight: 500, color: '#27187E' }}>Understanding your project requirements...</p>
              <p style={{ fontSize: 11, color: '#6B7280', marginTop: 1 }}>AI is analyzing the message</p>
            </div>
          </div>
          <div style={{ height: 3, background: '#E8E4FF', borderRadius: 99, overflow: 'hidden' }}>
            <div className="anim-progress" style={{ height: '100%', background: '#27187E', borderRadius: 99 }} />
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
              <a href="#setup" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#27187E', marginTop: 4, textDecoration: 'none' }}>
                <ExternalLink size={11} /> View setup instructions
              </a>
            )}
          </div>
        </div>
      )}

      <style>{`@keyframes spinner { to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}

function SpinIcon({ color = 'white', size = 13 }: { color?: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" style={{ animation: 'spinner 0.75s linear infinite', flexShrink: 0 }}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /></svg>;
}
