'use client';

import { AlertTriangle } from 'lucide-react';
import type { MissingInformation } from '@/types/analysis';

export default function MissingList({ items }: { items: MissingInformation[] }) {
  if (!items.length) return <Empty msg="No missing information detected." />;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((item) => (
        <div key={item.id} style={{ borderRadius: 10, border: '1px solid #FDE68A', background: '#FFFBEB', padding: '12px 14px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, marginBottom: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlertTriangle size={14} color="#F59E0B" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: '#1A2332' }}>{item.decision}</span>
            </div>
            <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 20, background: '#FEF3C7', color: '#D97706', flexShrink: 0 }}>Missing</span>
          </div>
          <p style={{ fontSize: 11, color: '#D97706', fontStyle: 'italic', marginLeft: 22, marginBottom: 8 }}>No supporting source evidence was provided.</p>
          <div style={{ marginLeft: 22, display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8, marginBottom: 8 }}>
            <InfoBox label="Why it matters" value={item.why_it_matters} />
            <InfoBox label="Impact" value={item.impact} />
          </div>
          {item.suggested_question && (
            <div style={{ marginLeft: 22, padding: '7px 11px', borderRadius: 7, background: '#F5F3FF', border: '1px solid #C4B5FD', display: 'flex', gap: 8 }}>
              <span style={{ fontSize: 11, color: '#7C3AED', flexShrink: 0 }}>💬</span>
              <div>
                <span style={{ fontSize: 10, fontWeight: 600, color: '#7C3AED', display: 'block', marginBottom: 2 }}>Suggested question</span>
                <span style={{ fontSize: 12, color: '#374151', fontStyle: 'italic' }}>&quot;{item.suggested_question}&quot;</span>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ padding: '8px 10px', borderRadius: 7, background: 'white', border: '1px solid #FDE68A' }}>
      <span style={{ fontSize: 10, fontWeight: 600, color: '#9CA3AF', display: 'block', marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.4px' }}>{label}</span>
      <span style={{ fontSize: 11, color: '#374151', lineHeight: 1.4 }}>{value}</span>
    </div>
  );
}
function Empty({ msg }: { msg: string }) {
  return <div style={{ padding: 24, textAlign: 'center', fontSize: 13, color: '#9CA3AF' }}>{msg}</div>;
}
