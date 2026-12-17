'use client';

import { HelpCircle } from 'lucide-react';
import type { UnclearRequirement } from '@/types/analysis';
import { getExactSourcePhrase } from '@/lib/utils';

export default function UnclearList({ items, originalRequest }: { items: UnclearRequirement[]; originalRequest: string }) {
  if (!items.length) return <Empty msg="No unclear requirements detected." />;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((item) => {
        const sourcePhrase = getExactSourcePhrase(originalRequest, item.source_phrase);
        return (
          <div key={item.id} style={{ borderRadius: 10, border: '1px solid #FECACA', background: '#FEF2F2', padding: '12px 14px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, marginBottom: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <HelpCircle size={14} color="#EF4444" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: '#1A2332' }}>{item.title}</span>
              </div>
              <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 20, background: '#FEE2E2', color: '#DC2626', flexShrink: 0 }}>Unclear</span>
            </div>
            <p style={{ fontSize: 12, color: '#374151', marginLeft: 22, lineHeight: 1.5, marginBottom: 8 }}>{item.description}</p>
            <div style={{ marginLeft: 22, padding: '7px 11px', borderRadius: 7, background: '#FEE2E2', border: '1px solid #FCA5A5', marginBottom: 8 }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: '#DC2626', display: 'block', marginBottom: 2 }}>
                {sourcePhrase ? 'Source phrase' : 'Source evidence unavailable'}
              </span>
              <span style={{ fontSize: 12, color: '#374151', fontStyle: 'italic' }}>
                {sourcePhrase ? `"${sourcePhrase}"` : 'No verified source evidence available'}
              </span>
            </div>
            <div style={{ marginLeft: 22, display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8 }}>
              <InfoBox label="Why unclear" value={item.why_unclear} />
              <InfoBox label="Impact" value={item.impact} />
            </div>
            {item.decision_needed && (
              <div style={{ marginLeft: 22, marginTop: 8, padding: '7px 11px', borderRadius: 7, background: '#F5F3FF', border: '1px solid #C4B5FD' }}>
                <span style={{ fontSize: 10, fontWeight: 600, color: '#7C3AED', display: 'block', marginBottom: 2 }}>Decision needed</span>
                <span style={{ fontSize: 12, color: '#374151' }}>{item.decision_needed}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ padding: '8px 10px', borderRadius: 7, background: 'white', border: '1px solid #FEE2E2' }}>
      <span style={{ fontSize: 10, fontWeight: 600, color: '#9CA3AF', display: 'block', marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.4px' }}>{label}</span>
      <span style={{ fontSize: 11, color: '#374151', lineHeight: 1.4 }}>{value}</span>
    </div>
  );
}
function Empty({ msg }: { msg: string }) {
  return <div style={{ padding: 24, textAlign: 'center', fontSize: 13, color: '#9CA3AF' }}>{msg}</div>;
}
