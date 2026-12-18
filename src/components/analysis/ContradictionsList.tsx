'use client';

import { GitMerge, CheckCircle2 } from 'lucide-react';
import type { Contradiction } from '@/types/analysis';

export default function ContradictionsList({ items }: { items: Contradiction[] }) {
  if (!items.length) {
    return (
      <div style={{ padding: '16px 18px', borderRadius: 10, border: '1px solid #D1FAE5', background: '#F0FDF4', display: 'flex', alignItems: 'center', gap: 10 }}>
        <CheckCircle2 size={16} color="#10B981" />
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#065F46' }}>No contradictions detected</p>
          <p style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>The client request does not contain conflicting statements.</p>
        </div>
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((item) => (
        <div key={item.id} style={{ borderRadius: 10, border: '1px solid #FED7AA', background: '#FFF7ED', padding: '12px 14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <div style={{ width: 26, height: 26, borderRadius: 7, background: '#FFEDD5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <GitMerge size={13} color="#EA580C" />
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#1A2332' }}>Contradiction detected</span>
          </div>
          <div style={{ marginLeft: 34 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8, marginBottom: 8 }}>
              {[{ label: 'Statement A', val: item.source_phrase_a }, { label: 'Statement B', val: item.source_phrase_b }].map(({ label, val }) => (
                <div key={label} style={{ padding: '8px 10px', borderRadius: 7, background: 'white', border: '1px solid #FED7AA' }}>
                  <span style={{ fontSize: 10, fontWeight: 600, color: '#9CA3AF', display: 'block', marginBottom: 3, textTransform: 'uppercase', letterSpacing: '0.4px' }}>{label}</span>
                  <span style={{ fontSize: 12, color: '#374151', fontStyle: 'italic' }}>&quot;{val}&quot;</span>
                </div>
              ))}
            </div>
            <div style={{ padding: '7px 10px', borderRadius: 7, background: 'white', border: '1px solid #FED7AA', marginBottom: 8 }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: '#9CA3AF', display: 'block', marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.4px' }}>Why they conflict</span>
              <span style={{ fontSize: 12, color: '#374151' }}>{item.why_conflict}</span>
            </div>
            <div style={{ padding: '7px 10px', borderRadius: 7, background: '#F5F3FF', border: '1px solid #C4B5FD' }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: '#7C3AED', display: 'block', marginBottom: 2 }}>Resolve by asking</span>
              <span style={{ fontSize: 12, color: '#374151' }}>{item.suggested_question}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
