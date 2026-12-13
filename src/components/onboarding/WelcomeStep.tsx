'use client';

import { Search, AlertTriangle, FileText } from 'lucide-react';

interface Props { onNext: () => void; onSkip: () => void; }

export default function WelcomeStep({ onNext, onSkip }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ width: 56, height: 56, borderRadius: 16, background: '#27187E', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, boxShadow: '0 6px 20px rgba(39,24,126,0.3)', fontSize: 24 }}>
        📋
      </div>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: '#17152F', marginBottom: 8, lineHeight: 1.2, letterSpacing: '-0.3px' }}>Welcome to BriefReady</h1>
      <p style={{ fontSize: 15, color: '#69677D', marginBottom: 6, lineHeight: 1.5, maxWidth: 400 }}>Turn unclear client requests into clear, actionable project briefs.</p>
      <p style={{ fontSize: 13, color: '#9898A8', marginBottom: 28, lineHeight: 1.5, maxWidth: 380 }}>Stop guessing what your clients want. Understand project requirements before development begins.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 28, width: '100%' }}>
        {[
          { icon: Search, label: 'Understand Client Requests', desc: 'Discover what your client has explicitly requested.' },
          { icon: AlertTriangle, label: 'Identify Missing Information', desc: 'Find unclear wording and unanswered questions.' },
          { icon: FileText, label: 'Generate Clear Project Briefs', desc: 'Build an editable brief and clarification checklist.' },
        ].map(({ icon: Icon, label, desc }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px', background: '#F7F7FF', borderRadius: 10, border: '1px solid #E6E5F0', textAlign: 'left' }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: '#EEECFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={15} color="#27187E" />
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#17152F', marginBottom: 1 }}>{label}</p>
              <p style={{ fontSize: 11, color: '#69677D', lineHeight: 1.4 }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
        <button type="button" onClick={onNext} style={{ padding: '12px', borderRadius: 9, fontSize: 14, fontWeight: 700, color: 'white', background: '#27187E', border: 'none', cursor: 'pointer', boxShadow: '0 3px 12px rgba(39,24,126,0.3)' }}>
          Let&apos;s Get Started →
        </button>
        <button type="button" onClick={onSkip} style={{ padding: '11px', borderRadius: 9, fontSize: 13, fontWeight: 500, color: '#69677D', background: 'transparent', border: '1px solid #E6E5F0', cursor: 'pointer' }}>
          Skip Introduction
        </button>
      </div>
    </div>
  );
}
